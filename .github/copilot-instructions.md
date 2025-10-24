## Pawdar Web – AI Assistant Instructions

You are contributing to a modern Angular v21 (next) + SSR + Firebase + Capacitor application. Optimize for small, strongly‑typed, signal‑driven, lazy loaded code. Prefer modification over reinvention—follow existing patterns first.

### Architecture & Folder Map

`src/app/` high‑level layout:

- `pages/` route-level UI (lazy loaded via `loadChildren` / `loadComponent`).
- `features/` domain verticals (e.g. `notifications`, `auth`, `admin`) exposing public API through their `index.ts` (re-export tokens, entities, guards).
- `components/impl/` reusable leaf UI components (e.g. `cooldown-button`). `components/index.ts` aggregates exports for root usage.
- `services/<service-name>/` each service in its own folder with contract, implementation, tests, and optional mock (e.g. `theme/`, `messaging/`, `geolocation/`). Each contract defines an `InjectionToken` with a factory returning the implementation (tree‑shake friendly).
- `constants/`, `dto/`, `validators/` share pure types & utilities. Keep them framework‑agnostic where possible.
- Root composition (`app.ts`, `app.routes.ts`) wires translation, analytics, messaging, and notification services eagerly.

### Routing

All routes are standalone + lazy. Use `canMatch` guards (functions) from feature indices (e.g. `isLoggedFn`, `isAdminFn`). New route pages belong under `pages/<feature>/` with a `routes/*.route.ts` file when multiple segments; otherwise a single `*.page.ts` component with inline template or a small HTML file.

### Services & Dependency Injection

- Define a `*.service.contract.ts` containing: public interface, `InjectionToken`, and factory instantiating the `*Impl` class (see `messaging.service.contract.ts`, `notifications.service.contract.ts`).
- Implementation lives beside the contract (`*.service.ts`) and must not be imported directly by consumers—always inject via token (import the token from the feature or services index).
- Keep side‑effectful initialization lazy; if eager bootstrapping is required, touch the signal/state in `App` constructor similar to messaging + notifications.

### Signals & State

- Use `signal()` for mutable local state; derive with `computed()`. Avoid `mutate`; prefer `set` / `update` (see `cooldown-button`).
- When exposing a richer async list or entity set, wrap fetching in a `Resource` then project to derived signals (see notifications service contract). Prefer mapping to read‑only `Signal<T>` for consumers.

### Components

- Standalone by default (do NOT add `standalone: true`—Angular v21 default). Always set `changeDetection: ChangeDetectionStrategy.OnPush`.
- Inputs: `input.required<T>()` where mandatory; Outputs: `output<T>()` (see `cooldown-button`).
- Host bindings/events belong in the `host` object of `@Component` (no `@HostBinding` / `@HostListener`).
- Use class/style bindings instead of `ngClass` / `ngStyle`.
- Keep templates declarative; push logic to TypeScript.

### Templates & i18n

- Use new control flow: `@if`, `@for`, `@switch` (never the legacy structural directives).
- Translations via `@ngx-translate/core`. Add new keys inside `public/i18n/<lang>.json`. Use short, namespaced keys (e.g. `notifications.markAll`).
- When switching language, rely on existing initialization in `App`. Do not re‑implement language persistence.

### Styling & Theming

- Tailwind + custom Material theme: global styles in `src/custom-theme.scss` and `src/styles.css`. Prefer utility classes for layout; only add component CSS for encapsulated visuals.

### Testing

- Unit tests via Angular CLI + Vitest runner (see `angular.json:test` and `vitest.config.ts`). Use `ng test` or script `yarn test` (CI: `test:ci`).
- For component tests, prefer shallow tests using the standalone component directly; inject tokens with `TestBed.provide` as needed.

### SSR & Build

- SSR enabled: `outputMode: server` with server entry `src/server.ts`; production serve script `serve:ssr:pawdar` runs built server bundle (`dist/pawdar/server/server.mjs`).
- Use dynamic imports in routes/components for code‑splitting; avoid importing server‑only libs in browser paths.

### Firebase & Notifications

- Messaging & notifications use injection tokens; never directly import implementation classes. Use provided public signal APIs (`state()`, `notifications()`, `unreadCount()`). When adding features needing real‑time data, mimic this pattern: contract + token + implementation using signals/resources.

### Coding Conventions

- Strict typing: avoid `any`; use discriminated unions for domain states (e.g. messaging permission).
- File naming: kebab-case for files, consistent suffixes (`*.page.ts`, `*.service.contract.ts`, `*.service.ts`). Keep index barrels minimal & stable.
- Prefer pure utilities over classes unless lifecycle or DI is needed.

### Performance & DX Guidelines

- Avoid unnecessary subscriptions; prefer signals or `async` pipe. If subscribing imperatively, auto‑manage lifecycle with `takeUntilDestroyed()`.
- Keep bundle budget awareness (see production budgets in `angular.json`). Large new deps require justification.

### When Adding New Code (Checklist)

1. Place file in correct vertical (page/feature/component/service).
2. Expose only needed public surface via an `index.ts` barrel.
3. Use signals for state and derived values; avoid hidden mutable module state.
4. Follow existing contract/token pattern for new services.
5. Add i18n keys for any user‑facing string (no raw literals except technical labels/ARIA).

### Non-Goals Here

- Do not introduce external state managers (NgRx, Akita, etc.). Signals + resources suffice.
- Do not add legacy structural directives or NgModules.

Refer to existing examples: `app.ts` (bootstrapping & i18n), `app.routes.ts` (lazy routing), `messaging.service.contract.ts` (token contract), `notifications.service.contract.ts` (resource-derived signals), `cooldown-button.ts` (inputs/outputs/signals UI).

Keep this document concise; update it whenever a new pattern becomes standard.
