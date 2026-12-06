const PAGE = "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<meta name=\"theme-color\" content=\"#101014\">\n<meta name=\"description\" content=\"Voxora — drop in, say something, and hang out.\">\n<title>Voxora — your corner of the internet</title>\n<style>\n:root{color-scheme:dark;--bg:#101014;--panel:#17171d;--panel2:#1e1e26;--panel3:#282832;--line:#30303b;--text:#f4f3f7;--muted:#92919e;--purple:#a78bfa;--pink:#f0a6d5;--green:#82d9ad;--shadow:0 22px 70px #0008}\n*{box-sizing:border-box}html,body{margin:0;height:100%;background:var(--bg);color:var(--text);font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif}button,input,textarea{font:inherit}button{cursor:pointer;color:inherit}button:focus-visible,input:focus-visible,textarea:focus-visible{outline:2px solid var(--purple);outline-offset:3px}\n.app{height:100dvh;min-height:520px;display:grid;grid-template-columns:250px minmax(0,1fr);background:radial-gradient(ellipse at 70% -35%,#5d3c8240,transparent 45%),var(--bg)}\n.sidebar{background:#141419;border-right:1px solid var(--line);display:flex;flex-direction:column;padding:22px 15px;min-width:0}\n.brand{display:flex;align-items:center;gap:11px;padding:0 8px 25px}.logo{width:38px;height:38px;border-radius:14px;background:linear-gradient(140deg,#f0a6d5,#9b82fa);display:grid;place-items:center;color:#211729;font-weight:950;font-size:21px;box-shadow:0 8px 25px #a78bfa30}.brand-name{font-size:20px;font-weight:850;letter-spacing:-.8px}.brand-name span{color:var(--pink)}\n.sidebar-note{font-size:10px;color:var(--muted);line-height:1.6;padding:0 9px 22px}.section-label{font-size:10px;color:#858391;text-transform:uppercase;letter-spacing:1.5px;font-weight:800;padding:0 9px 10px;display:flex;justify-content:space-between;align-items:center}.room-list{display:grid;gap:5px}.room{border:0;background:transparent;color:#aaa9b4;border-radius:11px;padding:11px 10px;display:flex;align-items:center;gap:11px;text-align:left;transition:.15s}.room:hover{background:#22222b;color:white}.room.active{background:#30273d;color:#fff}.room-icon{width:31px;height:31px;border-radius:10px;background:#262630;display:grid;place-items:center;font-size:15px}.room.active .room-icon{background:#514064}.room-copy{min-width:0}.room-copy b{font-size:12px;display:block}.room-copy small{font-size:10px;color:#858391;display:block;margin-top:3px}.side-spacer{flex:1}.profile{border-top:1px solid var(--line);padding:16px 5px 0;display:flex;align-items:center;gap:10px}.avatar{width:34px;height:34px;border-radius:12px;background:linear-gradient(140deg,#f0a6d5,#9b82fa);display:grid;place-items:center;color:#24182e;font-size:12px;font-weight:900;flex:none}.profile-copy{min-width:0;flex:1}.profile-copy b{font-size:11px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.profile-copy small{font-size:9px;color:var(--green);display:block;margin-top:3px}.edit-name{border:1px solid var(--line);background:var(--panel2);border-radius:9px;padding:7px 9px;color:#c9c6d2;font-size:10px}\n.main{min-width:0;display:flex;flex-direction:column}.topbar{height:76px;min-height:76px;border-bottom:1px solid var(--line);display:flex;align-items:center;padding:0 clamp(18px,4vw,55px);gap:14px;background:#121217b8}.mobile-toggle{display:none;border:1px solid var(--line);background:var(--panel2);border-radius:9px;padding:8px 10px}.room-heading{min-width:0}.room-heading h1{font-size:17px;letter-spacing:-.5px;margin:0}.room-heading p{font-size:10px;color:var(--muted);margin:4px 0 0}.top-actions{margin-left:auto;display:flex;align-items:center;gap:9px}.online-chip{font-size:10px;color:var(--green);background:#1d3027;border:1px solid #294838;border-radius:99px;padding:7px 10px}.online-dot{display:inline-block;width:6px;height:6px;background:var(--green);border-radius:50%;margin-right:6px;vertical-align:1px}\n.feed{flex:1;min-height:0;overflow:auto;padding:28px clamp(18px,5vw,70px) 20px}.intro{max-width:850px;margin:0 auto 28px;border:1px solid #43364e;border-radius:18px;padding:24px 25px;background:linear-gradient(115deg,#292033,#1c1c26 75%);position:relative;overflow:hidden}.intro:after{content:\"✳\";position:absolute;right:25px;top:5px;font-size:100px;color:#f0a6d51a;transform:rotate(15deg)}.eyebrow{font-size:9px;letter-spacing:1.8px;text-transform:uppercase;color:var(--pink);font-weight:850}.intro h2{font-size:25px;letter-spacing:-1px;margin:9px 0 7px}.intro p{font-size:12px;color:#b6b3c0;line-height:1.7;margin:0;max-width:570px}.message-list{max-width:850px;margin:0 auto;display:flex;flex-direction:column;gap:20px}.empty{color:var(--muted);font-size:12px;padding:15px 2px}.message{display:flex;gap:12px;align-items:flex-start}.message .avatar{width:37px;height:37px;border-radius:13px}.message-content{min-width:0;flex:1}.meta{display:flex;align-items:center;gap:9px;margin:1px 0 5px}.meta b{font-size:12px}.meta time{font-size:9px;color:#777582}.message-text{font-size:12px;line-height:1.75;color:#d7d5dd;white-space:pre-wrap;overflow-wrap:anywhere;margin:0}\n.composer-area{padding:0 clamp(18px,5vw,70px) 22px}.composer{max-width:850px;margin:0 auto;border:1px solid #3b3945;background:#1b1b23;border-radius:15px;padding:8px 9px 8px 15px;display:flex;align-items:flex-end;gap:10px;box-shadow:0 10px 30px #0002}.composer textarea{flex:1;min-width:0;min-height:42px;max-height:130px;resize:none;background:transparent;border:0;outline:0;color:white;padding:12px 0;font-size:12px;line-height:1.5}.composer textarea::placeholder{color:#777582}.send{width:40px;height:40px;border:0;border-radius:12px;background:linear-gradient(140deg,#f0a6d5,#a78bfa);color:#26182e;font-size:17px;font-weight:950;flex:none}.send:disabled{opacity:.5;cursor:wait}.composer-foot{max-width:850px;margin:8px auto 0;color:#6f6e7b;font-size:9px;display:flex;justify-content:space-between;gap:12px}\n.toast{position:fixed;bottom:25px;left:50%;transform:translateX(-50%);padding:11px 15px;border:1px solid #51435e;background:#282331;border-radius:11px;color:#f2eefa;font-size:11px;box-shadow:var(--shadow);opacity:0;pointer-events:none;transition:opacity .2s;z-index:20}.toast.show{opacity:1}\n.modal-backdrop{position:fixed;inset:0;background:#08080ccc;backdrop-filter:blur(8px);display:none;place-items:center;padding:20px;z-index:30}.modal-backdrop.show{display:grid}.modal{width:min(380px,100%);background:#1c1b24;border:1px solid #403b49;border-radius:18px;padding:23px;box-shadow:var(--shadow)}.modal h2{font-size:19px;margin:0 0 8px}.modal p{font-size:11px;color:var(--muted);line-height:1.6;margin:0 0 18px}.modal label{font-size:11px;font-weight:700;display:block;margin-bottom:7px}.modal input{width:100%;background:#111117;border:1px solid var(--line);border-radius:10px;padding:12px;color:white;margin-bottom:17px}.modal-actions{display:flex;justify-content:flex-end;gap:8px}.modal-actions button{border-radius:9px;padding:10px 13px;font-size:11px;font-weight:750}.cancel{border:1px solid var(--line);background:var(--panel2)}.save{border:0;background:linear-gradient(140deg,#f0a6d5,#a78bfa);color:#26182e}\n@media(max-width:700px){.app{grid-template-columns:minmax(0,1fr)}.sidebar{position:fixed;z-index:10;inset:0 auto 0 0;width:min(280px,85vw);transform:translateX(-105%);transition:transform .2s;box-shadow:var(--shadow)}.sidebar.open{transform:translateX(0)}.mobile-toggle{display:block}.topbar{height:66px;min-height:66px;padding:0 14px}.feed{padding:18px 13px}.intro{padding:19px}.intro h2{font-size:21px}.composer-area{padding:0 12px 13px}.composer-foot{padding:0 3px}.online-chip{font-size:9px}.message{gap:9px}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{transition:none!important}}\n</style>\n</head>\n<body>\n<div class=\"app\">\n  <aside class=\"sidebar\" id=\"sidebar\">\n    <div class=\"brand\"><div class=\"logo\">v</div><div class=\"brand-name\">voxora<span>.</span></div></div>\n    <div class=\"sidebar-note\">A little corner of the internet to talk, share, and hang out. No account needed.</div>\n    <div class=\"section-label\">Your hangouts <span>✳</span></div>\n    <nav class=\"room-list\" id=\"roomList\" aria-label=\"Chat rooms\"></nav>\n    <div class=\"side-spacer\"></div>\n    <div class=\"profile\">\n      <div class=\"avatar\" id=\"profileAvatar\">Y</div>\n      <div class=\"profile-copy\"><b id=\"profileName\">Guest</b><small>● Here to hang out</small></div>\n      <button class=\"edit-name\" id=\"editName\">Edit</button>\n    </div>\n  </aside>\n  <main class=\"main\">\n    <header class=\"topbar\">\n      <button class=\"mobile-toggle\" id=\"mobileToggle\" aria-label=\"Open rooms\">☰</button>\n      <div class=\"room-heading\"><h1 id=\"roomTitle\">general</h1><p id=\"roomDescription\">The main hangout</p></div>\n      <div class=\"top-actions\"><span class=\"online-chip\"><i class=\"online-dot\"></i>Open chat</span></div>\n    </header>\n    <section class=\"feed\" id=\"feed\">\n      <div class=\"intro\">\n        <div class=\"eyebrow\">WELCOME TO VOXORA</div>\n        <h2>Good conversations start here.</h2>\n        <p>Drop a message, meet the room, and make yourself at home. Pick a nickname and jump in — no sign-up, no password, no fuss.</p>\n      </div>\n      <div class=\"message-list\" id=\"messageList\" aria-live=\"polite\"><div class=\"empty\">Loading the conversation…</div></div>\n    </section>\n    <div class=\"composer-area\">\n      <form class=\"composer\" id=\"messageForm\">\n        <textarea id=\"messageInput\" maxlength=\"1000\" rows=\"1\" placeholder=\"Say something nice…\" aria-label=\"Write a message\"></textarea>\n        <button class=\"send\" id=\"sendButton\" type=\"submit\" aria-label=\"Send message\">➤</button>\n      </form>\n      <div class=\"composer-foot\"><span>Enter to send · Shift + Enter for a new line</span><span id=\"charCount\">0 / 1000</span></div>\n    </div>\n  </main>\n</div>\n<div class=\"toast\" id=\"toast\" role=\"status\" aria-live=\"polite\"></div>\n<div class=\"modal-backdrop\" id=\"nameModal\">\n  <form class=\"modal\" id=\"nameForm\">\n    <h2>What should we call you?</h2>\n    <p>Your nickname is saved on this device. It is not a verified account name, so don't share private information.</p>\n    <label for=\"nameInput\">Display name</label>\n    <input id=\"nameInput\" maxlength=\"24\" minlength=\"2\" placeholder=\"e.g. Sky\" required autocomplete=\"nickname\">\n    <div class=\"modal-actions\"><button class=\"cancel\" type=\"button\" id=\"cancelName\">Cancel</button><button class=\"save\" type=\"submit\">Save name</button></div>\n  </form>\n</div>\n<script>\n(function(){\n\"use strict\";\nconst $=id=>document.getElementById(id);\nconst state={rooms:[],room:null,messages:[],nickname:\"Guest\",poll:null,loading:false};\nlet toastTimer=0;\nfunction toast(message){const el=$(\"toast\");el.textContent=message;el.classList.add(\"show\");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove(\"show\"),2600);}\nasync function api(path,options){\n  options=options||{};\n  const config={method:options.method||\"GET\",headers:{Accept:\"application/json\"},cache:\"no-store\"};\n  if(options.body!==undefined){config.headers[\"Content-Type\"]=\"application/json\";config.body=JSON.stringify(options.body);}\n  let response;\n  try{response=await fetch(path,config);}catch{throw new Error(\"Couldn't connect. Check your internet and try again.\");}\n  const data=await response.json().catch(()=>({error:\"Voxora sent an unreadable response.\"}));\n  if(!response.ok)throw new Error(data.error||\"Something went wrong.\");\n  return data;\n}\nfunction initials(value){return (value||\"V\").trim().split(/\\s+/).slice(0,2).map(part=>part[0]||\"\").join(\"\").toUpperCase()||\"V\";}\nfunction dateLabel(value){\n  if(!value)return \"\";\n  const normalized=value.includes(\" \")&&!value.includes(\"T\")?value.replace(\" \",\"T\")+\"Z\":value;\n  const date=new Date(normalized);if(Number.isNaN(date.getTime()))return \"\";\n  const now=new Date();\n  return date.toDateString()===now.toDateString()?date.toLocaleTimeString([],{hour:\"numeric\",minute:\"2-digit\"}):date.toLocaleDateString([],{month:\"short\",day:\"numeric\",hour:\"numeric\",minute:\"2-digit\"});\n}\nfunction updateProfile(){\n  $(\"profileName\").textContent=state.nickname;\n  $(\"profileAvatar\").textContent=initials(state.nickname);\n}\nfunction renderRooms(){\n  const list=$(\"roomList\");list.replaceChildren();\n  state.rooms.forEach(room=>{\n    const button=document.createElement(\"button\");\n    button.className=\"room\"+(state.room&&state.room.slug===room.slug?\" active\":\"\");\n    const icon=document.createElement(\"span\");icon.className=\"room-icon\";icon.textContent=room.icon;\n    const copy=document.createElement(\"span\");copy.className=\"room-copy\";\n    const name=document.createElement(\"b\");name.textContent=\"# \"+room.name;\n    const desc=document.createElement(\"small\");desc.textContent=room.description;\n    copy.append(name,desc);button.append(icon,copy);\n    button.addEventListener(\"click\",()=>selectRoom(room.slug));\n    list.append(button);\n  });\n}\nfunction renderMessages(){\n  const list=$(\"messageList\");const feed=$(\"feed\");\n  const nearBottom=feed.scrollHeight-feed.scrollTop-feed.clientHeight<120;\n  list.replaceChildren();\n  if(!state.messages.length){\n    const empty=document.createElement(\"div\");empty.className=\"empty\";empty.textContent=\"It's quiet in here. Be the first to say hi 👋\";list.append(empty);\n  }else{\n    state.messages.forEach(message=>{\n      const row=document.createElement(\"article\");row.className=\"message\";\n      const avatar=document.createElement(\"div\");avatar.className=\"avatar\";avatar.textContent=initials(message.display_name);\n      const content=document.createElement(\"div\");content.className=\"message-content\";\n      const meta=document.createElement(\"div\");meta.className=\"meta\";\n      const name=document.createElement(\"b\");name.textContent=message.display_name;\n      const time=document.createElement(\"time\");time.textContent=dateLabel(message.created_at);\n      meta.append(name,time);\n      const body=document.createElement(\"p\");body.className=\"message-text\";body.textContent=message.body;\n      content.append(meta,body);row.append(avatar,content);list.append(row);\n    });\n  }\n  if(nearBottom)feed.scrollTop=feed.scrollHeight;\n}\nasync function loadMessages(silent){\n  if(!state.room)return;\n  try{\n    const data=await api(\"/api/chat/messages?room=\"+encodeURIComponent(state.room.slug));\n    const previous=state.messages.map(item=>item.id).join(\",\");\n    state.messages=data.messages||[];\n    if(!silent||previous!==state.messages.map(item=>item.id).join(\",\"))renderMessages();\n  }catch(error){if(!silent)toast(error.message);}\n}\nasync function selectRoom(slug){\n  const room=state.rooms.find(item=>item.slug===slug);if(!room)return;\n  state.room=room;renderRooms();\n  $(\"roomTitle\").textContent=\"# \"+room.name;\n  $(\"roomDescription\").textContent=room.description+\" · messages are saved\";\n  $(\"messageInput\").placeholder=\"Message #\"+room.name+\"…\";\n  $(\"sidebar\").classList.remove(\"open\");\n  $(\"messageList\").innerHTML='<div class=\"empty\">Loading the conversation…</div>';\n  await loadMessages(false);\n  if(state.poll)clearInterval(state.poll);\n  state.poll=setInterval(()=>loadMessages(true),3000);\n}\nfunction openNameModal(){\n  $(\"nameInput\").value=state.nickname===\"Guest\"?\"\":state.nickname;\n  $(\"nameModal\").classList.add(\"show\");\n  setTimeout(()=>$(\"nameInput\").focus(),40);\n}\n$(\"editName\").addEventListener(\"click\",openNameModal);\n$(\"cancelName\").addEventListener(\"click\",()=>$(\"nameModal\").classList.remove(\"show\"));\n$(\"nameModal\").addEventListener(\"click\",event=>{if(event.target===$(\"nameModal\"))$(\"nameModal\").classList.remove(\"show\");});\n$(\"nameForm\").addEventListener(\"submit\",event=>{\n  event.preventDefault();\n  const value=$(\"nameInput\").value.trim();\n  if(value.length<2){toast(\"Use at least 2 characters for your nickname.\");return;}\n  state.nickname=value.slice(0,24);\n  try{localStorage.setItem(\"voxora-nickname\",state.nickname);}catch{}\n  updateProfile();$(\"nameModal\").classList.remove(\"show\");toast(\"Nickname updated.\");\n});\n$(\"messageForm\").addEventListener(\"submit\",async event=>{\n  event.preventDefault();\n  if(state.loading||!state.room)return;\n  const message=$(\"messageInput\").value.trim();if(!message)return;\n  if(state.nickname===\"Guest\"){openNameModal();toast(\"Choose a nickname before sending your first message.\");return;}\n  state.loading=true;$(\"sendButton\").disabled=true;\n  try{\n    const data=await api(\"/api/chat/messages\",{method:\"POST\",body:{room:state.room.slug,displayName:state.nickname,message}});\n    state.messages.push(data.message);\n    $(\"messageInput\").value=\"\";$(\"messageInput\").style.height=\"42px\";$(\"charCount\").textContent=\"0 / 1000\";\n    renderMessages();$(\"feed\").scrollTop=$(\"feed\").scrollHeight;\n  }catch(error){toast(error.message);}\n  finally{state.loading=false;$(\"sendButton\").disabled=false;$(\"messageInput\").focus();}\n});\n$(\"messageInput\").addEventListener(\"input\",event=>{\n  event.target.style.height=\"42px\";\n  event.target.style.height=Math.min(event.target.scrollHeight,130)+\"px\";\n  $(\"charCount\").textContent=event.target.value.length+\" / 1000\";\n});\n$(\"messageInput\").addEventListener(\"keydown\",event=>{\n  if(event.key===\"Enter\"&&!event.shiftKey){event.preventDefault();$(\"messageForm\").requestSubmit();}\n});\n$(\"mobileToggle\").addEventListener(\"click\",()=>$(\"sidebar\").classList.toggle(\"open\"));\nasync function start(){\n  try{\n    const stored=localStorage.getItem(\"voxora-nickname\");\n    if(stored&&stored.trim().length>=2)state.nickname=stored.trim().slice(0,24);\n  }catch{}\n  updateProfile();\n  try{\n    const data=await api(\"/api/chat/rooms\");\n    state.rooms=data.rooms||[];\n    if(!state.rooms.length)throw new Error(\"No chat rooms are available yet.\");\n    renderRooms();\n    await selectRoom(state.rooms[0].slug);\n  }catch(error){\n    $(\"messageList\").textContent=error.message;\n    toast(error.message);\n  }\n}\nstart();\n})();\n</script>\n</body>\n</html>";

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

    return new Response(PAGE, {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store",
        "x-content-type-options": "nosniff",
        "referrer-policy": "strict-origin-when-cross-origin"
      }
    });
  }
};
