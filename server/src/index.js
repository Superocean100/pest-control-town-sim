/* Game server for Pest Control Town Sim (Cloudflare Worker + Durable Objects).
   - Accounts: username + password. Live sign-ups need a one-time 5-digit invite code from the owner.
   - Sign-in gives a token (signed with AUTH_SECRET); the game sites check it, and so does this server.
   - Cloud saves for solo companies, and multiplayer worlds ("rooms") with a 5-letter join code, up to 4 players.
   - /admin is the owner's page (ADMIN_KEY): accounts, invite codes, password resets, turning accounts off.
   Secrets (set with `wrangler secret put`): AUTH_SECRET (shared with the game sites), ADMIN_KEY, BUGS_KEY (read/mark bug reports only). */
import { DurableObject } from "cloudflare:workers";

const MAX = 4;
const CODECH = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET,POST,OPTIONS", "Access-Control-Allow-Headers": "Content-Type,X-Admin-Key" };
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "Content-Type": "application/json", ...CORS } });
const clean = (s, n) => String(s || "").replace(/[<>&"'`]/g, "").slice(0, n);
const enc = new TextEncoder();
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
async function sha(s) { return hex(await crypto.subtle.digest("SHA-256", enc.encode(s))); }
async function hmac(key, s) { const k = await crypto.subtle.importKey("raw", enc.encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]); return hex(await crypto.subtle.sign("HMAC", k, enc.encode(s))); }
/* token = base64url({u,n,exp}) + "." + hmac */
async function makeToken(secret, u, n) { const p = btoa(JSON.stringify({ u, n, exp: Date.now() + 365 * 864e5 })).replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_"); return p + "." + await hmac(secret, p); }
async function readToken(secret, t) {
  if (!secret || typeof t !== "string" || t.indexOf(".") < 0) return null;
  const [p, s] = t.split("."); if (await hmac(secret, p) !== s) return null;
  try { const o = JSON.parse(atob(p.replace(/-/g, "+").replace(/_/g, "/"))); return o.exp > Date.now() ? o : null; } catch (e) { return null; }
}
const users = env => env.USERS.get(env.USERS.idFromName("users"));
const callUsers = async (env, path, body) => { const r = await users(env).fetch(new Request("https://users" + path, { method: "POST", body: JSON.stringify(body || {}) })); return { status: r.status, j: await r.json() }; };
const same = (a, b) => typeof a === "string" && typeof b === "string" && a.length === b.length && a.length > 0 && crypto.subtle.timingSafeEqual(enc.encode(a), enc.encode(b));

export default {
  async fetch(req, env) {
    const u = new URL(req.url), p = u.pathname.split("/").filter(Boolean);
    if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
    if (p[0] === "admin" && p.length === 1) return new Response(ADMIN_HTML, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Frame-Options": "DENY" } });
    if (p[0] !== "api") return json({ ok: true, game: "Pest Control Town Sim server" });
    const body = req.method === "POST" ? await req.json().catch(() => null) : null;

    /* sign up / sign in: only the game sites may call these (they add the shared secret) */
    if (p[1] === "auth") {
      if (!same(req.headers.get("X-Internal"), env.AUTH_SECRET)) return json({ error: "forbidden" }, 403);
      if (!body) return json({ error: "bad request" }, 400);
      if (p[2] === "check") { const r = await callUsers(env, "/check", { u: body.u }); return json(r.j, r.status); }
      const r = await callUsers(env, p[2] === "signup" ? "/signup" : "/login", body);
      if (r.status !== 200) return json(r.j, r.status);
      return json({ ok: true, token: await makeToken(env.AUTH_SECRET, r.j.u, r.j.n), u: r.j.u, n: r.j.n });
    }
    /* cloud saves: need a valid token */
    if (p[1] === "cloud" && body) {
      const t = await readToken(env.AUTH_SECRET, body.tok); if (!t) return json({ error: "Please sign in again" }, 401);
      const r = await callUsers(env, "/cloud/" + (p[2] === "save" ? "save" : "load"), { u: t.u, slot: body.slot, data: body.data });
      return json(r.j, r.status);
    }
    /* bug reports from players: stored for the owner's admin page */
    if (p[1] === "report" && body) {
      const t = await readToken(env.AUTH_SECRET, body.tok); if (!t) return json({ error: "Please sign in again" }, 401);
      const r = await callUsers(env, "/report", { u: t.u, text: body.text, log: body.log, build: body.build, ch: body.ch, kind: body.kind, steps: body.steps, device: body.device }); return json(r.j, r.status);
    }
    /* a player's own reports and what became of them */
    if (p[1] === "reports" && p[2] === "mine" && body) {
      const t = await readToken(env.AUTH_SECRET, body.tok); if (!t) return json({ error: "Please sign in again" }, 401);
      const r = await callUsers(env, "/report/mine", { u: t.u }); return json(r.j, r.status);
    }
    /* bug-report reader for the scheduled fixer (BUGS_KEY: can only read and mark bug reports) */
    if (p[1] === "bugs") {
      if (!env.BUGS_KEY || !same(req.headers.get("X-Bugs-Key"), env.BUGS_KEY)) return json({ error: "Wrong key" }, 403);
      const r = await callUsers(env, "/bugs/" + p.slice(2).join("/"), body || {}); return json(r.j, r.status);
    }
    /* owner admin */
    if (p[1] === "admin") {
      if (!same(req.headers.get("X-Admin-Key"), env.ADMIN_KEY)) return json({ error: "Wrong admin key" }, 403);
      const r = await callUsers(env, "/admin/" + p.slice(2).join("/"), body || {}); return json(r.j, r.status);
    }
    /* POST /api/new  {mode, seed, ms, gen, id, name}  -> {code} */
    if (p[1] === "new" && req.method === "POST") {
      const b = body;
      if (!b || !["coop", "versus"].includes(b.mode)) return json({ error: "bad request" }, 400);
      const info = { mode: b.mode, seed: b.seed | 0, ms: Math.max(1, Math.min(3, b.ms | 0)), gen: b.gen | 0 || 2, hostId: clean(b.id, 40), hostName: clean(b.name, 20), created: Date.now() };
      for (let tries = 0; tries < 8; tries++) {
        let code = ""; for (let i = 0; i < 5; i++) code += CODECH[Math.floor(Math.random() * CODECH.length)];
        const r = await env.ROOM.get(env.ROOM.idFromName(code)).fetch("https://room/init", { method: "POST", body: JSON.stringify(info) });
        if (r.status === 200) return json({ code, info });
      }
      return json({ error: "try again" }, 503);
    }
    const code = clean(p[2], 8).toUpperCase();
    if (!/^[A-Z0-9]{5}$/.test(code)) return json({ error: "bad code" }, 400);
    const stub = env.ROOM.get(env.ROOM.idFromName(code));
    if (p[1] === "room") return stub.fetch("https://room/info");
    if (p[1] === "ws") return stub.fetch(new Request("https://room/ws" + u.search, req));
    return json({ error: "not found" }, 404);
  }
};

export class Room extends DurableObject {
  async fetch(req) {
    const u = new URL(req.url);
    if (u.pathname === "/init") {
      if (await this.ctx.storage.get("info")) return json({ error: "exists" }, 409);
      await this.ctx.storage.put("info", await req.json());
      return json({ ok: true });
    }
    const info = await this.ctx.storage.get("info");
    if (!info) return json({ error: "No world with that code" }, 404);
    const players = this.players();
    if (u.pathname === "/info") return json({ info, players });
    if (u.pathname === "/ws") {
      if (req.headers.get("Upgrade") !== "websocket") return json({ error: "expected websocket" }, 426);
      const id = clean(u.searchParams.get("id"), 40), name = clean(u.searchParams.get("name"), 20) || "Player";
      if (!id) return json({ error: "missing id" }, 400);
      /* players with an account must prove it with their sign-in token, and the account must be switched on */
      if (id.startsWith("u:")) {
        const t = await readToken(this.env.AUTH_SECRET, u.searchParams.get("tok") || "");
        if (!t || "u:" + t.u !== id) return json({ error: "Please sign in again" }, 403);
        const c = await callUsers(this.env, "/check", { u: t.u });
        if (c.status !== 200) return json({ error: "Account is turned off" }, 403);
      }
      for (const ws of this.ctx.getWebSockets()) { const a = ws.deserializeAttachment(); if (a && a.id === id) { try { ws.close(4000, "replaced"); } catch (e) {} } }
      const others = this.players().filter(x => x.id !== id);
      if (others.length >= MAX) return json({ error: "That world is full (4 players)" }, 403);
      const used = others.map(x => x.slot), slot = [0, 1, 2, 3].find(s => !used.includes(s));
      const pair = new WebSocketPair();
      this.ctx.acceptWebSocket(pair[1]);
      const me = { id, name, slot, host: id === info.hostId };
      pair[1].serializeAttachment(me);
      pair[1].send(JSON.stringify({ t: "info", info, you: me, players: others.concat([me]) }));
      this.send({ t: "join", p: me }, id);
      await this.ctx.storage.put("seen", Date.now());
      return new Response(null, { status: 101, webSocket: pair[0] });
    }
    return json({ error: "not found" }, 404);
  }
  players() { const out = []; for (const ws of this.ctx.getWebSockets()) { const a = ws.deserializeAttachment(); if (a && ws.readyState === 1) out.push(a); } return out; }
  send(m, exceptId, toId) {
    const s = typeof m === "string" ? m : JSON.stringify(m);
    for (const ws of this.ctx.getWebSockets()) { const a = ws.deserializeAttachment(); if (!a || a.id === exceptId || (toId && a.id !== toId)) continue; try { ws.send(s); } catch (e) {} }
  }
  async webSocketMessage(ws, data) {
    if (typeof data !== "string" || data.length > 1040000) return;
    const a = ws.deserializeAttachment(); if (!a) return;
    let m; try { m = JSON.parse(data); } catch (e) { return; }
    if (m.t === "ping") { ws.send('{"t":"pong"}'); return; }
    /* this world's backup of each player's save, kept under their id */
    if (m.t === "store") { if (typeof m.data === "string" && m.data.length < 1030000) { await this.ctx.storage.put("save:" + a.id, m.data); ws.send('{"t":"stored"}'); } return; }
    if (m.t === "load") { const d = await this.ctx.storage.get("save:" + a.id); ws.send(JSON.stringify({ t: "saved", data: d || null })); return; }
    m.from = a.id;
    const to = m.to; delete m.to;
    this.send(m, a.id, to);
  }
  async webSocketClose(ws) { const a = ws.deserializeAttachment(); if (a) this.send({ t: "leave", id: a.id }, a.id); }
  async webSocketError(ws) { const a = ws.deserializeAttachment(); if (a) this.send({ t: "leave", id: a.id }, a.id); }
}

/* ---------- accounts, invite codes and cloud saves (one object for everything) ---------- */
const USERRE = /^[a-z0-9_]{3,16}$/;
const tempPw = () => { const w = ["ant", "bee", "bug", "fly", "moth", "wasp", "tick", "mite", "flea", "roach"]; return w[Math.floor(Math.random() * w.length)] + "-" + (100000 + Math.floor(Math.random() * 900000)); };
/* ---------- bug reports and suggestions: one list for the game and Discord ----------
   {u, text, log, build, ch, t, done, note} as before, plus:
   kind "bug" | "idea", src "game" | "discord", steps, device, st (status, see RST), duser (Discord user id), tell (1 = the player hasn't heard it's fixed yet) */
const RST = { new: "Sent", looking: "Being looked into", fixed: "Fixed", owner: "Waiting for a decision", planned: "Planned", declined: "Not planned", closed: "Closed" };
const ROPEN = ["new", "looking"];
const rkind = r => r.kind || (/^\s*💡/.test(r.text) ? "idea" : "bug");
/* reports from before statuses: work it out from the note */
const rst = r => r.st || (!r.done ? "new" : /^needs owner/i.test(r.note || "") ? "owner" : /^(fixed|built)/i.test(r.note || "") ? "fixed" : /^owner approved/i.test(r.note || "") ? "planned" : /^owner declined/i.test(r.note || "") ? "declined" : "closed");
const rview = ([k, r]) => ({ id: k, u: r.u, text: r.text, log: r.log, build: r.build, ch: r.ch, t: r.t, done: !!r.done, note: r.note || "", kind: rkind(r), src: r.src || "game", steps: r.steps || "", device: r.device || "", st: rst(r) });
function rset(r, st) { const old = rst(r); r.st = st; r.done = !ROPEN.includes(st); if (st === "fixed" && old !== "fixed") r.tell = 1; else if (st !== "fixed") delete r.tell; }

export class Users extends DurableObject {
  async fetch(req) {
    const path = new URL(req.url).pathname, b = await req.json().catch(() => ({})) || {};
    const st = this.ctx.storage, uid = String(b.u || "").toLowerCase();
    const get = k => st.get(k), put = (k, v) => st.put(k, v);

    if (path === "/signup") {
      const name = String(b.u || "").trim(), pw = String(b.pw || "");
      if (!USERRE.test(name.toLowerCase())) return json({ error: "Usernames are 3 to 16 letters, numbers or _" }, 400);
      if (pw.length < 6 || pw.length > 64) return json({ error: "Passwords need at least 6 characters" }, 400);
      if (await get("user:" + name.toLowerCase())) return json({ error: "That username is taken. Pick another, or sign in." }, 409);
      let inv = null;
      if (b.needCode) {
        const c = String(b.code || "").trim(); inv = /^[0-9]{5}$/.test(c) ? await get("code:" + c) : null;
        if (!inv || inv.revoked) return json({ error: "That invite code isn't valid. Ask the game's owner for one." }, 403);
        if (inv.usedBy) return json({ error: "That invite code has already been used." }, 403);
        inv.usedBy = name.toLowerCase(); inv.usedAt = Date.now(); await put("code:" + c, inv);
      }
      const salt = crypto.randomUUID();
      await put("user:" + name.toLowerCase(), { name, salt, h: await sha(salt + pw), created: Date.now(), last: Date.now(), ch: b.ch === "beta" ? "beta" : "live", code: inv ? String(b.code).trim() : "", label: inv ? inv.label : "", fails: 0 });
      return json({ ok: true, u: name.toLowerCase(), n: name });
    }
    const rec = uid ? await get("user:" + uid) : null;
    if (path === "/login") {
      if (!rec) return json({ error: "No account with that username" }, 404);
      if (rec.lockUntil > Date.now()) return json({ error: "Too many wrong passwords. Try again in 15 minutes." }, 429);
      if (rec.off) return json({ error: "This account has been turned off by the game's owner." }, 403);
      if (await sha(rec.salt + String(b.pw || "")) !== rec.h) {
        rec.fails = (rec.fails || 0) + 1; if (rec.fails >= 8) { rec.fails = 0; rec.lockUntil = Date.now() + 15 * 60000; }
        await put("user:" + uid, rec); return json({ error: "Wrong password" }, 403);
      }
      rec.fails = 0; rec.last = Date.now(); await put("user:" + uid, rec);
      return json({ ok: true, u: uid, n: rec.name || uid });
    }
    if (path === "/check") return rec && !rec.off ? json({ ok: true }) : json({ error: "off" }, 403);
    if (path === "/cloud/save" || path === "/cloud/load") {
      if (!rec || rec.off) return json({ error: "Account is turned off" }, 403);
      const slot = String(b.slot || "").replace(/[^a-z0-9-]/g, "").slice(0, 24); if (!slot) return json({ error: "bad slot" }, 400);
      if (path === "/cloud/save") {
        if (typeof b.data !== "string" || b.data.length > 1900000) return json({ error: "save too big" }, 413);
        const t = Date.now(); await put("save:" + uid + ":" + slot, { t, data: b.data }); return json({ ok: true, t });
      }
      const s = await get("save:" + uid + ":" + slot); return json({ ok: true, t: s ? s.t : 0, data: s ? s.data : null });
    }
    /* from the game (/report, signed in) or from the Discord bot (/admin/report/add, admin key) */
    if (path === "/report" || path === "/admin/report/add") {
      const dc = path !== "/report", text = String(b.text || "").slice(0, 2000); if (!text.trim()) return json({ error: "Write what happened first" }, 400);
      const duser = dc ? String(b.duser || "").replace(/[^0-9]/g, "").slice(0, 24) : ""; if (dc && !duser) return json({ error: "bad request" }, 400);
      const n = (await st.get("reports:n")) || 0; if (n > 500) return json({ error: "Too many reports waiting. Try later." }, 429);
      const t = Date.now(), who = dc ? "discord-" + duser : uid;
      if (dc) { const day = [...(await st.list({ prefix: "report:", start: "report:" + (t - 864e5) })).keys()].filter(k => k.endsWith(":" + who)).length; if (day >= 10) return json({ error: "You've sent 10 today. Please try again tomorrow." }, 429); }
      const r = { u: dc ? clean(b.name, 40) + " (Discord)" : uid, text, log: String(b.log || "").slice(0, 60000), build: String(b.build || "").slice(0, dc ? 40 : 20), ch: dc ? "discord" : String(b.ch || "").slice(0, 8), t, src: dc ? "discord" : "game", st: "new" };
      r.kind = b.kind === "idea" || b.kind === "bug" ? b.kind : rkind({ text }); const steps = String(b.steps || "").slice(0, 1000), device = String(b.device || "").slice(0, 100);
      if (steps) r.steps = steps; if (device) r.device = device; if (dc) r.duser = duser;
      await put("report:" + t + ":" + who, r);
      await put("reports:n", n + 1); return json({ ok: true });
    }
    if (path === "/report/mine") {
      const own = [...(await st.list({ prefix: "report:", reverse: true, limit: 600 })).entries()].filter(([k]) => k.endsWith(":" + uid)).slice(0, 20), out = [];
      for (const [k, r] of own) { out.push({ kind: rkind(r), text: r.text.slice(0, 200), t: r.t, st: rst(r), label: rkind(r) === "idea" && rst(r) === "fixed" ? "Added" : RST[rst(r)], news: !!r.tell }); if (r.tell) { delete r.tell; await put(k, r); } }
      return json({ ok: true, reports: out });
    }
    /* the bot asks who still has to hear that their report is fixed, then says who it told */
    if (path === "/admin/report/outbox") return json({ ok: true, reports: [...(await st.list({ prefix: "report:" })).entries()].filter(([k, r]) => r.tell && r.duser).slice(0, 20).map(([k, r]) => ({ id: k, duser: r.duser, kind: rkind(r), text: r.text.slice(0, 200) })) });
    if (path === "/admin/report/told" || path === "/admin/report/status") {
      const id = String(b.id || ""), r = id.startsWith("report:") ? await st.get(id) : null; if (!r) return json({ error: "not found" }, 404);
      if (path === "/admin/report/told") delete r.tell; else { if (!Object.hasOwn(RST, b.st)) return json({ error: "bad status" }, 400); rset(r, b.st); } await put(id, r); return json({ ok: true });
    }
    /* ----- bug reports for the scheduled fixer ----- */
    if (path === "/bugs/list") {
      const rs = [...(await st.list({ prefix: "report:", reverse: true, limit: 100 })).entries()].filter(([k, r]) => b.all || !r.done).map(rview);
      return json({ reports: rs });
    }
    /* {id, note, st}: st is one of RST. Without st it works as it always did (done, and the status comes from the note) */
    if (path === "/bugs/mark") {
      const id = String(b.id || ""); if (!id.startsWith("report:")) return json({ error: "bad id" }, 400);
      const r = await st.get(id); if (!r) return json({ error: "not found" }, 404);
      if (b.st != null && !Object.hasOwn(RST, b.st)) return json({ error: "bad status" }, 400);
      const note = String(b.note || "").slice(0, 500); rset(r, b.st || rst({ done: b.done !== false, note })); r.note = note; await put(id, r); return json({ ok: true });
    }
    /* ----- owner admin ----- */
    if (path === "/admin/list") {
      const us = [...(await st.list({ prefix: "user:" })).entries()].map(([k, r]) => ({ u: k.slice(5), name: r.name || k.slice(5), created: r.created, last: r.last, ch: r.ch, code: r.code, label: r.label, off: !!r.off }));
      const cs = [...(await st.list({ prefix: "code:" })).entries()].map(([k, c]) => ({ code: k.slice(5), label: c.label, created: c.created, usedBy: c.usedBy || "", usedAt: c.usedAt || 0, revoked: !!c.revoked }));
      const rs = [...(await st.list({ prefix: "report:", reverse: true, limit: 100 })).entries()].map(rview);
      return json({ users: us, codes: cs, reports: rs });
    }
    if (path === "/admin/code/new") {
      const label = String(b.label || "").replace(/[<>&"'`]/g, "").slice(0, 40); let n = Math.max(1, Math.min(20, b.n | 0 || 1)), out = [];
      while (out.length < n) { const c = String(10000 + Math.floor(Math.random() * 90000)); if (await get("code:" + c)) continue; await put("code:" + c, { label, created: Date.now() }); out.push(c); }
      return json({ ok: true, codes: out });
    }
    if (path === "/admin/code/revoke") { const c = await get("code:" + b.code); if (!c) return json({ error: "no such code" }, 404); c.revoked = !b.undo; await put("code:" + b.code, c); return json({ ok: true }); }
    if (path === "/admin/user/reset") { if (!rec) return json({ error: "no such user" }, 404); const pw = tempPw(); rec.salt = crypto.randomUUID(); rec.h = await sha(rec.salt + pw); rec.lockUntil = 0; rec.fails = 0; await put("user:" + uid, rec); return json({ ok: true, password: pw }); }
    if (path === "/admin/report/del") { if (String(b.id || "").startsWith("report:")) { await st.delete(b.id); const n = (await st.get("reports:n")) || 1; await put("reports:n", Math.max(0, n - 1)); } return json({ ok: true }); }
    /* delete for good: the account and all its cloud saves / a code */
    if (path === "/admin/user/del") { if (!rec) return json({ error: "no such user" }, 404); await st.delete("user:" + uid); const sv = [...(await st.list({ prefix: "save:" + uid + ":" })).keys()]; for (const k of sv) await st.delete(k); return json({ ok: true, saves: sv.length }); }
    if (path === "/admin/code/del") { const k = "code:" + String(b.code || ""); if (!(await st.get(k))) return json({ error: "no such code" }, 404); await st.delete(k); return json({ ok: true }); }
    if (path === "/admin/user/off") { if (!rec) return json({ error: "no such user" }, 404); rec.off = !!b.off; await put("user:" + uid, rec); return json({ ok: true }); }
    return json({ error: "not found" }, 404);
  }
}

/* ---------- the owner's admin page ---------- */
const ADMIN_HTML = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pest Control · Admin</title>
<style>body{font:15px system-ui;margin:0;background:#f4f1e6;color:#222}main{max-width:900px;margin:auto;padding:14px}h1{font-size:20px}h2{font-size:17px;margin:18px 0 6px}
.card{background:#fff;border:1px solid #ddd;border-radius:12px;padding:12px;margin:10px 0}input,button{font:inherit;padding:9px 12px;border-radius:9px;border:1px solid #bbb}button{background:#2f7d32;color:#fff;border:0;font-weight:700}
button.s{background:#eee;color:#222;border:1px solid #ccc}table{width:100%;border-collapse:collapse;font-size:14px}td,th{text-align:left;padding:7px 5px;border-bottom:1px solid #eee;vertical-align:top}
.code{font:800 18px ui-monospace,monospace;letter-spacing:2px}.off{color:#b33}.m{color:#666;font-size:13px}.wrap{overflow-x:auto}#msg{background:#fff4c2;border-radius:9px;padding:9px;display:none}</style></head>
<body><main><h1>🪲 Pest Control Town Sim · Admin</h1>
<div id="login" class="card"><p>Enter your admin key.</p><input id="key" type="password" placeholder="Admin key" style="width:60%"> <button onclick="go()">Open</button></div>
<div id="app" style="display:none"><div id="msg"></div>
<div class="card"><h2>🎟️ New invite codes</h2><p class="m">Each 5-digit code works for one new account on the live game. Write who it's for, so you know who is who.</p>
<input id="lab" placeholder="Who is it for? e.g. Jake" maxlength="40"> <input id="num" type="number" value="1" min="1" max="20" style="width:70px"> <button onclick="mk()">Create</button></div>
<div class="card"><h2>👤 Accounts</h2><div class="wrap"><table id="ut"></table></div></div>
<div class="card"><h2>🎟️ Invite codes</h2><div class="wrap"><table id="ct"></table></div></div>
<div class="card"><h2>🐞 Bug reports and ideas</h2><p class="m">From the game and from Discord. Players are told by themselves when you pick Fixed.</p><div id="rp"></div></div>
<button class="s" onclick="out()">Lock this page</button></div></main>
<script>
var K=sessionStorage.getItem("k")||"";function api(p,b){return fetch("/api/admin/"+p,{method:"POST",headers:{"Content-Type":"application/json","X-Admin-Key":K},body:JSON.stringify(b||{})}).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j.error||r.status);return j})})}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return"&#"+c.charCodeAt(0)+";"})}
function d(t){return t?new Date(t).toLocaleString():""}
function say(h){var m=document.getElementById("msg");m.innerHTML=h;m.style.display="block"}
function go(){K=K||document.getElementById("key").value.trim();api("list").then(function(j){sessionStorage.setItem("k",K);document.getElementById("login").style.display="none";document.getElementById("app").style.display="block";draw(j)}).catch(function(e){K="";sessionStorage.removeItem("k");alert(e.message)})}
function draw(j){drawR(j);j.users.sort(function(a,b){return b.created-a.created});j.codes.sort(function(a,b){return b.created-a.created});
 document.getElementById("ut").innerHTML="<tr><th>Username</th><th>Invite code · for</th><th>Joined</th><th>Last sign-in</th><th></th></tr>"+j.users.map(function(u){return "<tr><td><b>"+esc(u.name)+"</b>"+(u.off?" <span class=off>(off)</span>":"")+"<div class=m>"+esc(u.ch)+"</div></td><td>"+(u.code?"<span class=code>"+esc(u.code)+"</span> · "+esc(u.label):"<span class=m>none</span>")+"</td><td>"+d(u.created)+"</td><td>"+d(u.last)+"</td><td><button class=s onclick=\\"rs('"+esc(u.u)+"')\\">Reset password</button> <button class=s onclick=\\"of('"+esc(u.u)+"',"+!u.off+")\\">"+(u.off?"Turn on":"Turn off")+"</button> <button class=s onclick=\\"ud('"+esc(u.u)+"')\\">Delete</button></td></tr>"}).join("");
 document.getElementById("ct").innerHTML="<tr><th>Code</th><th>For</th><th>Status</th><th></th></tr>"+j.codes.map(function(c){return "<tr><td class=code>"+esc(c.code)+"</td><td>"+esc(c.label)+"<div class=m>"+d(c.created)+"</div></td><td>"+(c.revoked?"<span class=off>cancelled</span>":c.usedBy?"used by <b>"+esc(c.usedBy)+"</b><div class=m>"+d(c.usedAt)+"</div>":"unused")+"</td><td>"+(c.usedBy?"":"<button class=s onclick=\\"rv('"+c.code+"',"+c.revoked+")\\">"+(c.revoked?"Restore":"Cancel")+"</button> ")+"<button class=s onclick=\\"cd('"+c.code+"')\\">Delete</button></td></tr>"}).join("")}
function re(){api("list").then(draw)}
function drawR(j){var R=j.reports||[];window.REP=R;document.getElementById("rp").innerHTML=R.length?R.map(function(r,i){return "<div style='border-top:1px solid #eee;padding:8px 0'><b>"+esc(r.u)+"</b> <span class=m>"+d(r.t)+" · "+esc(r.build)+" · "+(r.src==="discord"?"💬 Discord":"🎮 In game "+esc(r.ch))+" · "+(r.kind==="idea"?"💡 idea":"🐞 bug")+"</span> <select onchange='ss("+i+",this.value)'>"+Object.keys(RS).map(function(k){return "<option value="+k+(k===r.st?" selected":"")+">"+RS[k]+"</option>"}).join("")+"</select>"+(r.note?" <b style='color:#2f7d32'>✔ Claude: "+esc(r.note)+"</b>":"")+"<div style='white-space:pre-wrap;margin:4px 0'>"+esc(r.text)+(r.steps?"\\n\\nTo make it happen: "+esc(r.steps):"")+(r.device?"\\nDevice: "+esc(r.device):"")+"</div><button class=s onclick='lg("+i+")'>Technical details</button> <button class=s onclick=\\"dl('"+esc(r.id)+"')\\">Done (delete)</button><pre id=lg"+i+" style='display:none;white-space:pre-wrap;font-size:11px;background:#f6f6f6;padding:6px;max-height:300px;overflow:auto'></pre></div>"}).join(""):"<span class=m>No reports. 🎉</span>"}
var RS={new:"New",looking:"Looking into it",fixed:"Fixed or added",owner:"Needs your decision",planned:"Planned",declined:"Not planned",closed:"Closed"};
function ss(i,v){api("report/status",{id:REP[i].id,st:v}).then(re).catch(function(e){alert(e.message);re()})}
function lg(i){var e=document.getElementById("lg"+i);e.textContent=REP[i].log;e.style.display=e.style.display==="none"?"block":"none"}
function dl(id){api("report/del",{id:id}).then(re)}
function mk(){api("code/new",{label:document.getElementById("lab").value,n:+document.getElementById("num").value}).then(function(j){say("New code"+(j.codes.length>1?"s":"")+": <span class=code>"+j.codes.join(", ")+"</span>");re()}).catch(function(e){alert(e.message)})}
function rs(u){if(!confirm("Give "+u+" a new temporary password?"))return;api("user/reset",{u:u}).then(function(j){say("New password for <b>"+esc(u)+"</b>: <span class=code>"+esc(j.password)+"</span><br><span class=m>Send it to them. They can keep using it.</span>");re()})}
function of(u,off){if(off&&!confirm("Turn off "+u+"? They won't be able to sign in or play."))return;api("user/off",{u:u,off:off}).then(re)}
function rv(c,undo){api("code/revoke",{code:c,undo:undo}).then(re)}
function ud(u){if(!confirm("Delete the account "+u+" and its cloud saves for good?"))return;api("user/del",{u:u}).then(re)}
function cd(c){if(!confirm("Delete invite code "+c+" for good?"))return;api("code/del",{code:c}).then(re)}
function out(){sessionStorage.removeItem("k");location.reload()}
if(K)go();
</script></body></html>`;
