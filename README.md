# Zorly

**Your community, without the paywall.**

Zorly is a free, browser-based community chat platform for gaming squads, friend circles, study groups, and creators. It gives groups one place to talk, organise channels, connect with members, and make a space of their own.

## Why use Zorly?

- **Works across devices:** use Zorly in a modern browser on a phone, tablet, laptop, or desktop.
- **Organised communities:** group text and voice channels into categories.
- **Stay connected:** send messages, react, edit your own messages, and connect with friends.
- **Audio rooms:** join audio-only voice channels, mute your microphone, and disconnect when finished.
- **Make it yours:** use free avatar decorations, profile colours, banner colours, and an About Me bio.
- **No paid cosmetic tier:** profile decorations and colours are available without a subscription.

Zorly is an independent project that is still growing. It focuses on everyday community features and does not claim to replace every feature offered by other chat platforms.

## Features

### Accounts and profiles
- Account registration and sign-in
- Free avatar decorations, profile accent colours, banner colours, and About Me bio
- Profile cards from message and member avatars

### Communities and channels
- Create communities and join using invite links or invite codes
- Text and voice channels
- Channel categories
- Community member list and roles
- Share community invites

### Conversations
- Community text messages and message history
- Friend requests and one-to-one direct messages
- Message reactions
- Edit your own messages
- Delete your own messages
- Moderation deletion by community owners, admins, and moderators
- Filter the messages currently loaded in an open channel\n- Copy message text\n- Save unsent drafts separately per channel and direct message in the current browser tab session\n- Show a live message character counter and disable sending when the composer is empty\n- Keyboard shortcut to focus message search (Ctrl/Command + K)\n- Display offline and reconnect status, and pause background refresh while the tab is hidden

### Audio-only voice rooms
- Join and leave a voice room
- View connected participants
- Mute and unmute your microphone
- Browser microphone permission prompt

Voice uses direct peer-to-peer connections and is currently best suited to small groups. Some networks may prevent direct connections, so voice may not connect in every environment. Voice audio is not stored by Zorly.

### Responsive experience
- Compact mobile navigation
- Mobile-friendly message composer and controls
- Member panels that adapt to smaller screens
- Wider multi-panel layout on desktop
- Responsive documentation for phones and computers

## Get started

1. Open [Zorly](https://zorly.dpdns.org).
2. Create an account or sign in.
3. Create a community, or join one with an invite.
4. Open a text channel and start a conversation.
5. Invite friends and customise your profile.

## Mobile app builds

Zorly includes a Capacitor-based Android and iOS app shell that connects to the live Zorly service.

- Android workflow: builds a debug APK for device testing and an unsigned release AAB preview.
- iOS workflow: builds an iOS Simulator app preview.
- Run either workflow from the GitHub Actions tab using **Build Zorly for Android** or **Build Zorly for iOS**.
- Download the generated artifact from the completed workflow run.

These are preview builds, not store-published releases. The Android AAB needs release signing before Google Play submission. The iOS Simulator build is not an installable App Store IPA; iOS distribution requires Apple signing credentials and a signed archive. The mobile app currently requires an internet connection and loads the live Zorly service.

## Current limitations

- Message search filters messages already loaded in the selected channel; it is not a global search.
- Voice rooms are audio-only and are designed for small groups at this stage.
- Voice connectivity depends on the participants' networks and browser support.
- Some advanced moderation, permission, notification, and media-sharing features are still being developed.

## Documentation

Read the [Zorly documentation repository](https://github.com/christy395/Zorly-docs) for account setup, communities, channels, voice rooms, privacy, phone and desktop usage, and troubleshooting.

## Community principles

- **Welcoming:** make room for new people.
- **Respectful:** treat members with care.
- **Safe:** use clear community rules and sensible permissions.
- **Creative:** give groups space to share ideas and interests.

## License

MIT
