# Cloud Functions - Notification System

## Overview

The notification system uses HTTP callable Cloud Functions triggered by the frontend after successful Data Connect mutations. This approach is necessary because Data Connect doesn't yet have native triggers like Firestore.

## Architecture

```
Frontend → Data Connect Mutation → Success → HTTP Callable Function → Notification
```

### Flow:

1. User creates a sighting/report in the UI
2. Frontend executes Data Connect mutation
3. On success, frontend immediately calls the corresponding Cloud Function
4. Cloud Function:
   - Queries Data Connect for required data
   - Sends FCM push notification (if tokens available)
   - Creates in-app notification in Data Connect
   - Auto-quarantines pets if needed (for reports)

## Available Functions

### onSightingCreated

**Purpose**: Notifies pet owner when someone reports a sighting of their pet.

**Parameters**:

```typescript
{
  sightingId: string; // UUID of the created sighting
}
```

**Frontend Usage**:

```typescript
import { getFunctions, httpsCallable } from '@angular/fire/functions';

const functions = inject(Functions);
const onSightingCreated = httpsCallable(functions, 'onSightingCreated');

// After successful createSighting mutation
const sighting = await createSighting.mutate({ petId, message, latitude, longitude });
if (sighting) {
  // Fire and forget - don't block UI on notification
  onSightingCreated({ sightingId: sighting.data.sighting_insert.id }).catch((err) =>
    console.error('Notification failed:', err),
  );
}
```

**Behavior**:

- Queries `GetSightingForNotification` to get pet owner details
- Sends FCM push notification to owner's devices (if FCM tokens exist)
- Creates in-app notification in Data Connect `Notification` table
- Notification type: `sighting_created`
- Notification message: `{reporter.username} ha reportado un avistamiento de {pet.name}`

---

### onReportCreated

**Purpose**: Checks if a pet should be auto-quarantined based on report count and notifies owner if threshold is exceeded.

**Parameters**:

```typescript
{
  petId: string,    // UUID of the reported pet
  reportId: string  // UUID of the created report
}
```

**Frontend Usage**:

```typescript
import { getFunctions, httpsCallable } from '@angular/fire/functions';

const functions = inject(Functions);
const onReportCreated = httpsCallable(functions, 'onReportCreated');

// After successful createReport mutation
const report = await createReport.mutate({ petId, reason, message });
if (report) {
  // Fire and forget - don't block UI on quarantine check
  onReportCreated({
    petId,
    reportId: report.data.report_insert.id,
  }).catch((err) => console.error('Quarantine check failed:', err));
}
```

**Behavior**:

- Queries `GetPetReportCount` to check current report count
- If `reportCount >= 3` and `!isUnderReview`:
  - Updates pet with `updatePetReviewStatus({ petId, isUnderReview: true })`
  - Sends FCM push notification to owner
  - Creates in-app notification
  - Notification type: `pet_under_review`
  - Notification message: `{pet.name} ha sido marcada para revisión debido a múltiples reportes. Un moderador revisará el caso pronto.`

**Threshold**: Currently hardcoded to 3 reports (`REPORT_THRESHOLD = 3`)

---

## Data Connect Queries Used

### GetSightingForNotification

```graphql
query GetSightingForNotification($sightingId: UUID!) @auth(level: NO_ACCESS) {
  sighting(key: { id: $sightingId }) {
    id
    message
    latitude
    longitude
    createdAt
    pet {
      id
      name
      owner {
        id
        username
        fcmTokens
      }
    }
    reporter {
      id
      username
    }
  }
}
```

### GetPetReportCount

```graphql
query GetPetReportCount($petId: UUID!) @auth(level: NO_ACCESS) {
  pet(key: { id: $petId }) {
    id
    name
    reportCount
    isUnderReview
    owner {
      id
      username
      fcmTokens
    }
  }
}
```

## Data Connect Mutations Used

### CreateNotification

```graphql
mutation CreateNotification($recipientId: String!, $type: String!, $message: String!, $petId: UUID)
@auth(level: NO_ACCESS) {
  notification_insert(
    data: {
      recipientId: $recipientId
      type: $type
      message: $message
      petId: $petId
      isRead: false
    }
  )
}
```

### UpdatePetReviewStatus

```graphql
mutation UpdatePetReviewStatus($petId: UUID!, $isUnderReview: Boolean!) @auth(level: NO_ACCESS) {
  pet_update(key: { id: $petId }, data: { isUnderReview: $isUnderReview })
}
```

Note: `@auth(level: NO_ACCESS)` ensures these can only be called from backend (Cloud Functions with Admin SDK), not from frontend.

---

## Error Handling

### Function Errors

Both functions throw `HttpsError` with standard codes:

- `unauthenticated`: User must be authenticated
- `invalid-argument`: Missing required parameters
- `internal`: Internal processing error

### Frontend Handling

```typescript
try {
  await onSightingCreated({ sightingId });
} catch (error: any) {
  if (error.code === 'unauthenticated') {
    // Redirect to login
  } else {
    // Show generic error - notification failed but sighting was created
    console.error('Failed to send notification:', error.message);
  }
}
```

**Important**: Use fire-and-forget pattern (`.catch()`) to avoid blocking UI. The mutation succeeded even if the notification fails.

---

## FCM Configuration

### Token Management

- Tokens stored in `User.fcmTokens` (array of strings)
- Updated when user logs in or app launches
- Frontend should update tokens via `UpdateUserFcmTokens` mutation

### Notification Payload

```typescript
{
  notification: {
    title: string,  // Short title
    body: string,   // Message text
  },
  data: {
    type: 'sighting_created' | 'pet_under_review',
    petId: string,
    sightingId?: string,  // Only for sighting notifications
    click_action: 'FLUTTER_NOTIFICATION_CLICK',  // For mobile apps
  }
}
```

### No Tokens Behavior

If owner has no FCM tokens (empty array or null):

- Still creates in-app notification in Data Connect
- Logs info message: `Owner has no FCM tokens`
- Does not throw error

---

## Testing

### Local Testing with Emulators

1. Start emulators: `npm run emulators`
2. Emulator UI: http://localhost:4000
3. Functions run on: http://localhost:5001
4. Call functions from frontend pointing to emulator

### Manual Testing

```bash
# Using Firebase CLI
firebase functions:shell

# In shell
onSightingCreated({ sightingId: '123e4567-e89b-12d3-a456-426614174000' })
onReportCreated({ petId: '123e4567-e89b-12d3-a456-426614174000', reportId: '...' })
```

---

## Deployment

```bash
# Deploy only functions
firebase deploy --only functions

# Deploy specific function
firebase deploy --only functions:onSightingCreated
firebase deploy --only functions:onReportCreated
```

---

## Monitoring

### Firebase Console

- Functions → Dashboard → View metrics
- Logs → Filter by function name
- Monitor: invocations, errors, execution time

### Log Patterns

```typescript
// Success
logger.info('Sighting notification sent via FCM', {
  sightingId,
  ownerId,
  tokensCount,
});

// Warning
logger.warn('Owner has no FCM tokens', { ownerId });

// Error
logger.error('Error sending sighting notification', { sightingId, error });
```

---

## Future Improvements

### Scheduled Polling (Not Implemented Yet)

Instead of relying on frontend to call functions, we could implement scheduled polling:

```typescript
// Every minute, check for new sightings
export const pollNewSightings = onSchedule('* * * * *', async () => {
  const since = admin.firestore.Timestamp.fromMillis(Date.now() - 60000); // Last minute
  const { data } = await getRecentSightings({ since });

  for (const sighting of data.sightings) {
    await notifySightingCreated(sighting.id);
  }
});
```

**Pros**: More reliable, no frontend dependency
**Cons**: Delayed notifications (up to 1 minute), higher costs

### Eventarc Integration (Not Available Yet)

When Data Connect supports Eventarc, we can have true reactive triggers:

```typescript
export const onSightingCreatedEvent = onEvent('dataconnect.sighting.created', async (event) => {
  await notifySightingCreated(event.data.sightingId);
});
```

---

## Security

- Functions use `onCall` with `cors: true` for cross-origin requests
- User authentication required: `if (!request.auth)` check
- Backend-only queries use `@auth(level: NO_ACCESS)`
- Cloud Functions run with Admin SDK (full database access)
- No direct frontend access to NO_ACCESS queries

---

## Cost Considerations

### Per Invocation

- onSightingCreated: ~1-2 Data Connect queries + 1 mutation + FCM call
- onReportCreated: ~1 Data Connect query + 1-2 mutations (if quarantine) + FCM call

### Optimization

- Functions are fast (~100-300ms execution time)
- Use `setGlobalOptions({ region: 'europe-west1', maxInstances: 10 })`
- Consider batching if volume increases (e.g., batch notifications)

---

## Related Files

### Backend

- `functions/src/notifications.ts` - HTTP callable function definitions
- `functions/src/triggers/notify-sighting-created.ts` - Sighting notification logic
- `functions/src/triggers/check-pet-quarantine.ts` - Quarantine check logic
- `functions/src/data/push.repository.ts` - FCM sending utility
- `dataconnect/connector/queries.gql` - Backend-only queries
- `dataconnect/connector/mutations.gql` - Backend-only mutations

### Frontend (To Be Implemented)

- `src/app/features/sightings/services/sighting.service.ts` - Call onSightingCreated
- `src/app/features/reports/services/report.service.ts` - Call onReportCreated
- `src/app/features/notifications/services/notifications.service.ts` - Display notifications

---

## Support

For issues or questions:

1. Check Cloud Functions logs in Firebase Console
2. Enable debug logging: `logger.setLogLevel('debug')`
3. Test with emulators locally
4. Review Data Connect schema alignment
