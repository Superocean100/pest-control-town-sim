/* Multiplayer relay for Pest Control Town Sim.
   Each world is a "room" (a Durable Object) with a short join code. Up to 4 players.
   The room remembers the world settings (mode, town seed, map size) and passes messages
   between the players' phones. The game itself (and the co-op save) runs on the host's phone. */
import { DurableObject } from "cloudflare:workers";

const MAX = 4;
const CODECH = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET,POST,OPTIONS", "Access-Control-Allow-Headers": "Content-Type" };
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "Content-Type": "application/json", ...CORS } });
const clean = (s, n) => String(s || "").replace(/[<>&"'`]/g, "").slice(0, n);

export default {
  async fetch(req, env) {
    const u = new URL(req.url), p = u.pathname.split("/").filter(Boolean);
    if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
    if (p[0] !== "api") return json({ ok: true, game: "Pest Control Town Sim multiplayer server" });
    /* POST /api/new  {mode, seed, ms, gen, id, name}  -> {code} */
    if (p[1] === "new" && req.method === "POST") {
      const b = await req.json().catch(() => null);
      if (!b || !["coop", "versus"].includes(b.mode)) return json({ error: "bad request" }, 400);
      const info = { mode: b.mode, seed: b.seed | 0, ms: Math.max(1, Math.min(3, b.ms | 0)), gen: b.gen | 0 || 2, hostId: clean(b.id, 40), hostName: clean(b.name, 20), created: Date.now() };
      for (let tries = 0; tries < 8; tries++) {
        let code = ""; for (let i = 0; i < 5; i++) code += CODECH[Math.floor(Math.random() * CODECH.length)];
        const r = await env.ROOM.get(env.ROOM.idFromName(code)).fetch("https://room/init", { method: "POST", body: JSON.stringify(info) });
        if (r.status === 200) return json({ code, info });
      }
      return json({ error: "try again" }, 503);
    }
    /* accounts and cloud saves: POST /api/user {u,pin}, /api/cloud/save {u,pin,slot,data}, /api/cloud/load {u,pin,slot} */
    if ((p[1] === "user" || p[1] === "cloud") && req.method === "POST") {
      return env.USERS.get(env.USERS.idFromName("users")).fetch(new Request("https://users/" + p.slice(1).join("/"), { method: "POST", body: await req.text() }));
    }
    const code = clean(p[2], 8).toUpperCase();
    if (!/^[A-Z0-9]{5}$/.test(code)) return json({ error: "bad code" }, 400);
    const stub = env.ROOM.get(env.ROOM.idFromName(code));
    /* GET /api/room/CODE -> room info */
    if (p[1] === "room") return stub.fetch("https://room/info");
    /* GET /api/ws/CODE?id=&name= -> WebSocket */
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
      /* players with a username must give their PIN */
      if (id.startsWith("u:")) {
        const r = await this.env.USERS.get(this.env.USERS.idFromName("users")).fetch(new Request("https://users/check", { method: "POST", body: JSON.stringify({ u: id.slice(2), pin: u.searchParams.get("pin") || "" }) }));
        if (r.status !== 200) return json({ error: "Wrong username or PIN" }, 403);
      }
      /* a reconnect replaces the old connection */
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
    /* cloud backup: each player's save for this world, kept under their username */
    if (m.t === "store") { if (typeof m.data === "string" && m.data.length < 1030000) { await this.ctx.storage.put("save:" + a.id, m.data); ws.send('{"t":"stored"}'); } return; }
    if (m.t === "load") { const d = await this.ctx.storage.get("save:" + a.id); ws.send(JSON.stringify({ t: "saved", data: d || null })); return; }
    m.from = a.id;
    const to = m.to; delete m.to;
    this.send(m, a.id, to);
  }
  async webSocketClose(ws) { const a = ws.deserializeAttachment(); if (a) this.send({ t: "leave", id: a.id }, a.id); }
  async webSocketError(ws) { const a = ws.deserializeAttachment(); if (a) this.send({ t: "leave", id: a.id }, a.id); }
}

/* One object holds every account: username -> salted PIN hash, plus each player's solo cloud saves. */
const USERRE = /^[a-z0-9_]{3,16}$/;
async function hash(s) { const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, "0")).join(""); }
export class Users extends DurableObject {
  async fetch(req) {
    const path = new URL(req.url).pathname, b = await req.json().catch(() => null);
    if (!b) return json({ error: "bad request" }, 400);
    const u = String(b.u || "").toLowerCase(), pin = String(b.pin || "");
    if (!USERRE.test(u) || !/^[0-9]{4,8}$/.test(pin)) return json({ error: "Usernames are 3-16 letters, numbers or _, and PINs are 4-8 digits" }, 400);
    const rec = await this.ctx.storage.get("user:" + u);
    /* slow down PIN guessing: 8 wrong tries locks the account for 15 minutes */
    if (rec && rec.lockUntil > Date.now()) return json({ error: "Too many wrong PINs. Try again in 15 minutes." }, 429);
    if (path === "/user" && !rec) {
      const salt = crypto.randomUUID();
      await this.ctx.storage.put("user:" + u, { salt, h: await hash(salt + pin), fails: 0, created: Date.now() });
      return json({ ok: true, created: true });
    }
    if (!rec) return json({ error: "No account with that username" }, 404);
    if (await hash(rec.salt + pin) !== rec.h) {
      rec.fails = (rec.fails || 0) + 1; if (rec.fails >= 8) { rec.fails = 0; rec.lockUntil = Date.now() + 15 * 60000; }
      await this.ctx.storage.put("user:" + u, rec);
      return json({ error: path === "/user" ? "That username is taken. If it's yours, the PIN is wrong." : "Wrong PIN" }, 403);
    }
    if (rec.fails) { rec.fails = 0; await this.ctx.storage.put("user:" + u, rec); }
    if (path === "/user" || path === "/check") return json({ ok: true });
    const slot = String(b.slot || "").replace(/[^a-z0-9-]/g, "").slice(0, 24);
    if (!slot) return json({ error: "bad slot" }, 400);
    if (path === "/cloud/save") {
      if (typeof b.data !== "string" || b.data.length > 1900000) return json({ error: "save too big" }, 413);
      const t = Date.now(); await this.ctx.storage.put("save:" + u + ":" + slot, { t, data: b.data });
      return json({ ok: true, t });
    }
    if (path === "/cloud/load") { const s = await this.ctx.storage.get("save:" + u + ":" + slot); return json({ ok: true, t: s ? s.t : 0, data: s ? s.data : null }); }
    return json({ error: "not found" }, 404);
  }
}
