# pawdar.live

A brief one-sentence summary of what the application does.
_(Example: "A web platform for reporting, finding, and managing lost pets, built with a modern Angular and Firebase stack.")_

---

## Tech Stack

- **Frontend:** Angular (v20+) with Standalone Components
- **Backend:** Firebase (Authentication, Firestore, Cloud Functions as API)
- **Styling:** (e.g., SCSS, Tailwind CSS)

---

## 🚀 Project Architecture

This project does **not** use a traditional "folder-by-type" (e.g., a single `/services` folder, a single `/components` folder) structure.

Instead, it follows a **Domain-Driven Architecture** (also known as "feature-based"). The entire application is organized by **business domains**, making it highly modular, scalable, and easy to maintain.

### Directory Tree Structure

The `src/app/` directory is organized into three main concepts: **Domains**, **Core**, and **Shared**.

```
src/app/
│
├── core/                 <-- 🧠 ROOT LOGIC (Singletons: Auth, Guards, Interceptors)
│   ├── data-access/      (AuthService with contract pattern)
│   ├── guards/           (isLoggedFn, isNotLoggedFn auth guards)
│   └── interceptors/     (HTTP interceptors - future use)
│
├── pets/                 <-- 🌳 DOMAIN "Pets" (Self-contained feature)
│   ├── data-access/      (PetsService, CreatePetService, UpdatePetService...)
│   ├── feature/          (Pets pages: list, map, detail, new, edit + smart components)
│   ├── ui/               (PetFormComponent, PetCardComponent, PetStatusChip... - dumb components)
│   ├── routes/           (Lazy-loaded route definitions)
│   └── index.ts          (Public API: re-exports service tokens)
│
├── users/                <-- 🌳 DOMAIN "Users"
│   ├── feature/          (Profile page, Settings page + smart components)
│   ├── ui/               (UserProfileComponent - dumb UI)
│   ├── routes/           (Lazy-loaded route definitions)
│   └── index.ts
│
├── reports/              <-- 🌳 DOMAIN "Reports"
│   ├── data-access/      (CreateReportService...)
│   └── index.ts
│
├── sightings/            <-- 🌳 DOMAIN "Sightings"
│   ├── data-access/      (CreateSightingService, SightingsService...)
│   └── index.ts
│
├── notifications/        <-- 🌳 DOMAIN "Notifications"
│   ├── data-access/      (NotificationsService...)
│   ├── feature/          (Notifications page)
│   ├── ui/               (NotificationsListComponent - dumb UI)
│   └── index.ts
│
├── admin/                <-- 🌳 DOMAIN "Admin"
│   ├── data-access/      (AdminReportsService, AdminModerationService...)
│   ├── feature/          (Admin pages)
│   ├── ui/               (Admin list components - dumb UI)
│   ├── guards/           (isAdminFn guard)
│   ├── routes/           (Lazy-loaded route definitions)
│   └── index.ts
│
├── public/               <-- 🌳 DOMAIN "Public" (Public-facing pages)
│   ├── feature/          (Landing page, Guidelines page)
│   └── index.ts
│
└── shared/               <-- 🌎 GLOBAL TOOLS (100% "Dumb" code)
    ├── ui/               (ConfirmDialog, CooldownButton, ImageForm, Loading,
    │                      MapForm, Toolbar, InputErrorHandler... - All reusable UI)
    ├── utils/            (Global services: Theme, Analytics, Geolocation,
    │                      Messaging, Upload, Notifications, Toolbar...
    │                      + Validators: allowedMimeTypes, maxFileSize
    │                      + Constants: i18n, pet_type)
    ├── models/           (Global entities, DTOs, and mappers)
    │   ├── entities/     (pet.entity.ts, user.entity.ts, report.entity.ts,
    │   │                  sighting.entity.ts, notification.entity.ts)
    │   ├── dto/          (create-pet.dto.ts, update-pet.dto.ts, create-report.dto.ts,
    │   │                  create-sighting.dto.ts, pet-document.dto.ts...)
    │   ├── mappers/      (pet.mapper.ts, user.mapper.ts, report.mapper.ts,
    │   │                  sighting.mapper.ts, notification.mapper.ts)
    │   └── index.ts      (Re-exports all models)
    └── index.ts          (Re-exports all shared code)
│
├── app.config.ts         <-- Main app configuration
├── app.routes.ts         <-- Root routing with lazy-loaded pages
└── app.ts                <-- Root component
```

### 1. Domains (e.g., `pets/`, `users/`, `reports/`, `sightings/`, `notifications/`, `admin/`)

These are the "features" or "vertical slices" of the application. Each folder is a self-contained "mini-app" responsible for one business domain.

Each domain folder follows a strict internal structure:

- `/data-access`: Contains the "brain" of the domain. This includes Angular **Services** (e.g., `PetsService`, `CreatePetService`) with the contract/token pattern for dependency injection, and state management logic. These services are the only way to interact with backend APIs or data stores for this domain.
- `/feature`: Contains the "smart" page components and complex feature components loaded by the router or used within the domain. These inject services from `data-access` and orchestrate business logic.
- `/ui`: (Optional) Contains "dumb" UI components specific to this domain. These components receive data via `input()` and emit events via `output()`. They do **not** inject services. (e.g., `PetFormComponent`, `PetCardComponent`).
- `/dto`: Data Transfer Objects - interfaces/types for API requests and responses specific to this domain.
- `/entities`: Domain models and business logic entities (e.g., `PetEntity`, `UserEntity`).
- `/mappers`: Pure functions to transform DTOs to/from entities.
- `/guards`: (Optional, only in `admin` and `core` domains) Route guards (e.g., `isAdminFn`, `isLoggedFn`).
- `index.ts`: **Public API barrel** - re-exports only the public-facing services (via tokens), entities, and DTOs that other parts of the app can use.

**Important**: Each domain is self-contained. Pages that belong to a domain live in that domain's `/feature` folder, not in a separate `pages/` directory.

### 2. `core/`

This holds the application's **root-level, singleton logic**. This code is foundational and loaded only once. It is the "plumbing" of the app.

- `core/data-access`: Global singleton services, primarily `AuthService` with contract/token pattern (AUTH_SERVICE).
- `core/guards`: Route guards (e.g., `isLoggedFn`, `isNotLoggedFn` from auth.guard).
- `core/interceptors`: HTTP interceptors (reserved for future use - e.g., JWT token injection).

**Important**: Core services follow the contract/token pattern used throughout the app - define an interface, create an InjectionToken, and provide a factory.

### 3. `shared/`

This holds all **global, reusable, and "dumb"** code. This directory is the "shared tool-kit" for the entire application.

- `shared/ui`: 100% generic, reusable UI components (e.g., `ConfirmDialog`, `CooldownButton`, `ImageForm`, `ImagePreviewDialog`, `Info`, `InputErrorHandler`, `Loading`, `MapForm`, `Title`, `Toolbar`). These components are presentation-only and can be used anywhere.
- `shared/utils`: Global utility services (with contract/token pattern), validators, and constants:
  - **Services**: `THEME_SERVICE`, `ANALYTICS_SERVICE`, `GEOLOCATION_SERVICE`, `MESSAGING_SERVICE`, `NOTIFICATION_SERVICE`, `TOOLBAR_SERVICE`, `UPLOAD_FILE_SERVICE`, `ADSENSE_SERVICE`
  - **Validators**: `allowedMimeTypesValidator`, `maxFileSizeValidator`
  - **Constants**: `I18N_LANGUAGES`, `PET_TYPE`
- `shared/models`: Global interfaces or types used across many domains (e.g., `BaseResponseDto`).
- `shared/index.ts`: Re-exports everything from ui/, utils/, and models/ for convenient imports.

---

## 🚦 Dependency Rules (How It Works)

To prevent chaos and circular dependencies, this architecture follows strict dependency rules:

- **LEGAL (✅):**

  - **Domain** -> `core` (e.g., `PetsService` can inject `AuthService`)
  - **Domain** -> `shared` (e.g., `PetListComponent` can use `SpinnerComponent`)
  - **Domain** -> **Another Domain** (e.g., `users/feature` can import from `pets/data-access` or `pets/ui`)

- **FORBIDDEN (⛔):**
  - `shared` -> `core` or `Domain` (Shared must be "dumb" and at the bottom)
  - `core` -> `Domain` (Core must not know about specific features)
  - **Domain** -> **Another Domain's `feature` folder** (This is critical! Never import a smart "page" component from another domain. This breaks lazy loading.)

### How to Handle Cross-Domain Scenarios

**Scenario:** "I need to show a list of pets on the User Profile page."

1.  The `ProfileComponent` (in `users/feature/profile.ts`) is a "smart" page component.
2.  It **injects** `OWNER_PET_SERVICE` (from domain's public API) to get the pet data via the token.
3.  It **imports and uses** the `PetCardComponent` (from `pets/ui/...`) to display each pet.
4.  It **imports** `PetEntity` from `@/shared/models` for type safety.

This is a **legal and intended** pattern. The `users/feature` is _consuming_ the public-facing `data-access` and `ui` exports of the `pets` domain through its public barrel.

**Important**: Always use TypeScript path aliases (`@/shared/models`, `@/shared/ui`, etc.) for shared code. Domain code can use relative imports internally but exposes public API through `index.ts`.

---

## ⚡ Getting Started

### Service Contract/Token Pattern

This application uses a consistent **Contract/Token pattern** for dependency injection instead of directly injecting service classes. This pattern:

- **Enables tree-shaking**: Only the used implementation is bundled
- **Improves testability**: Easy to provide mocks via the token
- **Supports future flexibility**: Can swap implementations without changing consumers

**How it works**:

1. Define an interface for the service (e.g., `interface AuthService`)
2. Create an `InjectionToken<AuthService>` with a factory that returns the implementation
3. Export only the token from the module's `index.ts`
4. Consumers inject using the token: `inject(AUTH_SERVICE)`

Example from `core/data-access/auth.service.contract.ts`:

```typescript
export const AUTH_SERVICE = new InjectionToken<AuthService>('AUTH_SERVICE', {
  providedIn: 'root',
  factory: () => new AuthServiceImpl(),
});
```

**Never directly import implementation classes** (`AuthServiceImpl`) - always use the token (`AUTH_SERVICE`).

### TypeScript Path Aliases

This application uses TypeScript path aliases (with `@/` prefix) to enforce architectural boundaries and improve import clarity:

**Core & Shared** (specific paths only):

- `@/core/data-access` → `src/app/core/data-access/index.ts` - Auth service (AUTH_SERVICE)
- `@/core/guards` → `src/app/core/guards/index.ts` - Auth guards (isLoggedFn, isNotLoggedFn)
- `@/core/interceptors` → `src/app/core/interceptors/index.ts` - HTTP interceptors
- `@/shared/ui` → `src/app/shared/ui/index.ts` - Reusable UI components (Toolbar, Loading, etc.)
- `@/shared/utils` → `src/app/shared/utils/index.ts` - Services, validators, constants
- `@/shared/models` → `src/app/shared/models/index.ts` - **All entities, DTOs, and mappers** (centralized)

**No Domain Paths**:
Domain paths (`@/pets`, `@/users`, etc.) are **not configured**. Domains export through their `index.ts` but use relative imports internally.

**Best Practices**:

- ✅ `import { PetEntity, CreatePetDto, mapPetToEntity } from '@/shared/models';` - All models from shared
- ✅ `import { Loading } from '@/shared/ui';` - Use specific barrel for shared UI
- ✅ `import { AUTH_SERVICE } from '@/core/data-access';` - Use specific core path
- ✅ `import { isLoggedFn } from '@/core/guards';` - Guards from guards barrel
- ❌ `import { PetEntity } from '@/pets';` - Domain paths not configured
- ❌ `import { PetEntity } from '../../pets/entities/pet.entity';` - Entities moved to shared/models
- ❌ `import { AUTH_SERVICE } from '@/core';` - No wildcard core import (doesn't exist)

The `@/` prefix distinguishes internal paths from external libraries. All entities, DTOs, and mappers are centralized in `shared/models/` with standard filenames (e.g., `pet.entity.ts`, `user.entity.ts`, `create-pet.dto.ts`).

---

## 🚀 Project Setup

### 1. Prerequisites

- Node.js (v18.x or higher)
- Angular CLI (`npm install -g @angular/cli`)
- Firebase CLI (`npm install -g firebase-tools`)

### 2. Installation

1.  Clone the repository:
    ```bash
    git clone [your-repo-url]
    cd [project-name]
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```

### 3. Environment Setup

This project requires a Firebase project to run.

1.  Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project.
2.  Enable **Authentication** (e.g., Email/Password, Google).
3.  Enable **Firestore** (Database).
4.  Find your project's configuration object:
    _Project Settings > General > Your apps > Web app_
5.  Copy the `firebaseConfig` object and paste it into:
    - `src/app/environments/environment.ts`
    - `src/app/environments/environment.prod.ts`

### 4. Run the Development Server

```bash
ng serve
```

The app will be available at `http://localhost:4200/`.

gcloud builds submit --tag europe-west1-docker.pkg.dev/pawdar-6379f/pawdar-registry/backend:latest . --project=pawdar-6379f

gcloud run deploy pawdar-backend \
 --image europe-west1-docker.pkg.dev/pawdar-6379f/pawdar-registry/backend:latest \
 --region europe-west1 \
 --allow-unauthenticated \
 --project=pawdar-6379f
