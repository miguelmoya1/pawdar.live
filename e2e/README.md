# 🧪 Tests End-to-End (E2E) - Pawdar

Sistema de tests E2E usando Playwright para validar flujos completos de la aplicación con Firebase Emulators.

## 📦 Instalación

Las dependencias ya están instaladas. Los navegadores de Playwright se instalan automáticamente al ejecutar los tests.

## 🚀 Ejecución de Tests - SOLO 2 COMANDOS

### 🎯 Para desarrollo local (con UI)

```bash
npm run e2e
```

**Esto automáticamente:**

- ✅ Inicia Firebase Emulators
- ✅ Inicia el servidor de desarrollo (ng serve)
- ✅ Carga datos de prueba
- ✅ Ejecuta todos los tests con navegador visible
- ✅ Limpia todo al terminar

### 🤖 Para CI/GitHub Actions (sin UI)

```bash
npm run e2e:ci
```

**Esto automáticamente:**

- ✅ Inicia Firebase Emulators
- ✅ Inicia el servidor de desarrollo (ng serve)
- ✅ Carga datos de prueba
- ✅ Ejecuta todos los tests en modo headless
- ✅ Genera reportes HTML
- ✅ Limpia todo al terminar

### 🎨 Modo UI interactivo (opcional)

```bash
npm run e2e:ui
```

Para desarrollo con interfaz gráfica de Playwright donde puedes ver cada test paso a paso.

## 📁 Estructura

```
e2e/
├── helpers/
│   └── page-helpers.ts          # Funciones auxiliares para tests
├── pages/
│   ├── auth.page.ts             # Page Object para autenticación
│   ├── pet-form.page.ts         # Page Object para crear/editar pets
│   └── pet-detail.page.ts       # Page Object para detalle de pet
├── fixtures/                     # (Pendiente) Datos de prueba
│   ├── images/                   # Imágenes de prueba
│   └── pets.json                 # Datos de pets para seed
├── screenshots/                  # Screenshots de tests fallidos
├── pet-lifecycle.spec.ts        # Tests del ciclo completo de pets
├── TESTID_GUIDE.md              # Guía para agregar data-testid
└── README.md                     # Este archivo
```

## 🎯 Convención de data-testid

Todos los elementos interactivos deben tener `data-testid` para facilitar los tests.

### Uso en componentes:

```typescript
import { TEST_IDS } from '@constants/test-ids';

@Component({
  template: ` <button [attr.data-testid]="TEST_IDS.petForm.submitButton">Submit</button> `,
})
export class MyComponent {
  protected readonly TEST_IDS = TEST_IDS;
}
```

### Uso en tests:

```typescript
import { TEST_IDS } from '../src/app/constants/test-ids';

test('should submit form', async ({ page }) => {
  await page.getByTestId(TEST_IDS.petForm.submitButton).click();
});
```

## 📝 Tests Disponibles

### ✅ pet-lifecycle.spec.ts

Tests del ciclo completo de mascotas:

- [ ] Crear una mascota
- [ ] Editar una mascota
- [ ] Marcar como perdida
- [ ] Reportar avistamiento
- [ ] Crear reporte
- [ ] Marcar como encontrada
- [ ] Eliminar mascota

### 🎯 Pendientes

- [ ] Tests de autenticación (login/logout)
- [ ] Tests de mapa de mascotas
- [ ] Tests de perfil de usuario
- [ ] Tests de notificaciones
- [ ] Tests de búsqueda
- [ ] Tests de filtros

## 🔧 Page Objects

Los Page Objects encapsulan la lógica de interacción con las páginas:

### AuthPage

```typescript
const authPage = new AuthPage(page);
await authPage.goto();
await authPage.loginWithGoogle();
await authPage.logout();
```

### PetFormPage

```typescript
const petFormPage = new PetFormPage(page);
await petFormPage.createPet({
  name: 'Max',
  species: 'DOG',
  sex: 'MALE',
  size: 'LARGE',
});
```

### PetDetailPage

```typescript
const petDetailPage = new PetDetailPage(page);
await petDetailPage.goto('pet-id');
await petDetailPage.markAsMissing({ lat: 40.7128, lng: -74.006 });
await petDetailPage.reportSighting({ lat: 40.7128, lng: -74.006 }, 'Saw near park');
```

## 🧩 Helpers Disponibles

```typescript
import {
  waitForAppReady,
  fillField,
  clickButton,
  selectOption,
  uploadFile,
  waitForNavigation,
  expectVisible,
  expectHidden,
  waitForSuccess,
  waitForError,
} from './helpers/page-helpers';

// Ejemplo de uso
await fillField(page, TEST_IDS.petForm.nameInput, 'Max');
await clickButton(page, TEST_IDS.petForm.submitButton);
await waitForSuccess(page);
```

## 🎬 Workflow Recomendado

### 1. Desarrollo de Features

Cuando desarrolles una nueva feature:

1. Agregar `data-testid` a los elementos clave (ver `TESTID_GUIDE.md`)
2. Crear o actualizar el Page Object correspondiente
3. Escribir tests E2E para los flujos principales
4. Ejecutar con `npm run e2e:ui` para desarrollo interactivo

### 2. Pre-Deploy

Antes de hacer deploy a producción:

```bash
# 1. Ejecutar tests unitarios
npm run test:ci

# 2. Iniciar emulators con datos de seed
npm run emulators:data

# 3. En otra terminal, ejecutar tests E2E
npm run e2e

# 4. Verificar que todos los tests pasen
```

### 3. CI/CD

Los tests E2E deben ejecutarse en CI antes de cada deploy:

```yaml
# .github/workflows/e2e.yml (ejemplo)
- name: Install dependencies
  run: npm ci

- name: Install Playwright
  run: npx playwright install --with-deps

- name: Start Firebase Emulators
  run: npm run emulators:data &

- name: Run E2E tests
  run: npm run e2e
```

## 🐛 Debugging

### Ver tests en modo UI

```bash
npm run e2e:ui
```

Esto abre una interfaz gráfica donde puedes:

- Ver todos los tests
- Ejecutar tests individualmente
- Ver screenshots y videos
- Inspeccionar el DOM en cada paso

### Debug paso a paso

```bash
npm run e2e:debug
```

Esto pausa la ejecución y te permite:

- Inspeccionar el navegador
- Ejecutar comandos en la consola
- Ver el estado de la página

### Screenshots automáticos

Los screenshots se guardan automáticamente cuando un test falla en:

```
test-results/<test-name>/test-failed-1.png
```

## 📊 Reports

Después de ejecutar los tests, puedes ver un reporte HTML:

```bash
npx playwright show-report
```

## 🎯 Próximos Pasos

### Implementación Inmediata

1. **Agregar data-testid a todos los componentes** siguiendo `TESTID_GUIDE.md`
   - [ ] Toolbar
   - [ ] Pet Form (new-pet, edit-pet)
   - [ ] Pet Detail
   - [ ] Pet Action Buttons
   - [ ] Mark as Missing Popup
   - [ ] Create Sighting Popup
   - [ ] Create Report Popup
   - [ ] Pets Map
   - [ ] Profile Page
   - [ ] Owned Pets

2. **Crear datos de seed para emulators**

   ```
   e2e/fixtures/
   ├── pets.json
   ├── users.json
   └── images/
       ├── dog.jpg
       └── cat.jpg
   ```

3. **Completar tests del ciclo de vida de pets**
   - Usar datos de fixture
   - Agregar verificaciones completas
   - Agregar casos de error

4. **Agregar tests de autenticación**
   - Login/Logout
   - Permisos

5. **Agregar tests de mapa**
   - Visualización de mascotas
   - Filtros
   - Click en marcadores

### Mejoras Futuras

- [ ] Tests visuales (screenshot comparison)
- [ ] Tests de performance
- [ ] Tests de accesibilidad (a11y)
- [ ] Tests móviles (Capacitor)
- [ ] Tests de carga
- [ ] Integración con CI/CD

## 📚 Recursos

- [Playwright Documentation](https://playwright.dev/)
- [Firebase Emulators](https://firebase.google.com/docs/emulator-suite)
- [Page Object Model](https://playwright.dev/docs/pom)
- [Best Practices](https://playwright.dev/docs/best-practices)

## 💡 Tips

- **Usa `data-testid` en lugar de selectores CSS** para tests más estables
- **Agrupa tests relacionados** con `test.describe()`
- **Usa Page Objects** para reutilizar lógica
- **Ejecuta tests en paralelo** cuando sea posible (cuidado con emulators)
- **Toma screenshots** liberalmente para debugging
- **No hagas tests demasiado largos** - divide en casos más pequeños
