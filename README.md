# FitMind (Expo + TypeScript)

A modern, offline-first fitness and wellness tracker for workouts, nutrition, and sleep with an AI coach.

## Tech
- Expo (managed) + TypeScript
- State: Zustand + immer
- Forms: react-hook-form + zod
- UI: react-native-paper + vector-icons
- Charts: react-native-svg + victory-native
- Navigation: @react-navigation/native + native-stack
- Backend: Firebase v9 (Auth, Firestore, Storage), offline persistence
- Push: Expo Notifications + FCM
- Barcode: expo-barcode-scanner + OpenFoodFacts
- Background: expo-task-manager + expo-background-fetch
- AI: Firebase Cloud Function -> OpenRouter/OpenAI (server-side only)
- Tests: Jest + @testing-library/react-native; Detox for e2e
- Lint/Format: ESLint + Prettier

## Prereqs
- Node 18+
- Expo CLI: `npm i -g expo-cli` (or use `npx`)
- Xcode (iOS) / Android Studio (Android)
- Firebase project (Web app + Functions)

## Environment
Create a `.env` at repo root:
```
FIREBASE_API_KEY=__REQUIRED__
AUTH_DOMAIN=__REQUIRED__
PROJECT_ID=__REQUIRED__
STORAGE_BUCKET=__REQUIRED__
MESSAGING_SENDER_ID=__REQUIRED__
APP_ID=__REQUIRED__
EAS_PROJECT_ID=
```

For Cloud Functions, create `functions/.env.local`:
```
OPENROUTER_API_KEY=__REQUIRED__ # TODO: add your key
OPENROUTER_MODEL=mistral/mistral-7b-instruct
```
Do not commit real secrets.

## Install
```
npm i
```

## Run
```
npm run start
```
- iOS: `npm run ios`
- Android: `npm run android`

## Tests
- Unit: `npm test`
- Typecheck: `npm run typecheck`
- Lint: `npm run lint`

## Detox (e2e)
- Requires an Expo Dev Client build. Follow Detox + Expo docs.
- Example:
```
# Build a dev client (one-time) via EAS or Xcode/Android Studio
npm run e2e:build:ios
npm run e2e:test:ios
```

## Firebase Setup
1) Create a Firebase project and web app.
2) Enable Email/Password and Google sign-in (Google optional for MVP).
3) Create Firestore DB (production or test) and enable offline persistence in app (already configured).
4) Storage: create default bucket.
5) Functions: `cd functions && npm i && npm run serve` for local; deploy via `npm run functions:deploy`.

## Security Rules (initial)
See `functions/firebase.rules` snippet in the repo. Lock reads/writes to authenticated user paths.

## Notes
- AI calls are proxied by Cloud Functions. Never put AI keys in the client.
- Offline writes are queued locally and retried in background fetch.

## License
MIT

