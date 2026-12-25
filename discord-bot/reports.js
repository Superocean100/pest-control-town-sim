// Bug reports and suggestions from Discord. They go into the same list as the ones sent from inside the game
// (the game server's report list, shown on the admin page), with the same questions and the same statuses.
//   /reports panel    staff: posts the buttons in #bug-reports and #suggestions
//   the buttons       open a short form; the answers go to the game server through the GAME binding
//   every 30 minutes  asks the game server which Discord reports were fixed, and tells those players by DM

export const BUG_CHANNEL = "1584775028690391090"; // #bug-reports
export const IDEA_CHANNEL = "1584775027600007320"; // #suggestions

export const REPORT_COMMAND = {
  name: "reports",
  description: "Bug report and suggestion buttons (staff only)",
  options: [{ type: 1, name: "panel", description: "Post the buttons in #bug-reports and #suggestions" }],
};

// The same questions as the game's report screen. The game fills in the version and device by itself.
export const FORMS = {
  bug: {
    title: "Report a bug",
    inputs: [
      { id: "text", label: "What happened?", style: 2, max: 2000 },
      { id: "steps", label: "How can we make it happen again?", style: 2, max: 1000, optional: true },
      { id: "device", label: "What are you playing on?", style: 1, max: 100, hint: "For example: Windows PC, iPhone 15" },
      { id: "build", label: "Game version", style: 1, max: 40, optional: true, hint: "It's in Settings. Leave it blank if you're not sure" },
    ],
  },
  idea: {
    title: "Suggest an idea",
    inputs: [{ id: "text", label: "What's your idea?", style: 2, max: 2000 }],
  },
};

export const PANELS = [
  {
    channel: BUG_CHANNEL,
    content: "**Found a bug in Sprayville?** \u{1F41E}\nTap the button and tell us what happened. It goes straight to the people making the game, and I'll send you a DM when it's fixed.\nGot a screenshot or video? Post it here too.",
    button: ["report:bug", "Report a bug"],
  },
  {
    channel: IDEA_CHANNEL,
    content: "**Got an idea for Sprayville?** \u{1F4A1}\nTap the button and tell us about it. It goes on the same list as ideas sent from inside the game, and I'll send you a DM if it gets added.",
    button: ["report:idea", "Suggest an idea"],
  },
];

// Every call to the game server's report list. Never throws: {ok, status, j}
export async function reportApi(env, path, body) {
  try {
    const res = await env.GAME.fetch(`https://pest-control-mp/api/admin/report/${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Admin-Key": env.GAME_ADMIN_KEY },
      body: JSON.stringify(body || {}),
    });
    const j = await res.json().catch(() => ({}));
    if (!res.ok) console.error("report call failed", path, res.status);
    return { ok: res.ok, status: res.status, j };
  } catch (err) {
    console.error("report call failed", path, err);
    return { ok: false, status: 0, j: {} };
  }
}

export async function saveReport(env, user, kind, answers) {
  if (!answers.text) return "Your report was empty, so I didn't send it. Tap the button to try again.";
  const r = await reportApi(env, "add", {
    duser: user.id,
    name: user.username,
    kind,
    text: (kind === "idea" ? "\u{1F4A1} SUGGESTION: " : "\u{1F41E} BUG: ") + answers.text,
    steps: answers.steps,
    device: answers.device,
    build: answers.build,
  });
  if (r.ok) {
    return kind === "idea"
      ? "\u{1F4A1} Thanks for the idea! I'll send you a DM if it gets added, so keep DMs from this server turned on."
      : "\u{1F41E} Thanks! Your report was sent. I'll send you a DM when it's fixed, so keep DMs from this server turned on.";
  }
  if (r.status === 429 && r.j.error) return r.j.error;
  return "I couldn't send it just now. Please try again in a few minutes.";
}

// send(userId, content) returns true when the DM went through
export async function tellPlayers(env, send) {
  const r = await reportApi(env, "outbox");
  if (!r.ok) return 0;
  let told = 0;
  for (const q of r.j.reports || []) {
    const what = q.text.replace(/^\S+ (BUG|SUGGESTION): /, "").replace(/\s+/g, " ").slice(0, 150);
    // Marked first, so a problem halfway can never send the same DM over and over.
    const mark = await reportApi(env, "told", { id: q.id });
    if (!mark.ok) continue;
    const ok = await send(
      q.duser,
      q.kind === "idea"
        ? `\u{1F4A1} **Your idea was added to Sprayville!** You'll see it in the next update.\n> ${what}`
        : `\u2705 **The bug you reported in Sprayville is fixed!** The fix comes with the next update.\n> ${what}`
    );
    if (ok) told++;
  }
  return told;
}
