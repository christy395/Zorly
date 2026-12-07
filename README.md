# Zorly

**Your community, without the paywall.**

Zorly is a free community chat platform for gaming squads, friend circles, study groups, and creators. Use it in a browser or through the Android app shell to organise conversations, connect with friends, and build a space of your own.

## Why Zorly?

- **Works across devices:** use Zorly on phones, tablets, laptops, and desktops.
- **Organised communities:** create text and voice channels and group them into categories.
- **Stay connected:** send messages, react, edit your own messages, and chat privately with friends.
- **Make it yours:** customise your profile with free decorations, colours, and an About Me bio.
- **Personalise the app:** choose themes, accent colours, text size, message density, timestamps, and motion preferences.
- **No paid cosmetic tier:** profile decorations and colours are available without a subscription.

Zorly is an independent project that is still growing. It focuses on everyday community features and does not claim to replace every feature offered by other chat platforms.

## Features

### Accounts and profiles
- Account registration and sign-in
- Profile cards and profile customisation
- Free avatar decorations, profile accent colours, banner colours, and About Me bio
- Live About Me character counter

### Communities and channels
- Create communities and join using invite links or invite codes
- Text and audio-only voice channels
- Channel categories
- Community member list and roles
- Share community invites

### Conversations
- Community text messages and message history
- Friend requests and one-to-one direct messages
- Message reactions
- Edit your own messages and delete your own messages
- Moderation deletion by community owners, admins, and moderators
- Search messages currently loaded in the open conversation
- Copy individual messages or an entire loaded conversation
- Export the loaded conversation as a text file
- Bookmark messages and manage saved messages locally
- Quick emoji insertion and editable message templates
- Per-channel and per-DM unsent drafts in the current browser tab session
- Live message character counter and send-button state
- Jump to the latest messages
- Search result count and keyboard shortcuts
- Optional desktop notifications for new messages while the app is in the background

### Personalisation and accessibility
- Dark and light appearance
- Six accent colour choices
- Comfortable or compact message spacing
- Normal or larger message text
- Short or full message timestamps
- Reduced-motion preference
- Option to hide message avatars
- Preferences saved locally in the current browser
- Keyboard shortcuts for search, composing, settings, home, and theme switching
- Mobile-friendly settings and navigation

### Audio-only voice rooms
- Join and leave a voice room
- View connected participants
- Mute and unmute your microphone
- Browser microphone permission prompt

Voice uses direct peer-to-peer connections and is currently best suited to small groups. Some networks may prevent direct connections, so voice may not connect in every environment. Voice audio is not stored by Zorly.

## Get started

1. Open [Zorly](https://zorly.dpdns.org).
2. Create an account or sign in.
3. Create a community, or join one with an invite.
4. Open a text channel and start a conversation.
5. Open **Settings** to customise the app.

## Mobile app builds

Zorly includes a Capacitor-based Android and iOS app shell that connects to the live Zorly service.

- Android workflow: builds a debug APK for device testing and an unsigned release AAB preview.
- iOS workflow: builds an iOS Simulator app preview.
- Run either workflow from the GitHub Actions tab using **Build Zorly for Android** or **Build Zorly for iOS**.
- Download the generated artifact from the completed workflow run.

These are preview builds, not store-published releases. The Android AAB needs release signing before Google Play submission. The iOS Simulator build is not an installable App Store IPA; iOS distribution requires Apple signing credentials and a signed archive. The mobile app currently requires an internet connection and loads the live Zorly service.

## Current limitations

- Message search filters messages already loaded in the selected conversation; it is not a global search.
- Saved messages and app preferences are stored locally in the browser and do not sync across devices.
- Conversation exports include only messages currently loaded by the app.
- Desktop notifications require browser permission and depend on background refresh and browser support.
- Voice rooms are audio-only and are designed for small groups at this stage.
- Voice connectivity depends on the participants' networks and browser support.
- Some advanced moderation, permission, notification, and media-sharing features are still being developed.

## Documentation

Visit the [Zorly documentation site](https://docs.zorly.dpdns.org) for account setup, communities, channels, voice rooms, privacy, phone and desktop usage, and troubleshooting.

## Community principles

- **Welcoming:** make room for new people.
- **Respectful:** treat members with care.
- **Safe:** use clear community rules and sensible permissions.
- **Creative:** give groups space to share ideas and interests.

## License

MIT
