# Migration Guide: Firestore to Data Connect Functions

## Overview

We've migrated from Firestore to Firebase Data Connect. This requires updating Cloud Functions.

## What was REMOVED ❌

### 1. Geohash Functions

- **File**: `triggers/on-pet-location-updated.ts`
- **Reason**: Data Connect uses SQL with built-in spatial queries (latitude/longitude)
- **Before**: Calculated geohash on location updates
- **After**: Direct lat/lng queries in Data Connect

### 2. Firestore Document Triggers

- **Files**: All `onDocumentCreated`, `onDocumentUpdated`, `onDocumentDeleted`
- **Reason**: No longer using Firestore as primary database
- **Affected**:
  - `onPetUpdated` - tracked location changes
  - `onPetDeleted` - cleaned up images
  - `onReportCreatedGlobal` - auto-quarantine logic
  - `onReportResolvedGlobal` - resolution notifications
  - `onSightingCreatedForPet` - owner notifications

## What REMAINS ✅

### 1. Storage Cleanup (`dailyOrphanImageCleanup`)

- **Still needed**: Data Connect doesn't manage Cloud Storage
- **Update needed**: Query Data Connect instead of Firestore for active image URLs
- **See**: Implementation below

### 2. Image Deletion on Pet Update

- **Still needed**: Delete old images when pet images change
- **Update needed**: Implement as polling function or webhook
- **See**: Implementation options below

## Implementation Options for Reactive Logic

### Option 1: Scheduled Polling (Recommended for now)

```typescript
// Every 5 minutes, check for new sightings
export const processSightingNotifications = onSchedule('every 5 minutes', async () => {
  const { data } = await executeQuery(
    getRecentSightingsRef({
      since: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    }),
  );

  for (const sighting of data.sightings) {
    if (!sighting.notificationSent) {
      await sendNotificationToOwner(sighting);
      await markNotificationSent(sighting.id);
    }
  }
});
```

**Pros**: Simple, works today
**Cons**: Up to 5 minute delay

### Option 2: Webhooks (Future)

Wait for Firebase to add webhook support for Data Connect mutations.

### Option 3: Eventarc (Advanced)

Use Eventarc to route Data Connect events to Cloud Functions.

## Updated Functions Implementation

### Storage Cleanup with Data Connect

```typescript
import { executeQuery } from '@dataconnect/generated';
import { getAllPetsRef } from '@dataconnect/generated';

export const onDailyOrphanImageCleanup = async () => {
  // Get all active pet image URLs from Data Connect
  const { data } = await executeQuery(getAllPetsRef());

  const activeUrls = new Set<string>();
  for (const pet of data.pets) {
    for (const url of pet.imagesUrl) {
      activeUrls.add(url);
    }
  }

  // Scan Storage and delete orphaned files
  const bucket = admin.storage().bucket();
  const [files] = await bucket.getFiles({ prefix: 'users/' });

  for (const file of files) {
    if (!file.name.includes('/images/')) continue;

    const publicUrl = `https://storage.googleapis.com/${bucket.name}/${file.name}`;
    if (!activeUrls.has(publicUrl)) {
      await file.delete();
      console.log(`Deleted orphan: ${file.name}`);
    }
  }
};
```

### Sighting Notifications with Polling

```typescript
export const processSightingNotifications = onSchedule('every 5 minutes', async () => {
  // Query for sightings in last 5 minutes
  const { data } = await executeQuery(
    getRecentSightingsRef({
      since: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    }),
  );

  for (const sighting of data.sightings) {
    const pet = sighting.pet;
    const owner = pet.owner;

    // Send push notification
    await sendPushNotification(owner.id, {
      title: `New sighting for ${pet.name}`,
      body: sighting.message,
      data: { petId: pet.id, sightingId: sighting.id },
    });
  }
});
```

### Report Auto-Quarantine with Polling

```typescript
export const processReportQuarantine = onSchedule('every 10 minutes', async () => {
  // Query for pets with high report count
  const { data } = await executeQuery(
    getPetsWithHighReportCountRef({
      threshold: 3,
    }),
  );

  for (const pet of data.pets) {
    if (!pet.isUnderReview) {
      // Mark pet for review
      await executeMutation(
        markPetForReviewRef({
          petId: pet.id,
        }),
      );

      // Notify owner
      await sendPushNotification(pet.owner.id, {
        title: 'Pet under review',
        body: `${pet.name} has been flagged for review due to multiple reports.`,
      });
    }
  }
});
```

## Required Data Connect Queries

Add these to `dataconnect/connector/queries.gql`:

```graphql
# Get recent sightings for notifications
query GetRecentSightings($since: Timestamp!) @auth(level: NO_ACCESS) {
  sightings(where: { _and: [{ createdAt: { ge: $since } }, { deletedAt: { eq: null } }] }) {
    id
    message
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

# Get pets with high report count
query GetPetsWithHighReportCount($threshold: Int!) @auth(level: NO_ACCESS) {
  pets(
    where: {
      _and: [
        { reportCount: { ge: $threshold } }
        { isUnderReview: { eq: false } }
        { deletedAt: { eq: null } }
      ]
    }
  ) {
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

# Get all active pets for storage cleanup
query GetAllActivePets @auth(level: NO_ACCESS) {
  pets(where: { deletedAt: { eq: null } }) {
    id
    imagesUrl
  }
}
```

## Migration Checklist

- [x] Remove geohash logic
- [x] Remove Firestore triggers
- [ ] Update storage cleanup to use Data Connect
- [ ] Add Data Connect queries for polling
- [ ] Implement sighting notification polling
- [ ] Implement report quarantine polling
- [ ] Test notifications end-to-end
- [ ] Monitor function execution logs
- [ ] Update function memory/timeout if needed

## Notes

- Polling introduces delay (5-10 minutes acceptable for notifications)
- Consider upgrading to real-time triggers when Data Connect supports them
- Monitor costs - polling functions run frequently
- Add proper error handling and retries
- Use transaction IDs to prevent duplicate processing
