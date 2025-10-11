# 🚀 Migración de Functions: Firestore → Data Connect

## ✅ Cambios Realizados

### 1. Archivos Actualizados

#### `functions/src/index.ts`

- ❌ **Eliminado**: Todos los triggers de Firestore (`onPetUpdated`, `onPetDeleted`, etc.)
- ❌ **Eliminado**: Lógica de geohash (ya no necesaria)
- ✅ **Mantenido**: `dailyOrphanImageCleanup` (pendiente actualización)
- 📝 **Agregado**: Documentación sobre migración

#### `functions/src/triggers/on-daily-orphan-image-cleanup.ts`

- ⚠️ **Temporalmente deshabilitado**: Necesita actualizarse para usar Data Connect
- 📝 **Agregado**: TODOs para implementación con Data Connect

#### `dataconnect/connector/queries.gql`

- ✅ **Agregado**: `GetAllActivePets` - Para cleanup de imágenes
- ✅ **Agregado**: `GetRecentSightings` - Para notificaciones de sightings
- ✅ **Agregado**: `GetPetsWithHighReportCount` - Para cuarentena automática

### 2. Funciones que YA NO SE NECESITAN ❌

Estas funciones se pueden **eliminar completamente**:

```bash
rm functions/src/triggers/on-pet-location-updated.ts
rm functions/src/triggers/on-pet-images-updated.ts
rm functions/src/triggers/on-report-created.ts
rm functions/src/triggers/on-report-updated.ts
rm functions/src/triggers/on-sighting-created.ts
```

**Razón**: Estas dependían de triggers de Firestore que ya no existen.

## 📋 Pasos Siguientes

### Paso 1: Regenerar SDK de Data Connect

```bash
firebase dataconnect:sdk:generate
```

Esto generará los tipos TypeScript para las nuevas queries.

### Paso 2: Desplegar las Queries

```bash
firebase deploy --only dataconnect
```

### Paso 3: Implementar Notificaciones (OPCIONAL)

Si necesitas notificaciones en tiempo cercano a real, implementa polling:

#### A. Crear `functions/src/triggers/on-sighting-polling.ts`

```typescript
import { executeQuery } from '../dataconnect-generated';
import { getRecentSightingsRef } from '../dataconnect-generated';
import { sendMulticast } from '../data/push.repository';

export const pollRecentSightings = async () => {
  // Obtener sightings de los últimos 5 minutos
  const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);

  const { data } = await executeQuery(
    getRecentSightingsRef({ since: fiveMinutesAgo.toISOString() }),
  );

  for (const sighting of data.sightings) {
    const owner = sighting.pet.owner;
    const tokens = owner.fcmTokens.filter((t) => t);

    if (tokens.length === 0) continue;

    await sendMulticast(tokens, {
      notification: {
        title: `Nueva observación de ${sighting.pet.name}`,
        body: sighting.message,
      },
      data: {
        type: 'sighting_created',
        petId: sighting.pet.id,
        sightingId: sighting.id,
      },
    });
  }
};
```

#### B. Agregar a `functions/src/index.ts`

```typescript
import { onSchedule } from 'firebase-functions/v2/scheduler';
import { pollRecentSightings } from './triggers/on-sighting-polling';

export const sightingNotifications = onSchedule(
  'every 5 minutes',
  async () => await pollRecentSightings(),
);
```

### Paso 4: Implementar Cuarentena Automática (OPCIONAL)

Similar al anterior, pero para auto-review de pets con muchos reportes:

```typescript
// functions/src/triggers/on-report-quarantine.ts
import { executeQuery, executeMutation } from '../dataconnect-generated';
import { getPetsWithHighReportCountRef } from '../dataconnect-generated';
import { updatePetRef } from '../dataconnect-generated';

export const checkReportQuarantine = async () => {
  const { data } = await executeQuery(getPetsWithHighReportCountRef({ threshold: 3 }));

  for (const pet of data.pets) {
    // Marcar para revisión
    await executeMutation(
      updatePetRef({
        petId: pet.id,
        isUnderReview: true,
      }),
    );

    // TODO: Enviar notificación al dueño
  }
};
```

### Paso 5: Actualizar Image Cleanup

Cuando estés listo, descomentar y actualizar `on-daily-orphan-image-cleanup.ts`:

```typescript
import { getStorage } from 'firebase-admin/storage';
import { executeQuery } from '../dataconnect-generated';
import { getAllActivePetsRef } from '../dataconnect-generated';

const onDailyOrphanImageCleanup = async () => {
  const bucket = getStorage().bucket();

  // Obtener todas las URLs de imágenes activas desde Data Connect
  const { data } = await executeQuery(getAllActivePetsRef());
  const referenced = new Set<string>();

  for (const pet of data.pets) {
    for (const url of pet.imagesUrl) {
      const idx = url.indexOf('/o/');
      if (idx === -1) continue;
      const start = idx + 3;
      const end = url.indexOf('?', start);
      const encodedPath = end === -1 ? url.substring(start) : url.substring(start, end);
      try {
        referenced.add(decodeURIComponent(encodedPath));
      } catch (e) {
        console.warn('[cron] decode path failed', e);
      }
    }
  }

  // Eliminar archivos no referenciados
  const [files] = await bucket.getFiles({ prefix: 'users/' });
  let deletedCount = 0;

  await Promise.allSettled(
    files.map(async (file) => {
      if (!referenced.has(file.name)) {
        await file.delete();
        deletedCount++;
        console.log('[cron] Deleted orphan:', file.name);
      }
    }),
  );

  console.log(`[cron] Cleanup complete. Deleted ${deletedCount} orphan images.`);
};
```

### Paso 6: Desplegar Functions

```bash
# Compilar
cd functions
npm run build

# Desplegar
firebase deploy --only functions
```

## 🎯 Resumen de Prioridades

### ✅ Hacer AHORA

1. Regenerar SDK de Data Connect
2. Desplegar queries nuevas
3. Eliminar archivos de triggers obsoletos

### ⚠️ Hacer PRONTO

1. Actualizar image cleanup para usar Data Connect
2. Probar que el cleanup funciona correctamente

### 📅 Hacer DESPUÉS (opcional)

1. Implementar notificaciones con polling
2. Implementar cuarentena automática
3. Considerar migrar a triggers reales cuando Data Connect los soporte

## 💡 Notas Importantes

- **Polling delay**: Las notificaciones tendrán un delay de hasta 5 minutos (aceptable para la mayoría de casos)
- **Costos**: Las funciones de polling corren frecuentemente, monitorea los costos
- **Alternativas futuras**: Cuando Firebase Data Connect soporte triggers nativos, migra a esos
- **Geohash eliminado**: Ya no es necesario, SQL en Data Connect tiene queries espaciales nativas

## 🔍 Verificación

Después de desplegar, verifica:

```bash
# Ver logs de functions
firebase functions:log

# Ver estado de Data Connect
firebase dataconnect:services:list

# Probar query manualmente
firebase dataconnect:execute
```

---

📚 Ver `functions/MIGRATION.md` para más detalles técnicos.
