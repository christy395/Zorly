# Zorly

**Your community, without the paywall.**

Zorly is a free, browser-based community chat app for gaming squads, friend circles, study groups, and creators. It gives groups a shared place to talk, organise channels, meet members, and keep conversations together — without a subscription or paid profile-cosmetic tier.

## Why use Zorly?

- **Easy to join:** use a web browser; no desktop installation is required.
- **Made for groups:** create a community and organise discussions into text channels.
- **Stay connected:** send friend requests and start private direct messages.
- **Make it yours:** customise your profile with free avatar decorations, accent colours, banner colours, and an About Me bio.
- **Better conversations:** react to messages, edit your own messages, delete messages, and filter the currently loaded channel history.
- **No paid cosmetic tier:** profile decorations and colours are available without a subscription.

Zorly is an independent project and is still being developed. It is not a one-to-one replacement for every Discord feature. The project focuses on making the everyday community experience simple and accessible.

## Current features

### Accounts and profiles
- Account registration, sign-in, and server-managed sessions
- Free avatar decorations, profile accent colours, banner colours, and About Me bio
- Profile cards from message and member avatars

### Communities and channels
- Create communities and join using invite links or invite codes
- Default `#general` text channel
- Create and navigate text channels
- View community members and roles
- Share an invite link

### Conversations
- Persistent channel messages and message history
- Automatic refresh while a channel or DM is open
- Friend requests and one-to-one direct messages
- Six message reactions: 👍 ❤️ 😂 🎉 👀 🔥
- Edit your own community messages
- Delete your own messages; owners, admins, and moderators can remove messages for moderation
- Filter the messages currently loaded in an open channel by text or sender

### Responsive design
- Desktop, tablet, and mobile layouts
- Mobile navigation drawer
- Keyboard-friendly message composer (Enter to send, Shift+Enter for a new line)

## Get started

1. Open [Zorly](https://zorly.dpdns.org).
2. Create an account or sign in.
3. Create a community, or join one with an invite link.
4. Open a text channel and start a conversation.
5. Invite friends and customise your profile.

## Message tools

The current message tools are available in community text channels. Reaction counts are saved in D1 and indicate whether the signed-in user has reacted. The channel search field filters the messages already loaded for that channel; it is not a global search across every community or every historical message.

Message editing is limited to the message author. Deletion is available to the author and to community owners, admins, and moderators.

## Database

The Cloudflare Worker uses the `ZORLY_DB` D1 binding. Schema setup creates required tables automatically. SQL migrations are stored in `migrations/`; the message-reactions migration is `0004_message_reactions.sql`.

## Roadmap

The project is developed in stages. Planned improvements include:
- Email verification and password recovery
- Instant real-time messaging instead of periodic refresh
- File and image sharing
- More complete role and channel permission controls
- Voice communication
- Notifications and broader message search
- Further accessibility, reliability, and performance work

Features are marked as available only when implemented. The roadmap may change as Zorly grows.

## Project structure

- `src/index.js` — Cloudflare Worker, API, and served application
- `migrations/` — D1 SQL migrations
- `public/index.html` — static frontend source copy
- `wrangler.toml` — Worker and D1 configuration

## Development

Install dependencies and use the package scripts:

```bash
npm install
npm run dev
npm run deploy
```

Apply remote D1 migrations with:

```bash
npm run db:migrate:remote
```

Keep API keys and other secrets in Cloudflare Worker secrets. Never commit them to GitHub.

## Community principles

- **Welcoming:** make room for new people.
- **Respectful:** treat members with care.
- **Safe:** use clear community rules and sensible permissions.
- **Creative:** give groups space to share ideas and interests.

## License

MIT


## Channel categories and voice

Communities can group text and voice channels under named categories. Existing channels are assigned to a default `General` category during schema setup. Owners, admins, and moderators can create categories and channels.

Voice channels provide audio-only, browser-based peer-to-peer calling. Members explicitly join a voice room, grant microphone permission, and can mute or disconnect. Signaling and active-room presence are stored temporarily in D1; voice audio itself is sent peer-to-peer and is not stored by Zorly.

**Network limitation:** the current implementation uses a public STUN server and does not include a TURN relay. Some NATs, firewalls, school/work networks, or mobile carriers may prevent direct peer connections. A TURN service is a follow-up requirement for more reliable connectivity at scale. Voice is currently mesh peer-to-peer, so it is best suited to small groups rather than large rooms.
