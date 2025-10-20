# E2E Testing Helpers

## Authentication Helper (`auth.helper.ts`)

Utilidades para simular autenticación con Firebase en tests E2E usando Playwright.

### 🎯 Funcionalidades

- ✅ Login con Google usando Firebase Auth Emulator
- ✅ Logout de usuario autenticado
- ✅ Verificación de estado de autenticación
- ✅ Creación de usuarios de prueba vía API del emulador

---

## 🔐 Login con Google

### Flujo de Autenticación

El login en Pawdar sigue este flujo:

1. **Ir a `/pets`** - Página donde aparece el botón de login
2. **Click en botón login** - Botón en toolbar (arriba a la derecha) con icono de login
3. **Popup del emulador** - Firebase Auth Emulator abre popup automáticamente
4. **Llenar credenciales** - Email y display name en el formulario del emulador
5. **Cerrar popup** - Al completar, popup se cierra y usuario queda autenticado

### Uso Básico

```typescript
import { loginWithGoogle } from '../helpers/auth.helper';

test('should login user', async ({ page }) => {
  await loginWithGoogle(page);

  // Usuario ya autenticado
  const profileIcon = page.locator('[data-testid="nav-profile-link"]');
  await expect(profileIcon).toBeVisible();
});
```

### Con opciones personalizadas

```typescript
await loginWithGoogle(page, {
  email: 'johndoe@example.com',
  displayName: 'John Doe',
  waitForNavigation: true, // Por defecto es true
});
```

### Parámetros

| Parámetro           | Tipo      | Default              | Descripción                                    |
| ------------------- | --------- | -------------------- | ---------------------------------------------- |
| `email`             | `string`  | `'test@example.com'` | Email del usuario de prueba                    |
| `displayName`       | `string`  | `'Test User'`        | Nombre visible del usuario                     |
| `waitForNavigation` | `boolean` | `true`               | Esperar a que termine la navegación post-login |

---

## 🚪 Logout

```typescript
import { logout } from '../helpers/auth.helper';

test('should logout user', async ({ page }) => {
  // Primero hacer login
  await loginWithGoogle(page);

  // Luego hacer logout
  await logout(page);

  // Verificar que el usuario ya no está autenticado
  const loginButton = page.locator('[data-testid="auth-login-button"]');
  await expect(loginButton).toBeVisible();
});
```

---

## ✅ Verificar estado de autenticación

```typescript
import { isLoggedIn } from '../helpers/auth.helper';

test('should check auth state', async ({ page }) => {
  await page.goto('/');

  // Verificar que NO está autenticado
  expect(await isLoggedIn(page)).toBe(false);

  // Hacer login
  await loginWithGoogle(page);

  // Verificar que SÍ está autenticado
  expect(await isLoggedIn(page)).toBe(true);
});
```

---

## 🏗️ Crear usuario de prueba vía API

Para casos donde necesitas crear usuarios sin usar la UI (setup de fixtures, tests de API, etc.):

```typescript
import { createTestUser } from '../helpers/auth.helper';

test.beforeAll(async () => {
  // Crear usuario de prueba antes de todos los tests
  await createTestUser('admin@example.com', 'Admin User', {
    photoURL: 'https://example.com/photo.jpg',
    emailVerified: true,
  });
});
```

### Parámetros

| Parámetro               | Tipo      | Requerido | Descripción                                   |
| ----------------------- | --------- | --------- | --------------------------------------------- |
| `email`                 | `string`  | ✅ Sí     | Email del usuario                             |
| `displayName`           | `string`  | ✅ Sí     | Nombre del usuario                            |
| `options.photoURL`      | `string`  | ❌ No     | URL de la foto de perfil                      |
| `options.emailVerified` | `boolean` | ❌ No     | Si el email está verificado (default: `true`) |

---

## 🧪 Ejemplo Completo

```typescript
import { expect, test } from '@playwright/test';
import { loginWithGoogle, logout, isLoggedIn } from '../helpers/auth.helper';

test.describe('User Authentication Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('complete auth flow', async ({ page }) => {
    // 1. Verificar estado inicial (no autenticado)
    expect(await isLoggedIn(page)).toBe(false);

    // 2. Login con Google
    await loginWithGoogle(page, {
      email: 'testuser@example.com',
      displayName: 'Test User',
    });

    // 3. Verificar autenticado
    expect(await isLoggedIn(page)).toBe(true);
    await expect(page).toHaveURL(/\/profile/);

    // 4. Navegar a otras páginas mantiene sesión
    await page.goto('/pets');
    expect(await isLoggedIn(page)).toBe(true);

    // 5. Logout
    await logout(page);

    // 6. Verificar ya no autenticado
    expect(await isLoggedIn(page)).toBe(false);
  });

  test('multiple users can login sequentially', async ({ page }) => {
    // Login primer usuario
    await loginWithGoogle(page, {
      email: 'user1@example.com',
      displayName: 'User One',
    });

    // Logout
    await logout(page);

    // Login segundo usuario
    await loginWithGoogle(page, {
      email: 'user2@example.com',
      displayName: 'User Two',
    });

    expect(await isLoggedIn(page)).toBe(true);
  });
});
```

---

## 🔧 Cómo Funciona

### Firebase Auth Emulator

El emulador de Firebase Auth (puerto 9099) proporciona una interfaz especial para testing que:

1. **No requiere credenciales reales** - Crea usuarios automáticamente
2. **Popup especial** - Muestra una UI de prueba en lugar del popup real de Google
3. **Auto-aprobación** - No requiere interacción manual
4. **Persistencia** - Los usuarios creados persisten durante la sesión del emulador

### Flujo del Helper

```
┌─────────────────────────────────────────────────────────┐
│  1. Click en botón login (toolbar)                     │
│     [data-testid="auth-login-button"]                   │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│  2. Esperar popup del emulador                         │
│     page.waitForEvent('popup')                          │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│  3. Interactuar con UI del emulador                    │
│     - Llenar email                                      │
│     - Llenar displayName                                │
│     - Click "Sign in with Google"                       │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│  4. Esperar cierre del popup                           │
│     popup.waitForEvent('close')                         │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│  5. Verificar autenticación exitosa                     │
│     Profile icon visible                                │
│     [data-testid="nav-profile-link"]                    │
└─────────────────────────────────────────────────────────┘
```

---

## 🐛 Troubleshooting

### Popup no se abre

**Problema**: El popup no aparece o timeout esperando popup

**Solución**:

- Verificar que el emulador está corriendo (`firebase emulators:start`)
- Verificar que el botón de login está visible antes de hacer click
- Aumentar timeout: `page.waitForEvent('popup', { timeout: 15000 })`

### Login button not found

**Problema**: `Error: Locator not found [data-testid="auth-login-button"]`

**Solución**:

- Verificar que el usuario NO está ya autenticado
- El botón de login solo aparece cuando el usuario NO está autenticado
- Usar `logout()` antes de intentar nuevo login en tests subsecuentes

### Profile icon not visible after login

**Problema**: Login completa pero verificación falla

**Solución**:

- Esperar más tiempo para navegación: `waitForNavigation: true`
- Verificar que el servicio de auth está correctamente configurado
- Revisar consola del navegador para errores de Firebase

### Tests fallan en CI

**Problema**: Tests pasan local pero fallan en CI

**Solución**:

- Verificar que los emuladores se inician correctamente en `global-setup.ts`
- Aumentar timeouts para CI (máquinas más lentas)
- Revisar que el puerto 9099 está disponible

---

## 📚 Referencias

- [Firebase Auth Emulator](https://firebase.google.com/docs/emulator-suite/connect_auth)
- [Playwright Popup Handling](https://playwright.dev/docs/pages#handling-popups)
- [Test IDs Reference](../../src/app/constants/test-ids.ts)
