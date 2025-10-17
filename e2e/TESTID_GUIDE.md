# Guía para Agregar data-testid a Componentes

Esta guía explica cómo agregar `data-testid` attributes a los componentes de Angular para facilitar los tests E2E y unitarios.

## 📋 Convención de Nombres

- **Formato**: `kebab-case`
- **Prefijo**: Nombre del componente o feature
- **Consistencia**: Usar constantes de `src/app/constants/test-ids.ts`

## 🎯 Uso en Templates

### Importar constantes

```typescript
import { TEST_IDS } from '@constants/test-ids';

@Component({
  // ...
})
export class MyComponent {
  protected readonly TEST_IDS = TEST_IDS; // Exponer para el template
}
```

### Agregar a elementos HTML

```html
<!-- Buttons -->
<button [attr.data-testid]="TEST_IDS.petForm.submitButton">Submit</button>

<!-- Inputs -->
<input type="text" [attr.data-testid]="TEST_IDS.petForm.nameInput" [(ngModel)]="name" />

<!-- Containers -->
<div [attr.data-testid]="TEST_IDS.petDetail.container">
  <!-- content -->
</div>

<!-- Dynamic IDs (para listas) -->
<div *ngFor="let pet of pets" [attr.data-testid]="'pet-card-' + pet.id">{{ pet.name }}</div>
```

## 🔧 Componentes Prioritarios

### 1. **Toolbar** (`src/app/components/impl/toolbar/toolbar.ts`)

```html
<mat-toolbar [attr.data-testid]="TEST_IDS.nav.toolbar">
  <button [attr.data-testid]="TEST_IDS.nav.backButton" *ngIf="showBack()">Back</button>

  <a [attr.data-testid]="TEST_IDS.nav.homeLink" routerLink="/">Home</a>
  <a [attr.data-testid]="TEST_IDS.nav.petsLink" routerLink="/pets">Pets</a>
  <a [attr.data-testid]="TEST_IDS.nav.profileLink" routerLink="/profile">Profile</a>

  <!-- Auth buttons -->
  <button [attr.data-testid]="TEST_IDS.auth.loginButton" *ngIf="!isLoggedIn">Login</button>

  <img [attr.data-testid]="TEST_IDS.auth.userAvatar" *ngIf="isLoggedIn" [src]="user.photoURL" />
</mat-toolbar>
```

### 2. **Pet Form** (`src/app/pages/pets/pages/new-pet/new-pet.ts` y `edit-pet.ts`)

```html
<form [attr.data-testid]="TEST_IDS.petForm.container">
  <!-- Name -->
  <input [attr.data-testid]="TEST_IDS.petForm.nameInput" formControlName="name" />
  <span [attr.data-testid]="TEST_IDS.petForm.nameError" *ngIf="errors.name">
    {{ errors.name }}
  </span>

  <!-- Description -->
  <textarea
    [attr.data-testid]="TEST_IDS.petForm.descriptionInput"
    formControlName="description"
  ></textarea>

  <!-- Species -->
  <select [attr.data-testid]="TEST_IDS.petForm.speciesSelect" formControlName="species">
    <option value="DOG">Dog</option>
    <option value="CAT">Cat</option>
  </select>

  <!-- Other fields... -->

  <!-- Image Upload -->
  <app-image-form [attr.data-testid]="TEST_IDS.petForm.imageUpload" formControlName="image" />

  <!-- Submit -->
  <button [attr.data-testid]="TEST_IDS.petForm.submitButton" type="submit">Save</button>

  <button [attr.data-testid]="TEST_IDS.petForm.cancelButton" type="button">Cancel</button>
</form>
```

### 3. **Pet Detail** (`src/app/pages/pets/pages/pet-detail/pet-detail.ts`)

```html
<div [attr.data-testid]="TEST_IDS.petDetail.container">
  <h1 [attr.data-testid]="TEST_IDS.petDetail.name">{{ pet.name }}</h1>
  <span [attr.data-testid]="TEST_IDS.petDetail.status">{{ pet.status }}</span>

  <img [attr.data-testid]="TEST_IDS.petDetail.image" [src]="pet.imageUrl" />

  <p [attr.data-testid]="TEST_IDS.petDetail.description">{{ pet.description }}</p>

  <!-- Action Buttons -->
  <app-pet-action-buttons [pet]="pet" />
</div>
```

### 4. **Pet Action Buttons** (`src/app/pages/pets/pages/pet-detail/components/pet-action-buttons/pet-action-buttons.ts`)

```html
<button [attr.data-testid]="TEST_IDS.petDetail.editButton" (click)="editPet.emit()">Edit</button>

<button [attr.data-testid]="TEST_IDS.petDetail.deleteButton" (click)="deletePet.emit()">
  Delete
</button>

<button
  [attr.data-testid]="TEST_IDS.petDetail.markAsMissingButton"
  *ngIf="canMarkMissing"
  (click)="changeStatus.emit('MISSING')"
>
  Mark as Missing
</button>

<button
  [attr.data-testid]="TEST_IDS.petDetail.markAsFoundButton"
  *ngIf="canMarkFound"
  (click)="changeStatus.emit('FOUND')"
>
  Mark as Found
</button>

<button
  [attr.data-testid]="TEST_IDS.petDetail.reportSightingButton"
  (click)="reportSighting.emit()"
>
  Report Sighting
</button>
```

### 5. **Mark as Missing Popup** (`src/app/pages/profile/components/mark-as-missing-popup/mark-as-missing-popup.ts`)

```html
<div [attr.data-testid]="TEST_IDS.markMissing.popup">
  <h2>Mark as Missing</h2>

  <app-map-form [attr.data-testid]="TEST_IDS.markMissing.mapForm" formControlName="location" />

  <input
    [attr.data-testid]="TEST_IDS.markMissing.dateInput"
    type="datetime-local"
    formControlName="lastSeenAt"
  />

  <textarea [attr.data-testid]="TEST_IDS.markMissing.notesInput" formControlName="notes"></textarea>

  <button [attr.data-testid]="TEST_IDS.markMissing.confirmButton" (click)="confirm()">
    Confirm
  </button>

  <button [attr.data-testid]="TEST_IDS.markMissing.cancelButton" (click)="cancel()">Cancel</button>
</div>
```

### 6. **Create Sighting Popup** (`src/app/pages/pets/components/create-sighting-popup/create-sighting-popup.ts`)

```html
<div [attr.data-testid]="TEST_IDS.reportSighting.popup">
  <h2>Report Sighting</h2>

  <app-map-form [attr.data-testid]="TEST_IDS.reportSighting.mapForm" formControlName="location" />

  <textarea
    [attr.data-testid]="TEST_IDS.reportSighting.notesInput"
    formControlName="notes"
  ></textarea>

  <app-image-form
    [attr.data-testid]="TEST_IDS.reportSighting.imageUpload"
    formControlName="image"
  />

  <button [attr.data-testid]="TEST_IDS.reportSighting.submitButton" type="submit">Submit</button>

  <button [attr.data-testid]="TEST_IDS.reportSighting.cancelButton" type="button">Cancel</button>
</div>
```

### 7. **Pets Map** (`src/app/pages/pets/components/pet-map/pets-map.ts`)

```html
<div [attr.data-testid]="TEST_IDS.pets.map">
  <google-map>
    <map-marker
      *ngFor="let pet of pets()"
      [attr.data-testid]="'pets-map-marker-' + pet.id"
      [position]="pet.location"
    />
  </google-map>

  <button [attr.data-testid]="TEST_IDS.pets.createButton" routerLink="/pets/new">Create Pet</button>
</div>
```

### 8. **Profile Page** (`src/app/pages/profile/profile.ts`)

```html
<div [attr.data-testid]="TEST_IDS.profile.container">
  <div [attr.data-testid]="TEST_IDS.profile.userInfo">
    <h2 [attr.data-testid]="TEST_IDS.profile.userName">{{ user.name }}</h2>
    <span [attr.data-testid]="TEST_IDS.profile.userEmail">{{ user.email }}</span>
  </div>

  <app-owned-pets [attr.data-testid]="TEST_IDS.profile.ownedPetsList" />
</div>
```

### 9. **Owned Pets** (`src/app/pages/profile/components/owned-pets/owned-pets.ts`)

```html
<div [attr.data-testid]="TEST_IDS.profile.ownedPetsList">
  <div *ngFor="let pet of pets()" [attr.data-testid]="'profile-owned-pet-card-' + pet.id">
    <h3>{{ pet.name }}</h3>
    <p>{{ pet.status }}</p>
  </div>
</div>
```

## 🧪 Uso en Tests

### Tests E2E (Playwright)

```typescript
import { test, expect } from '@playwright/test';
import { TEST_IDS } from '../src/app/constants/test-ids';

test('should create a pet', async ({ page }) => {
  await page.goto('/pets/new');

  // Fill form
  await page.getByTestId(TEST_IDS.petForm.nameInput).fill('Max');
  await page.getByTestId(TEST_IDS.petForm.descriptionInput).fill('A friendly dog');

  // Submit
  await page.getByTestId(TEST_IDS.petForm.submitButton).click();

  // Verify
  await expect(page.getByTestId(TEST_IDS.petDetail.name)).toContainText('Max');
});
```

### Tests Unitarios (Vitest)

```typescript
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TEST_IDS } from '@constants/test-ids';

it('should render submit button', () => {
  const compiled = fixture.nativeElement;
  const button = compiled.querySelector(`[data-testid="${TEST_IDS.petForm.submitButton}"]`);
  expect(button).toBeTruthy();
});
```

## ✅ Checklist de Implementación

- [ ] Agregar `TEST_IDS` a toolbar
- [ ] Agregar `TEST_IDS` a pet form (new-pet y edit-pet)
- [ ] Agregar `TEST_IDS` a pet detail
- [ ] Agregar `TEST_IDS` a pet action buttons
- [ ] Agregar `TEST_IDS` a mark-as-missing popup
- [ ] Agregar `TEST_IDS` a create-sighting popup
- [ ] Agregar `TEST_IDS` a create-report popup
- [ ] Agregar `TEST_IDS` a pets map
- [ ] Agregar `TEST_IDS` a profile page
- [ ] Agregar `TEST_IDS` a owned-pets
- [ ] Agregar `TEST_IDS` a componentes comunes (map-form, image-form, cooldown-button)

## 🚀 Próximos Pasos

1. Agregar `data-testid` a todos los componentes según esta guía
2. Ejecutar tests E2E: `npm run e2e:ui`
3. Verificar que todos los selectores funcionan
4. Completar los tests con datos reales y fixtures
5. Ejecutar con emuladores: `npm run e2e:with-emulators`
