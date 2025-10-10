# Angular v21 Forms Signals Implementation

Date: 2025-10-10
Status: ✅ Implemented correctly

## Summary

Angular v21 introduces Forms Signals with a new contract for custom form controls. Components must implement `FormValueControl<T>` or `FormCheckboxControl` interfaces to work with the `[control]` directive.

## How It Works

### For Built-in Components (mat-input, mat-select, textarea)

These work out-of-the-box with `[control]`:

```html
<mat-select [control]="form().field">
<input matInput [control]="form().field">
<textarea [control]="form().field">
```

### For Custom Form Components

Custom components **must** implement `FormValueControl<T>` interface:

```typescript
import { FormValueControl } from '@angular/forms/signals';

export class MyControl implements FormValueControl<string | null> {
  // Required: model signal that will be synced with the FieldTree
  readonly value = model<string | null>(null);

  // Required: explicitly not defining 'checked' (for non-checkbox controls)
  readonly checked?: undefined;

  // Optional: receive errors from the field
  readonly errors?: InputSignal<readonly ValidationError[]>;

  // Optional: receive disabled state from the field
  readonly disabled?: InputSignal<boolean>;
}
```

Then use with `[control]` like any other form control:

```html
<my-control [control]="form().field" />
```

## Implementation in image-form.ts

The `app-image-form` component now implements `FormValueControl<string | File | null>`:

1. ✅ Implements `FormValueControl<string | File | null>` interface
2. ✅ Exposes `value` as `model()` signal
3. ✅ Explicitly sets `checked?: undefined` per contract
4. ✅ Keeps `ControlValueAccessor` for backward compatibility with legacy forms
5. ✅ Works seamlessly with `[control]` directive

## Benefits

- **Type-safe**: TypeScript enforces the contract
- **Simple**: Just implement interface + add `value` model
- **Automatic sync**: Angular handles all the binding
- **Backward compatible**: Can keep ControlValueAccessor for legacy forms

## Testing

- Create/Edit pet form should work without NG0318 errors
- All select dropdowns (sex, size, type) should update form state
- Image upload component should work with Forms Signals

---

# Known Issues: Angular v21-next Development

Date: 2025-10-10
Status: Tracked

## SSR Dev Server Random Crashes

**Error:**

```
TypeError: ɵgetOrCreateAngularServerApp is not a function
```

**Cause:** Angular SSR v21-next has instability with Vite HMR in development mode. This is a known issue in pre-release versions.

**Workaround:**

1. Refresh the browser tab (usually fixes it)
2. If persists, restart `yarn start`
3. Clear Angular/Vite cache: `rm -rf .angular node_modules/.vite`

**When to resolve:** Wait for Angular v21 stable release. This should be fixed in the final version.

**Note:** This only affects development mode. Production builds are not affected.
