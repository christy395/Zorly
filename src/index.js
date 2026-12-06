const JSON_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store"
};

const ROOM_SEEDS = [
  { slug: "general", name: "general", description: "The main hangout", icon: "✦", sort: 0 },
  { slug: "gaming", name: "gaming", description: "Games, clips and squads", icon: "🎮", sort: 1 },
  { slug: "music", name: "music", description: "What are you listening to?", icon: "♫", sort: 2 },
  { slug: "random", name: "random", description: "Anything goes", icon: "☁", sort: 3 }
];

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS chat_rooms (
    slug TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    icon TEXT NOT NULL DEFAULT '✦',
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS chat_messages (
    id TEXT PRIMARY KEY,
    room_slug TEXT NOT NULL REFERENCES chat_rooms(slug) ON DELETE CASCADE,
    display_name TEXT NOT NULL,
    body TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,
  "CREATE INDEX IF NOT EXISTS idx_chat_messages_room_created ON chat_messages(room_slug, created_at, id)"
];

const schemaReady = new WeakMap();

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: JSON_HEADERS });
}

function fail(message, status = 400) {
  return json({ error: message }, status);
}

function clean(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

async function readBody(request) {
  const length = Number(request.headers.get("content-length") || 0);
  if (length > 8000) return { error: "Message request is too large." };
  try {
    const value = await request.json();
    return value && typeof value === "object" && !Array.isArray(value)
      ? value
      : { error: "Send a valid message." };
  } catch {
    return { error: "Send a valid message." };
  }
}

async function ensureChatSchema(db) {
  let pending = schemaReady.get(db);
  if (!pending) {
    pending = (async () => {
      await db.batch(SCHEMA.map(sql => db.prepare(sql)));
      await db.batch(ROOM_SEEDS.map(room =>
        db.prepare(
          "INSERT OR IGNORE INTO chat_rooms (slug,name,description,icon,sort_order) VALUES (?,?,?,?,?)"
        ).bind(room.slug, room.name, room.description, room.icon, room.sort)
      ));
      await db.prepare("SELECT slug,name,description,icon,sort_order FROM chat_rooms LIMIT 0").all();
      await db.prepare("SELECT id,room_slug,display_name,body,created_at FROM chat_messages LIMIT 0").all();
    })();
    schemaReady.set(db, pending);
    pending.catch(() => {
      if (schemaReady.get(db) === pending) schemaReady.delete(db);
    });
  }
  return pending;
}

function validOrigin(request, url) {
  const origin = request.headers.get("Origin");
  if (!origin) return true;
  try { return new URL(origin).origin === url.origin; }
  catch { return false; }
}

async function chatApi(request, env, url) {
  const db = env.VOXORA_DB;
  if (!db || typeof db.prepare !== "function") return fail("The Voxora database is not connected.", 503);

  try {
    await ensureChatSchema(db);
  } catch (error) {
    console.error("Voxora chat database setup failed:", error);
    return fail("Voxora couldn't prepare chat storage. Please try again later.", 503);
  }

  if (url.pathname === "/api/health") {
    return json({
      ok: true,
      app: "Voxora",
      mode: "anonymous-chat-test",
      databaseConfigured: true,
      databaseReady: true,
      signUp: false
    });
  }

  if (url.pathname === "/api/chat/rooms" && request.method === "GET") {
    const result = await db.prepare(
      "SELECT slug,name,description,icon,sort_order FROM chat_rooms ORDER BY sort_order,name"
    ).all();
    return json({ rooms: result.results || [] });
  }

  if (url.pathname === "/api/chat/messages" && request.method === "GET") {
    const room = clean(url.searchParams.get("room"), 32);
    const exists = await db.prepare("SELECT slug FROM chat_rooms WHERE slug=? LIMIT 1").bind(room).first();
    if (!exists) return fail("That chat room doesn't exist.", 404);

    const result = await db.prepare(
      "SELECT id,room_slug,display_name,body,created_at FROM chat_messages WHERE room_slug=? ORDER BY created_at DESC,id DESC LIMIT 80"
    ).bind(room).all();

    return json({ messages: (result.results || []).reverse() });
  }

  if (url.pathname === "/api/chat/messages" && request.method === "POST") {
    if (!validOrigin(request, url)) return fail("Request origin is not allowed.", 403);
    const payload = await readBody(request);
    if (payload.error) return fail(payload.error);

    const room = clean(payload.room, 32);
    const displayName = clean(payload.displayName, 24);
    const message = typeof payload.message === "string" ? payload.message.trim() : "";

    if (!ROOM_SEEDS.some(item => item.slug === room)) return fail("Choose a valid chat room.");
    if (displayName.length < 2) return fail("Your display name must be at least 2 characters.");
    if (!message) return fail("Write a message first.");
    if (message.length > 1000) return fail("Messages can be up to 1,000 characters.");

    const id = crypto.randomUUID();
    await db.prepare(
      "INSERT INTO chat_messages (id,room_slug,display_name,body) VALUES (?,?,?,?)"
    ).bind(id, room, displayName, message).run();

    const saved = await db.prepare(
      "SELECT id,room_slug,display_name,body,created_at FROM chat_messages WHERE id=? LIMIT 1"
    ).bind(id).first();

    return json({ message: saved }, 201);
  }

  return fail("API route not found.", 404);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/")) {
      try {
        return await chatApi(request, env, url);
      } catch (error) {
        console.error("Voxora chat request failed:", {
          path: url.pathname,
          method: request.method,
          error: String(error?.stack || error)
        });
        return fail("Voxora couldn't complete that request. Please try again.", 500);
      }
    }

    if (!env.ASSETS || typeof env.ASSETS.fetch !== "function") {
      return new Response("Voxora web assets are not configured.", { status: 503 });
    }
    return env.ASSETS.fetch(request);
  }
};
