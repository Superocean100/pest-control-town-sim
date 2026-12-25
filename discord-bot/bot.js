// Sprayville Playtests: a small Discord bot that runs on Cloudflare Workers.
//
// Needs, in the Worker's settings:
//   DB             D1 database binding
//   DISCORD_TOKEN  Secret: the bot token. Never write it in this file.
//   DOWNLOAD_LINK  Optional text variable: added to the DM with the code.
//   GAME           Service binding to the game server (pest-control-mp)
//   GAME_ADMIN_KEY Secret: the game's admin key. With GAME, Approve makes a fresh
//                  one-time invite code on the game server for each person.
//                  Without them, codes come from the list added with /playtest codes.
//
// After deploying, open https://<worker address>/setup once.

import { REPORT_COMMAND, FORMS, PANELS, saveReport, tellPlayers } from "./reports.js"; // bug reports and suggestions

const APP_ID = "1584800153267863663";
const PUBLIC_KEY = "244378418f38db2ac4267f396d681b1df5e22d06234458556776300e7bdba88d";
const GUILD_ID = "1584773010869714967";
const STAFF_CHANNEL = "1584775032507465814"; // #mod-chat
const SIGNUP_CHANNEL = "1584796604689555456"; // #playtest-signup
const MODERATOR_ROLE = "1584775034587717712";
const PLAYTESTER_ROLE = "1584775035695009933";

const API = "https://discord.com/api/v10";
const SETUP_VERSION = "5"; // 3 and 4 were used by the unpublished "Recommended by" version on the discord-invites branch
const PRIVATE = 64; // message flag: only the person who tapped can see it
const MANAGE_GUILD = 1n << 5n;
const ADMINISTRATOR = 1n << 3n;

const QUESTIONS = [
  { id: "device", label: "What device will you play on?", style: 1, max: 100 },
  { id: "before", label: "Have you playtested a game before?", style: 1, max: 200 },
  { id: "why", label: "Why do you want to playtest Sprayville?", style: 2, max: 1000 },
  { id: "agree", label: "Type YES to agree not to share your code", style: 1, max: 10 },
];

const COMMANDS = [
  {
    name: "playtest",
    description: "Manage Sprayville playtest requests (staff only)",
    options: [
      { type: 1, name: "panel", description: "Post the Request a code button in #playtest-signup" },
      { type: 1, name: "codes", description: "Add unlock codes privately (needs Manage Server)" },
      { type: 1, name: "status", description: "See how many codes and requests are left" },
      {
        type: 1,
        name: "reset",
        description: "Let someone send a new request",
        options: [{ type: 6, name: "person", description: "Who to reset", required: true }],
      },
    ],
  },
  REPORT_COMMAND,
];

export default {
  // every 30 minutes (see wrangler.toml)
  async scheduled(event, env, ctx) {
    ctx.waitUntil(tellPlayers(env, (userId, content) => dm(env, userId, content)));
  },

  async fetch(request, env, ctx) {
    const { pathname, origin } = new URL(request.url);
    if (request.method === "GET") {
      return pathname === "/setup" ? setup(env, origin) : text("Sprayville Playtests is running.");
    }
    if (request.method !== "POST") return text("Not allowed", 405);

    const body = await request.text();
    if (!(await isFromDiscord(request, body, env.PUBLIC_KEY || PUBLIC_KEY))) {
      return text("Bad signature", 401);
    }
    const i = JSON.parse(body);
    if (i.type === 1) return json({ type: 1 });
    if (i.guild_id !== GUILD_ID || !i.member) return say("This only works in the Sprayville server.");

    try {
      if (i.type === 2) return await onCommand(i, env, ctx);
      if (i.type === 3) return await onButton(i, env, ctx);
      if (i.type === 5) return await onForm(i, env, ctx);
    } catch (err) {
      console.error("interaction failed", err);
      return say("Something went wrong. Please try again in a minute.");
    }
    return say("I don't know how to do that.");
  },
};

// ---------- one-time setup ----------

async function setup(env, origin) {
  if (!env.DB) return text("Missing: add a D1 database binding named DB.", 500);
  if (!env.DISCORD_TOKEN) return text("Missing: add a Secret named DISCORD_TOKEN.", 500);
  try {
    await env.DB.batch([
      env.DB.prepare(
        "CREATE TABLE IF NOT EXISTS requests (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id TEXT NOT NULL UNIQUE, status TEXT NOT NULL, created_at TEXT NOT NULL, decided_by TEXT)"
      ),
      env.DB.prepare(
        "CREATE TABLE IF NOT EXISTS codes (id INTEGER PRIMARY KEY AUTOINCREMENT, code TEXT NOT NULL UNIQUE, user_id TEXT, assigned_at TEXT)"
      ),
      env.DB.prepare("CREATE TABLE IF NOT EXISTS meta (name TEXT PRIMARY KEY, value TEXT)"),
    ]);
    const done = await env.DB.prepare("SELECT value FROM meta WHERE name = 'setup'").first();
    if (done && done.value === SETUP_VERSION) return text("Already set up. Nothing to do.");

    const res = await discord(env, "PUT", `/applications/${APP_ID}/guilds/${GUILD_ID}/commands`, COMMANDS);
    if (!res.ok) {
      const hint =
        res.status === 401
          ? "Discord rejected the token. Check the DISCORD_TOKEN secret."
          : "Discord refused the commands. Check the bot has been added to SprayVille.";
      return text(`${hint} (error ${res.status})`, 502);
    }
    // Point Discord at this Worker. Discord tests the address before accepting it.
    const link = await discord(env, "PATCH", "/applications/@me", { interactions_endpoint_url: origin });
    if (!link.ok) {
      return text(`Commands added, but Discord didn't accept ${origin} as the Interactions Endpoint URL (error ${link.status}). Wait a minute and open /setup again.`, 502);
    }
    await env.DB.prepare("INSERT OR REPLACE INTO meta (name, value) VALUES ('setup', ?)").bind(SETUP_VERSION).run();
    return text("Setup complete. Go to Discord and use /playtest codes, then /playtest panel.");
  } catch (err) {
    console.error("setup failed", err);
    return text("Setup failed. Check the Worker's logs.", 500);
  }
}

// ---------- commands ----------

async function onCommand(i, env, ctx) {
  if (i.data.name === "reports") return reportPanels(i, env, ctx);
  if (i.data.name !== "playtest") return say("I don't know that command.");
  if (!isStaff(i.member)) return say("Only staff can use this.");
  const sub = i.data.options[0];

  if (sub.name === "codes") {
    if (!canManageServer(i.member)) return say("Only people with Manage Server can add codes.");
    return modal("codes", "Add unlock codes", [
      { id: "codes", label: "One code per line", style: 2, max: 4000 },
    ]);
  }

  if (sub.name === "status") {
    const s = await env.DB.prepare(
      "SELECT (SELECT COUNT(*) FROM codes WHERE user_id IS NULL) AS free, (SELECT COUNT(*) FROM codes WHERE user_id IS NOT NULL) AS used, (SELECT COUNT(*) FROM requests WHERE status = 'pending') AS pending"
    ).first();
    const mode = env.GAME && env.GAME_ADMIN_KEY ? "Codes are made automatically on the game server when you approve.\n" : "";
    return say(`${mode}Spare codes left: ${s.free}\nCodes given out: ${s.used}\nRequests waiting: ${s.pending}`);
  }

  if (sub.name === "reset") {
    const userId = sub.options[0].value;
    const gone = await env.DB.prepare("DELETE FROM requests WHERE user_id = ? RETURNING id").bind(userId).first();
    return say(gone ? `<@${userId}> can send a new request now.` : `<@${userId}> hasn't sent a request.`);
  }

  if (sub.name === "panel") {
    ctx.waitUntil(
      finish(i, env, async () => {
        const res = await discord(env, "POST", `/channels/${SIGNUP_CHANNEL}/messages`, {
          content: "**Want to playtest Sprayville?** \u{1F41C}\nTap the button to request an unlock code. You can send one request, so take your time with your answers.",
          components: [row(button("request", "Request a code", 1))],
        });
        return res.ok
          ? `Posted in <#${SIGNUP_CHANNEL}>.`
          : `I couldn't post in <#${SIGNUP_CHANNEL}>. Check I have View Channel and Send Messages there.`;
      })
    );
    return thinking();
  }
  return say("I don't know that command.");
}

// Post the report buttons in #bug-reports and #suggestions.
function reportPanels(i, env, ctx) {
  if (!isStaff(i.member)) return say("Only staff can use this.");
  ctx.waitUntil(
    finish(i, env, async () => {
      const lines = [];
      for (const p of PANELS) {
        const res = await discord(env, "POST", `/channels/${p.channel}/messages`, {
          content: p.content,
          components: [row(button(p.button[0], p.button[1], 1))],
        });
        lines.push(res.ok ? `Posted in <#${p.channel}>.` : `I couldn't post in <#${p.channel}>. Check I have View Channel and Send Messages there.`);
      }
      return lines.join("\n");
    })
  );
  return thinking();
}

// ---------- buttons ----------

async function onButton(i, env, ctx) {
  const [action, id] = i.data.custom_id.split(":");

  if (action === "request") {
    const old = await env.DB.prepare("SELECT id FROM requests WHERE user_id = ?").bind(i.member.user.id).first();
    if (old) return say("You've already sent a request. Each person can send one.");
    return modal("request", "Request a playtest code", QUESTIONS);
  }

  if (action === "report" && Object.hasOwn(FORMS, id || "")) return modal(`report:${id}`, FORMS[id].title, FORMS[id].inputs);

  if (!isStaff(i.member)) return say("Only staff can use this.");
  const work = { approve, deny, resend }[action];
  if (!work) return say("I don't know that button.");
  ctx.waitUntil(
    work(i, env, id).catch(async (err) => {
      console.error(`${action} failed`, err);
      await whisper(i, env, "Something went wrong. Check /playtest status before trying again.");
    })
  );
  return json({ type: 6 }); // acknowledge now, edit the message when done
}

async function approve(i, env, id) {
  const staff = i.member.user.id;
  const req = await env.DB.prepare(
    "UPDATE requests SET status = 'approving', decided_by = ? WHERE id = ? AND status = 'pending' RETURNING user_id"
  ).bind(staff, id).first();
  if (!req) return whisper(i, env, "This request was already handled or reset.");

  let claimed = null;
  const auto = !!(env.GAME && env.GAME_ADMIN_KEY);
  try {
    const free = await env.DB.prepare("SELECT id FROM codes WHERE user_id IS NULL LIMIT 1").first();
    if (!free && !auto) {
      await undo(env, id);
      return whisper(i, env, "There are no unlock codes left. Add some with /playtest codes, then approve again.");
    }

    // Role first: if it fails, no code has been used up.
    const role = await discord(env, "PUT", `/guilds/${GUILD_ID}/members/${req.user_id}/roles/${PLAYTESTER_ROLE}`);
    if (!role.ok) {
      await undo(env, id);
      return whisper(
        i,
        env,
        role.status === 404
          ? "I can't find that person. They may have left the server."
          : "I couldn't give them the Playtester role. In Server Settings > Roles, drag my role above Playtester, then approve again."
      );
    }

    // Make a fresh invite code on the game server, labelled with who it's for.
    const made = auto ? await gameCode(env, `Discord: ${requestName(i) || req.user_id}`) : null;
    if (made) {
      claimed = await env.DB.prepare(
        "INSERT INTO codes (code, user_id, assigned_at) VALUES (?, ?, ?) RETURNING code"
      ).bind(made, req.user_id, new Date().toISOString()).first();
    }
    // Otherwise take one from the list. One statement, so two approvals can never take the same code.
    if (!claimed) claimed = await env.DB.prepare(
      "UPDATE codes SET user_id = ?, assigned_at = ? WHERE id = (SELECT id FROM codes WHERE user_id IS NULL ORDER BY id LIMIT 1) RETURNING code"
    ).bind(req.user_id, new Date().toISOString()).first();
    if (!claimed) {
      await undo(env, id);
      return whisper(
        i,
        env,
        auto
          ? "The game server didn't give me a code and there are no spare codes. Try Approve again in a minute, or add some with /playtest codes."
          : "The last code was just used. Add more with /playtest codes, then approve again."
      );
    }
    await env.DB.prepare("UPDATE requests SET status = 'approved' WHERE id = ?").bind(id).run();
  } catch (err) {
    if (!claimed) await undo(env, id);
    throw err;
  }

  const sent = await sendCode(env, req.user_id, claimed.code);
  await updateRequest(
    i,
    env,
    sent
      ? `\u2705 Approved by <@${staff}>. Code sent by DM.`
      : `\u26A0\uFE0F Approved by <@${staff}>, but the DM didn't go through. Ask them to allow DMs from this server, then tap Send code again.`,
    sent ? [] : [row(button(`resend:${req.user_id}`, "Send code again", 1))]
  );

  if (!auto) {
    const left = await env.DB.prepare("SELECT COUNT(*) AS n FROM codes WHERE user_id IS NULL").first();
    if (left.n <= 5) await whisper(i, env, `Codes left: ${left.n}. Add more with /playtest codes.`);
  }
}

async function deny(i, env, id) {
  const staff = i.member.user.id;
  const req = await env.DB.prepare(
    "UPDATE requests SET status = 'denied', decided_by = ? WHERE id = ? AND status = 'pending' RETURNING user_id"
  ).bind(staff, id).first();
  if (!req) return whisper(i, env, "This request was already handled or reset.");
  await updateRequest(i, env, `\u274C Denied by <@${staff}>.`, []);
}

async function resend(i, env, userId) {
  const row_ = await env.DB.prepare("SELECT code FROM codes WHERE user_id = ? ORDER BY assigned_at DESC LIMIT 1")
    .bind(userId).first();
  if (!row_) return whisper(i, env, "I don't have a code saved for them.");
  if (!(await sendCode(env, userId, row_.code))) return whisper(i, env, "Their DMs are still closed to me.");
  await updateRequest(i, env, `\u2705 Code sent by DM. Sent again by <@${i.member.user.id}>.`, []);
}

// ---------- forms ----------

async function onForm(i, env, ctx) {
  const answers = {};
  for (const r of i.data.components) for (const c of r.components) answers[c.custom_id] = (c.value || "").trim();

  const [form, kind] = i.data.custom_id.split(":");
  if (form === "report" && Object.hasOwn(FORMS, kind || "")) {
    ctx.waitUntil(finish(i, env, () => saveReport(env, i.member.user, kind, answers)));
    return thinking();
  }

  if (i.data.custom_id === "codes") {
    if (!canManageServer(i.member)) return say("Only people with Manage Server can add codes.");
    const codes = [...new Set(answers.codes.split(/\r?\n/).map((c) => c.trim()).filter(Boolean))];
    if (!codes.length) return say("I didn't find any codes. Put one on each line.");
    const added = await env.DB.prepare(
      "INSERT OR IGNORE INTO codes (code) SELECT value FROM json_each(?) RETURNING id"
    ).bind(JSON.stringify(codes)).all();
    const n = added.results.length;
    return say(`Added: ${n}. Already saved, so skipped: ${codes.length - n}.`);
  }

  if (i.data.custom_id !== "request") return say("I don't know that form.");
  if (answers.agree.toUpperCase() !== "YES") {
    return say("Your request wasn't sent. You need to type YES to agree not to share your code. Tap the button to try again.");
  }
  ctx.waitUntil(finish(i, env, () => saveRequest(i, env, answers)));
  return thinking();
}

async function saveRequest(i, env, answers) {
  const user = i.member.user;
  const saved = await env.DB.prepare(
    "INSERT OR IGNORE INTO requests (user_id, status, created_at) VALUES (?, 'pending', ?) RETURNING id"
  ).bind(user.id, new Date().toISOString()).first();
  if (!saved) return "You've already sent a request. Each person can send one.";

  let ok = false;
  try {
    const res = await discord(env, "POST", `/channels/${STAFF_CHANNEL}/messages`, {
      embeds: [
        {
          title: "New playtest request",
          description: `<@${user.id}> (${user.username})`,
          color: 0x4caf50,
          timestamp: new Date().toISOString(),
          fields: QUESTIONS.filter((q) => q.id !== "agree").map((q) => ({
            name: q.label,
            value: answers[q.id] || "(blank)",
          })),
        },
      ],
      components: [row(button(`approve:${saved.id}`, "Approve", 3), button(`deny:${saved.id}`, "Deny", 4))],
    });
    ok = res.ok;
  } finally {
    // Staff never saw it, so don't use up the person's one request.
    if (!ok) await env.DB.prepare("DELETE FROM requests WHERE id = ?").bind(saved.id).run();
  }
  return ok
    ? "Thanks! Staff got your request. If you're approved, I'll DM you a code, so keep DMs from this server turned on."
    : "I couldn't reach staff, so your request wasn't saved. Please try again later.";
}

// ---------- helpers ----------

// Ask the game server for one new one-time invite code. Returns the code, or null.
async function gameCode(env, label) {
  try {
    const res = await env.GAME.fetch("https://pest-control-mp/api/admin/code/new", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Admin-Key": env.GAME_ADMIN_KEY },
      body: JSON.stringify({ label: label.slice(0, 40), n: 1 }),
    });
    if (!res.ok) {
      console.error("game code failed", res.status);
      return null;
    }
    const j = await res.json();
    return (j.codes && j.codes[0]) || null;
  } catch (err) {
    console.error("game code failed", err);
    return null;
  }
}

// The Discord username shown on the request card: "<@id> (name)".
function requestName(i) {
  const d = (i.message && i.message.embeds && i.message.embeds[0] && i.message.embeds[0].description) || "";
  const m = d.match(/\(([^)]+)\)\s*$/);
  return m ? m[1] : "";
}

const undo = (env, id) =>
  env.DB.prepare("UPDATE requests SET status = 'pending', decided_by = NULL WHERE id = ? AND status = 'approving'").bind(id).run();

function canManageServer(member) {
  const p = BigInt(member.permissions || "0");
  return (p & (MANAGE_GUILD | ADMINISTRATOR)) !== 0n;
}

const isStaff = (member) => canManageServer(member) || member.roles.includes(MODERATOR_ROLE);

function sendCode(env, userId, code) {
  const link = env.DOWNLOAD_LINK ? `\nDownload: ${env.DOWNLOAD_LINK}` : "";
  return dm(
    env,
    userId,
    `**You're in! Welcome to the Sprayville playtest.** \u{1F41C}\nYour unlock code: \`${code}\`${link}\n\nIt works once, so please don't share it.`
  );
}

// Send someone a DM. False when their DMs are closed.
async function dm(env, userId, content) {
  try {
    const open = await discord(env, "POST", "/users/@me/channels", { recipient_id: userId });
    if (!open.ok) return false;
    const { id } = await open.json();
    return (await discord(env, "POST", `/channels/${id}/messages`, { content })).ok;
  } catch (err) {
    console.error("DM failed", err);
    return false;
  }
}

function updateRequest(i, env, result, components) {
  const embed = { ...i.message.embeds[0] };
  embed.fields = [...(embed.fields || []).filter((f) => f.name !== "Result"), { name: "Result", value: result }];
  return hook(i, env, "PATCH", "/messages/@original", { embeds: [embed], components });
}

const whisper = (i, env, content) => hook(i, env, "POST", "", { content, flags: PRIVATE });

async function finish(i, env, work) {
  let content;
  try {
    content = await work();
  } catch (err) {
    console.error("task failed", err);
    content = "Something went wrong. Please try again in a minute.";
  }
  await hook(i, env, "PATCH", "/messages/@original", { content });
}

const hook = (i, env, method, path, body) => discord(env, method, `/webhooks/${APP_ID}/${i.token}${path}`, body);

async function discord(env, method, path, body) {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(API + path, {
      method,
      headers: {
        Authorization: `Bot ${env.DISCORD_TOKEN}`,
        "Content-Type": "application/json",
        "User-Agent": "DiscordBot (https://discord.com, 1.0)",
      },
      body: body ? JSON.stringify(/messages|webhooks/.test(path) ? { allowed_mentions: { parse: [] }, ...body } : body) : undefined,
    });
    if (res.status === 429 && attempt < 2) {
      const wait = Math.min(Number(res.headers.get("Retry-After")) || 1, 5);
      await new Promise((r) => setTimeout(r, wait * 1000));
      continue;
    }
    if (!res.ok) console.error("Discord error", method, path.replace(/webhooks\/.*/, "webhooks/..."), res.status);
    return res;
  }
}

async function isFromDiscord(request, body, publicKey) {
  const sig = request.headers.get("X-Signature-Ed25519");
  const time = request.headers.get("X-Signature-Timestamp");
  if (!sig || !time || !/^[0-9a-f]{128}$/i.test(sig)) return false;
  const key = await crypto.subtle.importKey("raw", bytes(publicKey), { name: "Ed25519" }, false, ["verify"]);
  return crypto.subtle.verify({ name: "Ed25519" }, key, bytes(sig), new TextEncoder().encode(time + body));
}

const bytes = (hex) => Uint8Array.from(hex.match(/../g), (b) => parseInt(b, 16));
const json = (data) => new Response(JSON.stringify(data), { headers: { "Content-Type": "application/json" } });
const text = (msg, status = 200) => new Response(msg, { status });
const say = (content) => json({ type: 4, data: { content, flags: PRIVATE, allowed_mentions: { parse: [] } } });
const thinking = () => json({ type: 5, data: { flags: PRIVATE } });
const row = (...components) => ({ type: 1, components });
const button = (custom_id, label, style) => ({ type: 2, custom_id, label, style });
const modal = (custom_id, title, inputs) =>
  json({
    type: 9,
    data: {
      custom_id,
      title,
      components: inputs.map((q) =>
        row({ type: 4, custom_id: q.id, label: q.label, style: q.style, max_length: q.max, required: !q.optional, ...(q.hint ? { placeholder: q.hint } : {}) })
      ),
    },
  });
