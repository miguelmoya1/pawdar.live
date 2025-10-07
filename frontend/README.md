# Pawdar

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.2.1.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

## Push Notifications Flow (FCM)

Simplified model (no soft prompt logic retained):

1. User goes to Profile > Settings and uses the Push Notifications card.
2. On first enable we call `requestPermissionAndRegister()`; if permission granted we obtain FCM token and store it:
   - Locally in `localStorage` (`msg_fcm_token`).
   - In Firestore `users/{uid}.fcmTokens` (array for multi-dispositivo).
3. When already granted but not registered (e.g. cleared local storage), user can press "Enable notifications" (calls `registerToken()`).
4. User can disable -> removes token from Firestore array and local storage via `disable()`.
5. A manual "Refresh token" triggers `refreshToken()` (re-runs registration logic).
6. On logout the app best-effort calls `messaging.disable()` before `signOut` to clean the token server-side.

### Service API

`MESSAGING_SERVICE` now exposes:

- `state`: `{ permission, hasToken, isEnabled, error? }` (signal)
- `lastMessage`: foreground message payload (signal)
- `requestPermissionAndRegister()` -> boolean success
- `registerToken()` -> boolean success (permission must already be granted)
- `disable()` -> removes current token
- `refreshToken()` -> re-registers (use if token rotation or server invalidation)

No soft prompt / cooldown state is kept. A future UX soft prompt can be implemented externally before calling `requestPermissionAndRegister()`.

Firestore structure impact: user docs gain/contain an `fcmTokens` array. Functions can target devices by expanding this array.

Logout cleanup: implemented inside `AuthService.logout()` (ignores errors silently).
