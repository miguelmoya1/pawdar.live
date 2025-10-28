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
│   ├── data-access/
│   │   └── auth.service.ts
│   ├── guards/
│   │   └── auth.guard.ts
│   └── interceptors/
│       └── jwt.interceptor.ts
│
├── pets/                 <-- 🌳 DOMAIN "Pets" (A self-contained feature)
│   ├── data-access/      (PetsService, PetsState...)
│   ├── feature/          (PetListComponent, PetDetailComponent...)
│   ├── ui/               (PetCardComponent, PetFormComponent...)
│   └── pets.routes.ts
│
├── users/                <-- 🌳 DOMAIN "Users" (A self-contained feature)
│   ├── data-access/      (UserService...)
│   ├── feature/          (UserProfileComponent...)
│   ├── ui/               (UserAvatarComponent...)
│   └── users.routes.ts
│
├── (reports, notifications, sightings...)
│
└── shared/               <-- 🌎 GLOBAL TOOLS (100% "Dumb" code)
    │
    ├── ui/               (SpinnerComponent, ModalComponent, ButtonComponent...)
    └── utils/            (Validators, Formatters, Constants...)

│
├── app.config.ts         <-- Main app configuration
├── app.routes.ts
└── app.component.ts
```

### 1. Domains (e.g., `pets/`, `users/`, `reports/`)

These are the "features" or "vertical slices" of the application. Each folder is a self-contained "mini-app" responsible for one business domain.

Each domain folder follows a strict internal structure:

- `/data-access`: Contains the "brain" of the domain. This includes Angular **Services** (e.g., `PetsService`), state management logic, and data models specific to this domain.
- `/feature`: Contains the "smart" components (or "pages") loaded by the router. These are the entry points to the domain. They inject services from `data-access` and orchestrate logic.
- `/ui`: Contains "dumb" components specific to this domain. These components receive data via `@Input()` and emit events via `@Output()`. They do **not** inject services. (e.g., `PetCardComponent`).
- `/utils`: (Optional) Helper functions or constants used only within this domain.

### 2. `core/`

This holds the application's **root-level, singleton logic**. This code is foundational and loaded only once. It is the "plumbing" of the app.

- `core/data-access`: Global singleton services, primarily `AuthService`.
- `core/guards`: Route guards (e.g., `AuthGuard`, `AdminGuard`).
- `core/interceptors`: HTTP interceptors (e.g., `JwtInterceptor` to add auth tokens to all API requests).

### 3. `shared/`

This holds all **global, reusable, and "dumb"** code. This directory is the "shared tool-kit" for the entire application.

- `shared/ui`: 100% generic UI components (e.g., `SpinnerComponent`, `ModalComponent`, `ButtonComponent`).
- `shared/utils`: Global utility functions, constants, or validators (e.g., `PasswordValidator`).
- `shared/models`: (Optional) Global interfaces or types used across many domains (e.g., `ApiResponse`).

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

1.  The `UserProfileComponent` (in `users/feature/`) is a "smart" component.
2.  It **injects** `PetsService` (from `pets/data-access/`) to get the data.
3.  It **imports and uses** the `PetCardComponent` (from `pets/ui/`) to display the data.

This is a **legal and intended** pattern. The `users` domain is _consuming_ the public-facing `data-access` and `ui` libraries of the `pets` domain.

---

## ⚡ Getting Started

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
