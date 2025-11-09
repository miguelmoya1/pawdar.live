# Pawdar Frontend Architecture

## Overview

Pawdar is built with **Angular v21** using modern standalone components, signals-based reactivity, and Server-Side Rendering (SSR). The architecture follows Domain-Driven Design principles with vertical feature slices, strong typing, and dependency injection via tokens.

## Core Principles

1. **Standalone Components** - No NgModules, every component is standalone by default
2. **Signals Over RxJS** - Prefer `signal()`, `computed()`, and `rxResource()` for state management
3. **Lazy Loading** - All routes use `loadComponent` / `loadChildren` for code splitting
4. **Injection Tokens** - Services defined via `InjectionToken` with contract/implementation pattern
5. **Type Safety** - Strict TypeScript, no `any`, discriminated unions for domain states
6. **Vertical Slices** - Features are self-contained with data-access, ui, pages, and routes

## Folder Structure

```
src/app/
├── core/                    # Application-wide concerns
│   ├── data-access/        # Core services (auth, API clients)
│   ├── guards/             # Route guards (isLoggedFn, isAdminFn)
│   └── interceptors/       # HTTP interceptors
│
├── shared/                  # Cross-domain reusables
│   ├── services/           # Technical services (analytics, messaging, theme, etc.)
│   ├── validators/         # Reusable form validators
│   ├── constants/          # Shared constants (i18n config)
│   ├── ui/                 # Presentational components (toolbar, buttons)
│   └── models/             # Shared domain models
│
├── pets/                    # Pet domain vertical slice
│   ├── data-access/        # Pet-specific services
│   │   ├── pet/            # PET_SERVICE (CRUD operations)
│   │   ├── create-pet/     # CREATE_PET_SERVICE
│   │   ├── update-pet/     # UPDATE_PET_SERVICE
│   │   ├── delete-pet/     # DELETE_PET_SERVICE
│   │   ├── owner-pet/      # OWNER_PET_SERVICE
│   │   ├── all-pets/       # ALL_PETS_SERVICE
│   │   └── pet-form/       # PET_FORM_SERVICE
│   ├── pages/              # Route-level smart components
│   │   ├── pets.ts         # List page
│   │   ├── pet-detail/     # Detail page
│   │   ├── new-pet/        # Create page
│   │   └── edit-pet/       # Edit page
│   ├── ui/                 # Presentational components
│   │   ├── pet-card/
│   │   ├── pet-form/
│   │   └── pet-map/
│   ├── routes/             # Route configuration
│   │   └── pets.route.ts
│   └── index.ts            # Public API barrel
│
├── users/                   # User domain vertical slice
│   ├── pages/              # Profile, settings pages
│   ├── ui/                 # User-specific UI components
│   ├── routes/             # User routes
│   └── index.ts
│
├── notifications/           # Notifications domain
│   ├── data-access/        # Notification services
│   ├── pages/              # Notifications list page
│   ├── ui/                 # Notification components
│   └── index.ts
│
├── admin/                   # Admin domain
│   ├── data-access/        # Admin-specific services
│   ├── pages/              # Admin dashboard
│   ├── ui/                 # Admin components
│   ├── routes/             # Admin routes
│   └── index.ts
│
├── public/                  # Public-facing pages
│   ├── pages/
│   │   ├── landing/        # Landing page
│   │   └── guidelines/     # Guidelines page
│   └── index.ts
│
├── app.ts                   # Root component
├── app.routes.ts            # Root routing configuration
├── app.config.ts            # Application providers
└── server.ts                # SSR entry point
```

## Design Patterns

### 1. Service Contract Pattern

All services follow a contract-based dependency injection pattern for tree-shakability and testability:

**Contract (`*.service.contract.ts`)**:

```typescript
export interface AnalyticsService {
  logEvent(eventName: string, params?: Record<string, unknown>): void;
}

export const ANALYTICS_SERVICE = new InjectionToken<AnalyticsService>('AnalyticsService', {
  providedIn: 'root',
  factory: () => new AnalyticsServiceImpl(),
});
```

**Implementation (`*.service.ts`)**:

```typescript
export class AnalyticsServiceImpl implements AnalyticsService {
  logEvent(eventName: string, params?: Record<string, unknown>): void {
    // Implementation
  }
}
```

**Usage**:

```typescript
export class MyComponent {
  private analytics = inject(ANALYTICS_SERVICE);

  onClick() {
    this.analytics.logEvent('button_clicked');
  }
}
```

### 2. Signals-Based State Management

Prefer signals over RxJS for local and derived state:

```typescript
export class PetFormComponent {
  // Input signals
  pet = input.required<Pet>();

  // Output signals
  save = output<Pet>();

  // Local signals
  isSubmitting = signal(false);
  selectedImages = signal<File[]>([]);

  // Computed signals
  hasImages = computed(() => this.selectedImages().length > 0);
  canSubmit = computed(() => !this.isSubmitting() && this.hasImages());
}
```

### 3. Resource Pattern for Async Data

Use `rxResource` for reactive async operations:

```typescript
export const NOTIFICATION_SERVICE = new InjectionToken<NotificationService>('NotificationService', {
  providedIn: 'root',
  factory: () => {
    const auth = inject(FIREBASE_AUTH_SERVICE);

    const resource = rxResource({
      request: () => auth.user,
      loader: ({ request: user }) => {
        if (!user) return of([]);
        return fetchNotifications(user.uid);
      },
    });

    return {
      notifications: resource.value.asReadonly(),
      unreadCount: computed(() => resource.value()?.filter((n) => !n.read).length ?? 0),
    };
  },
});
```

### 4. Lazy Route Loading

All routes are lazy-loaded for optimal bundle splitting:

```typescript
export const routes: Routes = [
  {
    path: 'pets',
    loadChildren: () => import('./pets/routes/pets.route'),
  },
  {
    path: 'settings',
    canMatch: [isLoggedFn],
    loadComponent: () => import('./users/pages/settings/settings.page').then((m) => m.SettingsPage),
  },
];
```

### 5. Route Guards as Functions

Guards are pure functions for better tree-shaking:

```typescript
export const isLoggedFn: CanMatchFn = () => {
  const authService = inject(AUTH_SERVICE);
  return authService.isAuthenticated();
};

export const isAdminFn: CanMatchFn = () => {
  const authService = inject(AUTH_SERVICE);
  return authService.isAdmin();
};
```

## Component Architecture

### Component Structure

```typescript
@Component({
  selector: 'app-pet-card',
  imports: [DatePipe, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'block',
    '[class.disabled]': 'isDeleted()',
    '(click)': 'onClick($event)',
  },
  template: `...`,
  styles: `...`,
})
export class PetCard {
  // Inputs (required)
  pet = input.required<Pet>();

  // Inputs (optional)
  showActions = input(true);

  // Outputs
  delete = output<string>();

  // Local state
  isExpanded = signal(false);

  // Computed
  isDeleted = computed(() => this.pet().deletedAt != null);

  // Methods
  onClick(event: MouseEvent) {
    event.stopPropagation();
    this.isExpanded.update((v) => !v);
  }
}
```

### Template Guidelines

- Use new control flow: `@if`, `@for`, `@switch` (no `*ngIf`, `*ngFor`, `*ngSwitch`)
- Prefer class/style bindings over `ngClass`/`ngStyle`
- Keep templates declarative, push logic to TypeScript

```typescript
template: `
  @if (pets().length > 0) {
    @for (pet of pets(); track pet.id) {
      <app-pet-card [pet]="pet" />
    }
  } @else {
    <p>No pets found</p>
  }
`;
```

## State Management

### Signals Hierarchy

1. **Component Signals** - Local UI state (form values, loading flags)
2. **Service Signals** - Domain state exposed via injection tokens
3. **Resource Signals** - Async reactive data (API calls, Firebase queries)

### When to Use What

- **`signal()`** - Mutable local state
- **`computed()`** - Derived state from other signals
- **`linkedSignal()`** - Signals that sync with inputs
- **`rxResource()`** - Async operations that depend on reactive inputs
- **RxJS Observables** - Only when signals can't solve the problem (e.g., complex event streams)

## Internationalization (i18n)

- Translation keys in `public/i18n/{lang}.json`
- Use `@ngx-translate/core` with `TranslateService`
- Keys are short and namespaced: `notifications.markAll`, `pets.create.title`

```typescript
export class MyComponent {
  private translate = inject(TranslateService);

  title = this.translate.instant('pets.create.title');
}
```

Or in templates:

```html
<h1>{{ 'pets.create.title' | translate }}</h1>
```

## Styling

- **Tailwind CSS** for utility-first styling
- **Custom Material Theme** in `src/custom-theme.scss`
- Component styles for encapsulated visuals only
- Prefer utility classes over component CSS

```typescript
template: `
  <div class="flex gap-4 p-4 rounded-lg shadow-md">
    <button class="btn btn-primary">Save</button>
  </div>
`;
```

## Testing

- Unit tests via **Vitest** (see `vitest.config.ts`)
- Run with `ng test` or `yarn test`
- Prefer shallow tests with standalone components
- Inject tokens with `TestBed.provide`

```typescript
describe('PetCard', () => {
  it('should display pet name', () => {
    TestBed.configureTestingModule({
      imports: [PetCard],
    });

    const fixture = TestBed.createComponent(PetCard);
    fixture.componentRef.setInput('pet', mockPet);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain(mockPet.name);
  });
});
```

## Performance Guidelines

1. **ChangeDetectionStrategy.OnPush** on all components
2. **Lazy loading** for routes and heavy modules
3. **trackBy functions** in `@for` loops for large lists
4. **Dynamic imports** for code splitting
5. **Bundle budgets** enforced in `angular.json`

```typescript
@for (pet of pets(); track pet.id) {
  <app-pet-card [pet]="pet" />
}
```

## SSR Considerations

- **Server-safe code** - Use `isPlatformBrowser()` for browser-only APIs
- **Dynamic imports** - Avoid server-only code in browser bundles
- **Hydration** - Incremental hydration enabled via `withIncrementalHydration()`

```typescript
if (isPlatformBrowser(this.platformId)) {
  // Browser-only code (e.g., localStorage, window)
}
```

## Firebase Integration

- **Auth** - Firebase Authentication with `FIREBASE_AUTH_SERVICE`
- **Messaging** - FCM via `MESSAGING_SERVICE` contract
- **Storage** - File uploads via `UPLOAD_FILE_SERVICE`
- **Notifications** - Real-time via `NOTIFICATION_SERVICE` resource

All Firebase services use injection tokens and follow the contract pattern.

## Decision Rationale

### Why Signals Over RxJS?

Signals provide:

- Simpler mental model (push-pull vs. push-only)
- Better performance (fine-grained reactivity)
- Easier debugging (synchronous reads)
- Automatic cleanup (no subscription management)

Use RxJS only when needed (HTTP requests, complex event streams).

### Why Injection Tokens?

- **Tree-shakability** - Unused services are removed from bundle
- **Testability** - Easy to mock via `TestBed.provide`
- **Flexibility** - Swap implementations without changing consumers

### Why Vertical Slices?

- **Cohesion** - Related code stays together
- **Ownership** - Clear boundaries for teams
- **Scalability** - Add features without touching others
- **Lazy loading** - Load only what's needed per route

## Adding New Features

1. **Create feature folder** under `src/app/{feature}/`
2. **Add subfolders**: `data-access/`, `pages/`, `ui/`, `routes/`
3. **Define services** with contract pattern in `data-access/`
4. **Create pages** in `pages/` (route-level components)
5. **Build UI components** in `ui/` (presentational)
6. **Configure routes** in `routes/*.route.ts`
7. **Export public API** via `index.ts` barrel
8. **Wire routes** in `app.routes.ts`

### Example: Adding a "Reports" Feature

```bash
src/app/reports/
├── data-access/
│   ├── report/
│   │   ├── report.service.contract.ts
│   │   └── report.service.ts
│   └── index.ts
├── pages/
│   ├── reports-list.ts
│   └── report-detail.ts
├── ui/
│   ├── report-card/
│   └── report-form/
├── routes/
│   └── reports.route.ts
└── index.ts
```

## Best Practices Checklist

- ✅ Use `input.required<T>()` for mandatory inputs
- ✅ Use `output<T>()` for event emissions
- ✅ Set `changeDetection: ChangeDetectionStrategy.OnPush`
- ✅ Use `@if`, `@for`, `@switch` (not structural directives)
- ✅ Inject via tokens (not implementation classes)
- ✅ Prefer signals over subscriptions
- ✅ Use `trackBy` in `@for` for lists
- ✅ Keep components small and focused
- ✅ Export only public API via `index.ts`
- ✅ Add i18n keys for user-facing strings
- ✅ Write tests for complex logic
- ✅ Avoid `any` - use proper types

## Troubleshooting

### Import Errors

Ensure you're importing from barrel indices:

```typescript
// ❌ Bad
import { PetService } from './pets/data-access/pet/pet.service';

// ✅ Good
import { PET_SERVICE } from '@/pets';
```

### Signal Not Updating

Ensure you're using `set()` or `update()`, not direct mutation:

```typescript
// ❌ Bad
mySignal().push(item);

// ✅ Good
mySignal.update((arr) => [...arr, item]);
```

### Route Not Lazy Loading

Ensure you're using dynamic `import()`:

```typescript
// ❌ Bad
import { PetsPage } from './pets/pages/pets';

// ✅ Good
loadComponent: () => import('./pets/pages/pets').then((m) => m.PetsPage);
```

## References

- [Angular Docs](https://angular.dev)
- [Angular Signals Guide](https://angular.dev/guide/signals)
- [RxResource API](https://angular.dev/api/core/rxjs-interop/rxResource)
- [Standalone Components](https://angular.dev/guide/components/importing)
- [Lazy Loading Routes](https://angular.dev/guide/routing/common-router-tasks#lazy-loading)
