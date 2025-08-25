# FitMind Project Context

## Project Overview

This is **FitMind**, a modern, offline-first fitness and wellness tracker built with Expo (managed workflow) and TypeScript. It allows users to log workouts, nutrition, and sleep, and receive personalized advice from an AI coach. The application is designed to function offline, with data synchronized when connectivity is restored.

### Key Technologies

- **Frontend**: Expo (React Native), TypeScript, Zustand (state management), react-hook-form + zod (forms), react-native-paper (UI), react-native-svg + victory-native (charts), @react-navigation/native (navigation).
- **Backend & Services**: Firebase v9 (Authentication, Firestore for database, Cloud Storage), Expo Notifications & Background Fetch for push notifications and background tasks.
- **AI**: An AI coach feature is implemented via a Firebase Cloud Function that securely calls an external LLM API (like OpenRouter/OpenAI) on the server-side. API keys are never exposed to the client.
- **Development & Testing**: ESLint, Prettier, Jest, @testing-library/react-native, Detox (for e2e testing).

## Running and Development Commands

Ensure you have Node 18+, Expo CLI, and platform-specific tools (Xcode/Android Studio) installed.

### Setup

1.  **Install Dependencies**:
    ```bash
    npm install
    ```
2.  **Environment Variables**: Create a `.env` file at the root with Firebase configuration and an `EAS_PROJECT_ID`. Also, configure `functions/.env.local` for Cloud Functions (especially `OPENROUTER_API_KEY`).

### Running the App

- **Start Development Server**:
    ```bash
    npm run start
    ```
- **Run on iOS Simulator**:
    ```bash
    npm run ios
    ```
- **Run on Android Emulator**:
    ```bash
    npm run android
    ```

### Cloud Functions (AI Coach Backend)

- **Develop/Run Locally** (from the `functions` directory):
    ```bash
    cd functions && npm run serve
    ```
- **Deploy to Firebase**:
    ```bash
    cd functions && npm run deploy
    ```
    (Or from the root: `npm run functions:deploy`)

### Testing and Quality Checks

- **Unit Tests**:
    ```bash
    npm test
    ```
- **Type Checking**:
    ```bash
    npm run typecheck
    ```
- **Linting**:
    ```bash
    npm run lint
    ```
- **Formatting**:
    ```bash
    npm run format
    ```
- **End-to-End Tests (Detox)**:
    - Requires a separate Expo Dev Client build.
    - Build: `npm run e2e:build:ios`
    - Test: `npm run e2e:test:ios`

## Development Conventions

- **Language**: TypeScript is used throughout the project for type safety.
- **State Management**: Zustand is used for global state, often combined with Immer for immutable updates.
- **UI Components**: The UI is built using `react-native-paper` for a consistent Material Design look.
- **Navigation**: `@react-navigation/native` with `native-stack` is used for screen navigation.
- **Forms**: `react-hook-form` is used for form handling, with `zod` for validation schema definition.
- **Offline First**: Firebase Firestore's offline persistence is enabled, and background tasks (`expo-background-fetch`, `expo-task-manager`) are used to handle synchronization logic when the app is in the background or offline.
- **Styling**: Uses React Native's StyleSheet and component props. Theming is integrated via `react-native-paper` and `@react-navigation`.
- **Code Style**: ESLint and Prettier are configured to enforce code style and formatting.
- **Testing**: Unit and integration tests are written with Jest and `@testing-library/react-native`. E2E tests use Detox.