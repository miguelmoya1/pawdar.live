# 🛡️ Sistema Anti-Spam de Notificaciones - Resumen Rápido

## ¿Qué Problema Resuelve?

Sin protección, un atacante podría:

```typescript
// Llamar Cloud Function 1000 veces
for (let i = 0; i < 1000; i++) {
  await checkPetQuarantine(petId, reportId);
}
// Resultado: Dueño recibe 1000 notificaciones push 📱💥
```

## Solución Implementada

### 1️⃣ Campos de Timestamp en Pet

```graphql
type Pet {
  lastUnderReviewNotificationAt: Timestamp # Última notif de cuarentena
  lastArchivedNotificationAt: Timestamp # Última notif de archivado
  lastRestoredNotificationAt: Timestamp # Última notif de restauración
}
```

### 2️⃣ Lógica de Cooldown (1 hora)

```typescript
// Antes de enviar notificación
const lastNotificationTime = pet.lastUnderReviewNotificationAt
  ? new Date(pet.lastUnderReviewNotificationAt).getTime()
  : 0;
const timeSinceLastNotification = Date.now() - lastNotificationTime;

if (timeSinceLastNotification < NOTIFICATION_COOLDOWN_MS) {
  return; // ⛔ Skip - Cooldown activo
}

// ✅ Enviar notificación
await sendMulticast({ ... });
await createNotification({ ... });

// 🔒 Marcar como enviada
await markUnderReviewNotificationSent({ petId });
```

### 3️⃣ Resultado

```
1000 llamadas SIN cooldown:  1000 notificaciones ❌
1000 llamadas CON cooldown:  1 notificación/hora ✅
```

## Archivos Modificados

| Archivo                                          | Cambio                                    |
| ------------------------------------------------ | ----------------------------------------- |
| `dataconnect/schema/schema.gql`                  | ➕ 3 campos timestamp                     |
| `dataconnect/connector/mutations.gql`            | ➕ 3 mutations de marcado                 |
| `dataconnect/connector/queries.gql`              | ✏️ `GetPetReportCount` incluye timestamps |
| `functions/src/triggers/check-pet-quarantine.ts` | 🛡️ Lógica anti-spam                       |
| `functions/src/triggers/resolve-report.ts`       | 🛡️ Lógica anti-spam (3 funciones)         |

## Configuración

### Cooldown Actual

```typescript
const NOTIFICATION_COOLDOWN_MS = 60 * 60 * 1000; // 1 hora
```

### Para Cambiar

1. Editar constante en:
   - `functions/src/triggers/check-pet-quarantine.ts`
   - `functions/src/triggers/resolve-report.ts`
2. Rebuild: `cd functions && npm run build`
3. Deploy: `firebase deploy --only functions`

## Testing

```bash
# 1. Llamar función 100 veces seguidas
for i in {1..100}; do
  curl -X POST https://us-central1-pawdar-6379f.cloudfunctions.net/onReportCreated \
    -H "Authorization: Bearer $TOKEN" \
    -d '{"petId":"xxx","reportId":"yyy"}'
done

# 2. Verificar logs
firebase functions:log --only onReportCreated

# Esperado: 99 mensajes "Skipping notification due to cooldown"
```

## Monitoreo

### Logs Clave

```
✅ "Quarantine notification sent via FCM"        # Notificación enviada
⛔ "Skipping notification due to cooldown"       # Spam bloqueado
```

### Queries de Análisis

```graphql
# Ver timestamps de una mascota
query CheckNotificationTimestamps($petId: UUID!) {
  pet(key: { id: $petId }) {
    id
    name
    lastUnderReviewNotificationAt
    lastArchivedNotificationAt
    lastRestoredNotificationAt
  }
}
```

## Estado de Implementación

- ✅ Schema con timestamps
- ✅ Mutations de marcado
- ✅ Query actualizada
- ✅ Lógica en `checkPetQuarantine`
- ✅ Lógica en `resolveReportRemove`
- ✅ Lógica en `restorePetFully`
- ✅ SDK regenerado
- ✅ Functions compilan
- ⏳ Pendiente deploy y testing en producción

---

**Próximo paso**: `firebase deploy --only dataconnect,functions`
