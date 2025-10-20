# 🧹 Limpieza Automática de Notificaciones Antiguas

## 📋 Descripción

Cloud Function programada que se ejecuta **diariamente a las 2:00 AM (Europe/Madrid)** para eliminar notificaciones con más de **7 días de antigüedad**.

Esta limpieza ayuda a mantener el uso de Realtime Database dentro de los límites del plan gratuito de Firebase.

---

## 🎯 Objetivo

- **Optimizar costos**: Mantener Realtime Database lo más pequeño posible
- **Rendimiento**: Menos datos = lecturas más rápidas
- **Experiencia de usuario**: Solo mostrar notificaciones recientes relevantes

---

## ⚙️ Funcionamiento

### 1️⃣ **Query de Notificaciones Antiguas**

```graphql
query GetOldNotifications($olderThan: Timestamp!) @auth(level: NO_ACCESS) {
  notifications(where: { createdAt: { lt: $olderThan } }) {
    id
    recipientId
  }
}
```

- Busca todas las notificaciones con `createdAt < (hoy - 7 días)`
- Solo devuelve `id` y `recipientId` (mínimo necesario)

### 2️⃣ **Eliminación en Realtime Database**

```typescript
// Agrupa por usuario para optimizar escrituras
const updates: Record<string, null> = {};
for (const notifId of notificationIds) {
  updates[`notifications/${recipientId}/${notifId}`] = null;
}
await db.ref().update(updates);
```

**Optimización**: Una sola llamada a `update()` por usuario, no una por notificación.

### 3️⃣ **Eliminación en DataConnect**

```graphql
mutation DeleteOldNotifications($olderThan: Timestamp!) @auth(level: NO_ACCESS) {
  notification_deleteMany(where: { createdAt: { lt: $olderThan } })
}
```

- Borra en batch todas las notificaciones antiguas
- SQL optimizado por Cloud SQL

---

## 📅 Configuración del Cron

```typescript
export const dailyNotificationsCleanup = onSchedule(
  {
    schedule: '0 2 * * *', // Cron: Todos los días a las 2:00 AM
    timeZone: 'Europe/Madrid', // Zona horaria española
  },
  async () => await onDailyNotificationsCleanup(),
);
```

### ¿Por qué 2:00 AM?

- ✅ Hora de menor tráfico de usuarios
- ✅ Evita interferir con uso diurno
- ✅ Diferente a otros crons (3:00 AM para imágenes)

---

## 🔒 Seguridad

Ambas queries/mutations usan `@auth(level: NO_ACCESS)`:

```graphql
@auth(level: NO_ACCESS)
```

**Significado**:

- ❌ **NO accesibles** desde el frontend (cliente)
- ✅ **Solo accesibles** desde Cloud Functions (backend)
- 🔐 Requiere Firebase Admin SDK

---

## 📊 Logs y Monitoreo

### Logs de Éxito

```
[cron] Starting daily notifications cleanup
[cron] Cleaning notifications older than: 2025-10-13T02:00:00.000Z
[cron] Found 42 notifications to delete
[cron] Deleting from Realtime DB for 8 users
[cron] Deleted 12 notifications for user abc123
[cron] Deleted 5 notifications for user xyz789
[cron] Deleting from DataConnect
[cron] Daily notifications cleanup completed successfully
[cron] Total deleted: 42 notifications
```

### Logs de Error

```
[cron] Error during notifications cleanup: Error: ...
```

### Monitoreo en Firebase Console

1. **Functions > dailyNotificationsCleanup**
   - Ver historial de ejecuciones
   - Duración promedio
   - Errores

2. **Realtime Database > Usage**
   - Comprobar que el tamaño disminuye

3. **Cloud SQL (DataConnect) > Monitoring**
   - Verificar query performance

---

## 💰 Estimación de Costos

### Realtime Database (Free Tier)

- **Límite**: 1 GB de almacenamiento
- **Almacenamiento por notificación**: ~500 bytes
- **Sin limpiar**: ~2M notificaciones ocuparían 1 GB
- **Con limpieza**: Máximo 7 días de notificaciones

### Cloud Functions (Free Tier)

- **Invocaciones**: 2M/mes gratis → 1 diaria = 30/mes ✅
- **Duración**: <30s por ejecución
- **Costo estimado**: **$0/mes** (dentro del free tier)

### Cloud SQL (DataConnect)

- `deleteMany` es una operación batch eficiente
- Costo marginal insignificante

---

## 🧪 Testing

### Test Manual en Emulador

```bash
# 1. Iniciar emuladores
npm run emulators

# 2. En otra terminal, crear notificaciones de prueba antiguas
curl -X POST http://localhost:5001/pawdar-6379f/europe-west1/createOldNotification \
  -H "Content-Type: application/json" \
  -d '{"userId": "test123", "daysOld": 8}'

# 3. Ejecutar función manualmente
firebase functions:shell
> dailyNotificationsCleanup()

# 4. Verificar logs
```

### Test de Integración

```typescript
// functions/test/cleanup.spec.ts
describe('Daily Notifications Cleanup', () => {
  it('should delete notifications older than 7 days', async () => {
    // Create test notifications
    const oldDate = new Date();
    oldDate.setDate(oldDate.getDate() - 10);

    await createTestNotification({ createdAt: oldDate });

    // Run cleanup
    await onDailyNotificationsCleanup();

    // Verify deletion
    const result = await getOldNotifications({ olderThan: sevenDaysAgo });
    expect(result.data.notifications).toHaveLength(0);
  });
});
```

---

## 🚀 Deployment

### Primera vez

```bash
# Deploy solo esta función
firebase deploy --only functions:dailyNotificationsCleanup
```

### Junto con otras funciones

```bash
firebase deploy --only functions
```

### Verificar deployment

```bash
firebase functions:list | grep dailyNotificationsCleanup
```

---

## 📝 Mantenimiento

### Cambiar frecuencia

```typescript
// Cada 12 horas
schedule: '0 */12 * * *';

// Solo lunes
schedule: '0 2 * * 1';

// Primer día de cada mes
schedule: '0 2 1 * *';
```

### Cambiar retención (días)

```typescript
// Cambiar de 7 a 30 días
const thirtyDaysAgo = new Date();
thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
```

---

## ⚠️ Consideraciones

### ❌ **NO borrar inmediatamente**

- Las notificaciones pueden ser útiles por varios días
- 7 días es un balance entre utilidad y costo

### ✅ **Soft Delete vs Hard Delete**

- Actualmente: **Hard delete** (borrado permanente)
- Alternativa: Marcar con `deletedAt` para auditoría

### 🔄 **Reintentos Automáticos**

- Cloud Scheduler reintenta automáticamente en caso de error
- Máximo 3 reintentos con backoff exponencial

---

## 🐛 Troubleshooting

### Función no se ejecuta

1. **Verificar que esté desplegada**

   ```bash
   firebase functions:list
   ```

2. **Verificar Cloud Scheduler**

   ```bash
   gcloud scheduler jobs list
   ```

3. **Revisar permisos**
   - Cloud Functions necesita acceso a Realtime DB
   - Cloud Functions necesita acceso a Cloud SQL

### Notificaciones no se borran

1. **Verificar logs de la función**

   ```bash
   firebase functions:log --only dailyNotificationsCleanup
   ```

2. **Verificar query GraphQL**
   - ¿Devuelve notificaciones antiguas?
   - ¿Timestamp está en formato correcto?

3. **Verificar permisos de Realtime DB**
   - Rules deben permitir escritura desde Admin SDK

---

## 📚 Referencias

- [Cloud Scheduler Cron Syntax](https://cloud.google.com/scheduler/docs/configuring/cron-job-schedules)
- [Firebase Functions Scheduled](https://firebase.google.com/docs/functions/schedule-functions)
- [Realtime Database Delete Data](https://firebase.google.com/docs/database/admin/save-data#section-delete)
- [DataConnect deleteMany](https://firebase.google.com/docs/data-connect/gql-reference)

---

**✅ Función implementada y lista para deployment!** 🎉
