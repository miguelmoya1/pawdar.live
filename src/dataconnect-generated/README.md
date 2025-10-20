# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `connector`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `Angular README`, you can find it at [`dataconnect-generated/angular/README.md`](./angular/README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*GetCurrentUser*](#getcurrentuser)
  - [*GetMyPets*](#getmypets)
  - [*GetPetById*](#getpetbyid)
  - [*GetPetByIdForOwner*](#getpetbyidforowner)
  - [*GetAllPetsNearby*](#getallpetsnearby)
  - [*GetMissingPetsNearby*](#getmissingpetsnearby)
  - [*GetSightingsByPet*](#getsightingsbypet)
  - [*GetMyNotifications*](#getmynotifications)
  - [*GetUnreadNotificationsCount*](#getunreadnotificationscount)
  - [*GetOldNotifications*](#getoldnotifications)
  - [*GetPendingReports*](#getpendingreports)
  - [*GetPetsUnderReview*](#getpetsunderreview)
  - [*GetArchivedPets*](#getarchivedpets)
  - [*GetAllActivePets*](#getallactivepets)
  - [*GetRecentSightings*](#getrecentsightings)
  - [*GetPetsWithHighReportCount*](#getpetswithhighreportcount)
  - [*GetSightingForNotification*](#getsightingfornotification)
  - [*GetPetReportCount*](#getpetreportcount)
  - [*GetPetForBackend*](#getpetforbackend)
  - [*GetUserForBackend*](#getuserforbackend)
- [**Mutations**](#mutations)
  - [*UpsertUser*](#upsertuser)
  - [*UpdateUserFcmTokens*](#updateuserfcmtokens)
  - [*CreatePet*](#createpet)
  - [*UpdatePet*](#updatepet)
  - [*UpdatePetLocation*](#updatepetlocation)
  - [*MarkPetAsMissing*](#markpetasmissing)
  - [*MarkPetAsFound*](#markpetasfound)
  - [*MarkPetAsSafe*](#markpetassafe)
  - [*DeletePet*](#deletepet)
  - [*CreateSighting*](#createsighting)
  - [*CreateReport*](#createreport)
  - [*MarkNotificationAsRead*](#marknotificationasread)
  - [*MarkAllNotificationsAsRead*](#markallnotificationsasread)
  - [*CreateNotification*](#createnotification)
  - [*UpdatePetReviewStatus*](#updatepetreviewstatus)
  - [*UpdatePetReportCount*](#updatepetreportcount)
  - [*ArchivePetByModerator*](#archivepetbymoderator)
  - [*MarkUnderReviewNotificationSent*](#markunderreviewnotificationsent)
  - [*MarkArchivedNotificationSent*](#markarchivednotificationsent)
  - [*MarkRestoredNotificationSent*](#markrestorednotificationsent)
  - [*DeleteOldNotifications*](#deleteoldnotifications)
  - [*SoftDeletePet*](#softdeletepet)
  - [*ResolveReportAsRemoved*](#resolvereportasremoved)
  - [*DismissReport*](#dismissreport)
  - [*RestorePet*](#restorepet)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `connector`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `connector` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## GetCurrentUser
You can execute the `GetCurrentUser` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getCurrentUser(): QueryPromise<GetCurrentUserData, undefined>;

interface GetCurrentUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetCurrentUserData, undefined>;
}
export const getCurrentUserRef: GetCurrentUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getCurrentUser(dc: DataConnect): QueryPromise<GetCurrentUserData, undefined>;

interface GetCurrentUserRef {
  ...
  (dc: DataConnect): QueryRef<GetCurrentUserData, undefined>;
}
export const getCurrentUserRef: GetCurrentUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getCurrentUserRef:
```typescript
const name = getCurrentUserRef.operationName;
console.log(name);
```

### Variables
The `GetCurrentUser` query has no variables.
### Return Type
Recall that executing the `GetCurrentUser` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetCurrentUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetCurrentUserData {
  user?: {
    id: string;
    email: string;
    username: string;
    role: UserRole;
    fcmTokens: string[];
    createdAt: TimestampString;
  } & User_Key;
}
```
### Using `GetCurrentUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getCurrentUser } from '@dataconnect/generated';


// Call the `getCurrentUser()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getCurrentUser();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getCurrentUser(dataConnect);

console.log(data.user);

// Or, you can use the `Promise` API.
getCurrentUser().then((response) => {
  const data = response.data;
  console.log(data.user);
});
```

### Using `GetCurrentUser`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getCurrentUserRef } from '@dataconnect/generated';


// Call the `getCurrentUserRef()` function to get a reference to the query.
const ref = getCurrentUserRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getCurrentUserRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.user);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.user);
});
```

## GetMyPets
You can execute the `GetMyPets` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getMyPets(vars: GetMyPetsVariables): QueryPromise<GetMyPetsData, GetMyPetsVariables>;

interface GetMyPetsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetMyPetsVariables): QueryRef<GetMyPetsData, GetMyPetsVariables>;
}
export const getMyPetsRef: GetMyPetsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getMyPets(dc: DataConnect, vars: GetMyPetsVariables): QueryPromise<GetMyPetsData, GetMyPetsVariables>;

interface GetMyPetsRef {
  ...
  (dc: DataConnect, vars: GetMyPetsVariables): QueryRef<GetMyPetsData, GetMyPetsVariables>;
}
export const getMyPetsRef: GetMyPetsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getMyPetsRef:
```typescript
const name = getMyPetsRef.operationName;
console.log(name);
```

### Variables
The `GetMyPets` query requires an argument of type `GetMyPetsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetMyPetsVariables {
  ownerId: string;
}
```
### Return Type
Recall that executing the `GetMyPets` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetMyPetsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetMyPetsData {
  pets: ({
    id: UUIDString;
    name: string;
    imagesUrl: string[];
    description: string;
    type: PetType;
    sex: PetSex;
    color?: string | null;
    size: PetSize;
    breed?: string | null;
    birthDate?: DateString | null;
    status: PetStatus;
    isUnderReview: boolean;
    latitude?: number | null;
    longitude?: number | null;
    createdAt: TimestampString;
    lastLocationUpdate?: TimestampString | null;
    missingSince?: TimestampString | null;
  } & Pet_Key)[];
}
```
### Using `GetMyPets`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getMyPets, GetMyPetsVariables } from '@dataconnect/generated';

// The `GetMyPets` query requires an argument of type `GetMyPetsVariables`:
const getMyPetsVars: GetMyPetsVariables = {
  ownerId: ..., 
};

// Call the `getMyPets()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getMyPets(getMyPetsVars);
// Variables can be defined inline as well.
const { data } = await getMyPets({ ownerId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getMyPets(dataConnect, getMyPetsVars);

console.log(data.pets);

// Or, you can use the `Promise` API.
getMyPets(getMyPetsVars).then((response) => {
  const data = response.data;
  console.log(data.pets);
});
```

### Using `GetMyPets`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getMyPetsRef, GetMyPetsVariables } from '@dataconnect/generated';

// The `GetMyPets` query requires an argument of type `GetMyPetsVariables`:
const getMyPetsVars: GetMyPetsVariables = {
  ownerId: ..., 
};

// Call the `getMyPetsRef()` function to get a reference to the query.
const ref = getMyPetsRef(getMyPetsVars);
// Variables can be defined inline as well.
const ref = getMyPetsRef({ ownerId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getMyPetsRef(dataConnect, getMyPetsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.pets);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.pets);
});
```

## GetPetById
You can execute the `GetPetById` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getPetById(vars: GetPetByIdVariables): QueryPromise<GetPetByIdData, GetPetByIdVariables>;

interface GetPetByIdRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetPetByIdVariables): QueryRef<GetPetByIdData, GetPetByIdVariables>;
}
export const getPetByIdRef: GetPetByIdRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getPetById(dc: DataConnect, vars: GetPetByIdVariables): QueryPromise<GetPetByIdData, GetPetByIdVariables>;

interface GetPetByIdRef {
  ...
  (dc: DataConnect, vars: GetPetByIdVariables): QueryRef<GetPetByIdData, GetPetByIdVariables>;
}
export const getPetByIdRef: GetPetByIdRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getPetByIdRef:
```typescript
const name = getPetByIdRef.operationName;
console.log(name);
```

### Variables
The `GetPetById` query requires an argument of type `GetPetByIdVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetPetByIdVariables {
  petId: UUIDString;
}
```
### Return Type
Recall that executing the `GetPetById` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetPetByIdData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetPetByIdData {
  pet?: {
    id: UUIDString;
    name: string;
    description: string;
    type: PetType;
    sex: PetSex;
    color?: string | null;
    size: PetSize;
    breed?: string | null;
    birthDate?: DateString | null;
    imagesUrl: string[];
    status: PetStatus;
    isUnderReview: boolean;
    latitude?: number | null;
    longitude?: number | null;
    createdAt: TimestampString;
    lastLocationUpdate?: TimestampString | null;
    missingSince?: TimestampString | null;
    deletedAt?: TimestampString | null;
    owner: {
      id: string;
      username: string;
    } & User_Key;
  } & Pet_Key;
}
```
### Using `GetPetById`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getPetById, GetPetByIdVariables } from '@dataconnect/generated';

// The `GetPetById` query requires an argument of type `GetPetByIdVariables`:
const getPetByIdVars: GetPetByIdVariables = {
  petId: ..., 
};

// Call the `getPetById()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getPetById(getPetByIdVars);
// Variables can be defined inline as well.
const { data } = await getPetById({ petId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getPetById(dataConnect, getPetByIdVars);

console.log(data.pet);

// Or, you can use the `Promise` API.
getPetById(getPetByIdVars).then((response) => {
  const data = response.data;
  console.log(data.pet);
});
```

### Using `GetPetById`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getPetByIdRef, GetPetByIdVariables } from '@dataconnect/generated';

// The `GetPetById` query requires an argument of type `GetPetByIdVariables`:
const getPetByIdVars: GetPetByIdVariables = {
  petId: ..., 
};

// Call the `getPetByIdRef()` function to get a reference to the query.
const ref = getPetByIdRef(getPetByIdVars);
// Variables can be defined inline as well.
const ref = getPetByIdRef({ petId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getPetByIdRef(dataConnect, getPetByIdVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.pet);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.pet);
});
```

## GetPetByIdForOwner
You can execute the `GetPetByIdForOwner` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getPetByIdForOwner(vars: GetPetByIdForOwnerVariables): QueryPromise<GetPetByIdForOwnerData, GetPetByIdForOwnerVariables>;

interface GetPetByIdForOwnerRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetPetByIdForOwnerVariables): QueryRef<GetPetByIdForOwnerData, GetPetByIdForOwnerVariables>;
}
export const getPetByIdForOwnerRef: GetPetByIdForOwnerRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getPetByIdForOwner(dc: DataConnect, vars: GetPetByIdForOwnerVariables): QueryPromise<GetPetByIdForOwnerData, GetPetByIdForOwnerVariables>;

interface GetPetByIdForOwnerRef {
  ...
  (dc: DataConnect, vars: GetPetByIdForOwnerVariables): QueryRef<GetPetByIdForOwnerData, GetPetByIdForOwnerVariables>;
}
export const getPetByIdForOwnerRef: GetPetByIdForOwnerRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getPetByIdForOwnerRef:
```typescript
const name = getPetByIdForOwnerRef.operationName;
console.log(name);
```

### Variables
The `GetPetByIdForOwner` query requires an argument of type `GetPetByIdForOwnerVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetPetByIdForOwnerVariables {
  petId: UUIDString;
  ownerId: string;
}
```
### Return Type
Recall that executing the `GetPetByIdForOwner` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetPetByIdForOwnerData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetPetByIdForOwnerData {
  pet?: {
    id: UUIDString;
    name: string;
    description: string;
    type: PetType;
    sex: PetSex;
    color?: string | null;
    size: PetSize;
    breed?: string | null;
    birthDate?: DateString | null;
    imagesUrl: string[];
    status: PetStatus;
    isUnderReview: boolean;
    latitude?: number | null;
    longitude?: number | null;
    createdAt: TimestampString;
    lastLocationUpdate?: TimestampString | null;
    missingSince?: TimestampString | null;
    deletedAt?: TimestampString | null;
    owner: {
      id: string;
      username: string;
    } & User_Key;
  } & Pet_Key;
}
```
### Using `GetPetByIdForOwner`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getPetByIdForOwner, GetPetByIdForOwnerVariables } from '@dataconnect/generated';

// The `GetPetByIdForOwner` query requires an argument of type `GetPetByIdForOwnerVariables`:
const getPetByIdForOwnerVars: GetPetByIdForOwnerVariables = {
  petId: ..., 
  ownerId: ..., 
};

// Call the `getPetByIdForOwner()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getPetByIdForOwner(getPetByIdForOwnerVars);
// Variables can be defined inline as well.
const { data } = await getPetByIdForOwner({ petId: ..., ownerId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getPetByIdForOwner(dataConnect, getPetByIdForOwnerVars);

console.log(data.pet);

// Or, you can use the `Promise` API.
getPetByIdForOwner(getPetByIdForOwnerVars).then((response) => {
  const data = response.data;
  console.log(data.pet);
});
```

### Using `GetPetByIdForOwner`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getPetByIdForOwnerRef, GetPetByIdForOwnerVariables } from '@dataconnect/generated';

// The `GetPetByIdForOwner` query requires an argument of type `GetPetByIdForOwnerVariables`:
const getPetByIdForOwnerVars: GetPetByIdForOwnerVariables = {
  petId: ..., 
  ownerId: ..., 
};

// Call the `getPetByIdForOwnerRef()` function to get a reference to the query.
const ref = getPetByIdForOwnerRef(getPetByIdForOwnerVars);
// Variables can be defined inline as well.
const ref = getPetByIdForOwnerRef({ petId: ..., ownerId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getPetByIdForOwnerRef(dataConnect, getPetByIdForOwnerVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.pet);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.pet);
});
```

## GetAllPetsNearby
You can execute the `GetAllPetsNearby` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getAllPetsNearby(vars: GetAllPetsNearbyVariables): QueryPromise<GetAllPetsNearbyData, GetAllPetsNearbyVariables>;

interface GetAllPetsNearbyRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetAllPetsNearbyVariables): QueryRef<GetAllPetsNearbyData, GetAllPetsNearbyVariables>;
}
export const getAllPetsNearbyRef: GetAllPetsNearbyRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getAllPetsNearby(dc: DataConnect, vars: GetAllPetsNearbyVariables): QueryPromise<GetAllPetsNearbyData, GetAllPetsNearbyVariables>;

interface GetAllPetsNearbyRef {
  ...
  (dc: DataConnect, vars: GetAllPetsNearbyVariables): QueryRef<GetAllPetsNearbyData, GetAllPetsNearbyVariables>;
}
export const getAllPetsNearbyRef: GetAllPetsNearbyRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getAllPetsNearbyRef:
```typescript
const name = getAllPetsNearbyRef.operationName;
console.log(name);
```

### Variables
The `GetAllPetsNearby` query requires an argument of type `GetAllPetsNearbyVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetAllPetsNearbyVariables {
  minLat: number;
  maxLat: number;
  minLng: number;
  maxLng: number;
}
```
### Return Type
Recall that executing the `GetAllPetsNearby` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetAllPetsNearbyData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetAllPetsNearbyData {
  pets: ({
    id: UUIDString;
    name: string;
    imagesUrl: string[];
    description: string;
    type: PetType;
    sex: PetSex;
    color?: string | null;
    size: PetSize;
    breed?: string | null;
    birthDate?: DateString | null;
    status: PetStatus;
    isUnderReview: boolean;
    latitude?: number | null;
    longitude?: number | null;
    createdAt: TimestampString;
    lastLocationUpdate?: TimestampString | null;
    missingSince?: TimestampString | null;
    owner: {
      id: string;
      username: string;
    } & User_Key;
  } & Pet_Key)[];
}
```
### Using `GetAllPetsNearby`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getAllPetsNearby, GetAllPetsNearbyVariables } from '@dataconnect/generated';

// The `GetAllPetsNearby` query requires an argument of type `GetAllPetsNearbyVariables`:
const getAllPetsNearbyVars: GetAllPetsNearbyVariables = {
  minLat: ..., 
  maxLat: ..., 
  minLng: ..., 
  maxLng: ..., 
};

// Call the `getAllPetsNearby()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getAllPetsNearby(getAllPetsNearbyVars);
// Variables can be defined inline as well.
const { data } = await getAllPetsNearby({ minLat: ..., maxLat: ..., minLng: ..., maxLng: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getAllPetsNearby(dataConnect, getAllPetsNearbyVars);

console.log(data.pets);

// Or, you can use the `Promise` API.
getAllPetsNearby(getAllPetsNearbyVars).then((response) => {
  const data = response.data;
  console.log(data.pets);
});
```

### Using `GetAllPetsNearby`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getAllPetsNearbyRef, GetAllPetsNearbyVariables } from '@dataconnect/generated';

// The `GetAllPetsNearby` query requires an argument of type `GetAllPetsNearbyVariables`:
const getAllPetsNearbyVars: GetAllPetsNearbyVariables = {
  minLat: ..., 
  maxLat: ..., 
  minLng: ..., 
  maxLng: ..., 
};

// Call the `getAllPetsNearbyRef()` function to get a reference to the query.
const ref = getAllPetsNearbyRef(getAllPetsNearbyVars);
// Variables can be defined inline as well.
const ref = getAllPetsNearbyRef({ minLat: ..., maxLat: ..., minLng: ..., maxLng: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getAllPetsNearbyRef(dataConnect, getAllPetsNearbyVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.pets);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.pets);
});
```

## GetMissingPetsNearby
You can execute the `GetMissingPetsNearby` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getMissingPetsNearby(vars: GetMissingPetsNearbyVariables): QueryPromise<GetMissingPetsNearbyData, GetMissingPetsNearbyVariables>;

interface GetMissingPetsNearbyRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetMissingPetsNearbyVariables): QueryRef<GetMissingPetsNearbyData, GetMissingPetsNearbyVariables>;
}
export const getMissingPetsNearbyRef: GetMissingPetsNearbyRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getMissingPetsNearby(dc: DataConnect, vars: GetMissingPetsNearbyVariables): QueryPromise<GetMissingPetsNearbyData, GetMissingPetsNearbyVariables>;

interface GetMissingPetsNearbyRef {
  ...
  (dc: DataConnect, vars: GetMissingPetsNearbyVariables): QueryRef<GetMissingPetsNearbyData, GetMissingPetsNearbyVariables>;
}
export const getMissingPetsNearbyRef: GetMissingPetsNearbyRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getMissingPetsNearbyRef:
```typescript
const name = getMissingPetsNearbyRef.operationName;
console.log(name);
```

### Variables
The `GetMissingPetsNearby` query requires an argument of type `GetMissingPetsNearbyVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetMissingPetsNearbyVariables {
  minLat: number;
  maxLat: number;
  minLng: number;
  maxLng: number;
}
```
### Return Type
Recall that executing the `GetMissingPetsNearby` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetMissingPetsNearbyData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetMissingPetsNearbyData {
  pets: ({
    id: UUIDString;
    name: string;
    imagesUrl: string[];
    description: string;
    type: PetType;
    sex: PetSex;
    color?: string | null;
    size: PetSize;
    breed?: string | null;
    birthDate?: DateString | null;
    status: PetStatus;
    latitude?: number | null;
    longitude?: number | null;
    missingSince?: TimestampString | null;
    owner: {
      id: string;
      username: string;
    } & User_Key;
  } & Pet_Key)[];
}
```
### Using `GetMissingPetsNearby`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getMissingPetsNearby, GetMissingPetsNearbyVariables } from '@dataconnect/generated';

// The `GetMissingPetsNearby` query requires an argument of type `GetMissingPetsNearbyVariables`:
const getMissingPetsNearbyVars: GetMissingPetsNearbyVariables = {
  minLat: ..., 
  maxLat: ..., 
  minLng: ..., 
  maxLng: ..., 
};

// Call the `getMissingPetsNearby()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getMissingPetsNearby(getMissingPetsNearbyVars);
// Variables can be defined inline as well.
const { data } = await getMissingPetsNearby({ minLat: ..., maxLat: ..., minLng: ..., maxLng: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getMissingPetsNearby(dataConnect, getMissingPetsNearbyVars);

console.log(data.pets);

// Or, you can use the `Promise` API.
getMissingPetsNearby(getMissingPetsNearbyVars).then((response) => {
  const data = response.data;
  console.log(data.pets);
});
```

### Using `GetMissingPetsNearby`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getMissingPetsNearbyRef, GetMissingPetsNearbyVariables } from '@dataconnect/generated';

// The `GetMissingPetsNearby` query requires an argument of type `GetMissingPetsNearbyVariables`:
const getMissingPetsNearbyVars: GetMissingPetsNearbyVariables = {
  minLat: ..., 
  maxLat: ..., 
  minLng: ..., 
  maxLng: ..., 
};

// Call the `getMissingPetsNearbyRef()` function to get a reference to the query.
const ref = getMissingPetsNearbyRef(getMissingPetsNearbyVars);
// Variables can be defined inline as well.
const ref = getMissingPetsNearbyRef({ minLat: ..., maxLat: ..., minLng: ..., maxLng: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getMissingPetsNearbyRef(dataConnect, getMissingPetsNearbyVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.pets);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.pets);
});
```

## GetSightingsByPet
You can execute the `GetSightingsByPet` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getSightingsByPet(vars: GetSightingsByPetVariables): QueryPromise<GetSightingsByPetData, GetSightingsByPetVariables>;

interface GetSightingsByPetRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetSightingsByPetVariables): QueryRef<GetSightingsByPetData, GetSightingsByPetVariables>;
}
export const getSightingsByPetRef: GetSightingsByPetRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getSightingsByPet(dc: DataConnect, vars: GetSightingsByPetVariables): QueryPromise<GetSightingsByPetData, GetSightingsByPetVariables>;

interface GetSightingsByPetRef {
  ...
  (dc: DataConnect, vars: GetSightingsByPetVariables): QueryRef<GetSightingsByPetData, GetSightingsByPetVariables>;
}
export const getSightingsByPetRef: GetSightingsByPetRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getSightingsByPetRef:
```typescript
const name = getSightingsByPetRef.operationName;
console.log(name);
```

### Variables
The `GetSightingsByPet` query requires an argument of type `GetSightingsByPetVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetSightingsByPetVariables {
  petId: UUIDString;
  missingSince?: TimestampString | null;
}
```
### Return Type
Recall that executing the `GetSightingsByPet` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetSightingsByPetData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetSightingsByPetData {
  sightings: ({
    id: UUIDString;
    message: string;
    latitude: number;
    longitude: number;
    createdAt: TimestampString;
    reporter: {
      id: string;
      username: string;
    } & User_Key;
      pet: {
        id: UUIDString;
        name: string;
        imagesUrl: string[];
      } & Pet_Key;
  } & Sighting_Key)[];
}
```
### Using `GetSightingsByPet`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getSightingsByPet, GetSightingsByPetVariables } from '@dataconnect/generated';

// The `GetSightingsByPet` query requires an argument of type `GetSightingsByPetVariables`:
const getSightingsByPetVars: GetSightingsByPetVariables = {
  petId: ..., 
  missingSince: ..., // optional
};

// Call the `getSightingsByPet()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getSightingsByPet(getSightingsByPetVars);
// Variables can be defined inline as well.
const { data } = await getSightingsByPet({ petId: ..., missingSince: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getSightingsByPet(dataConnect, getSightingsByPetVars);

console.log(data.sightings);

// Or, you can use the `Promise` API.
getSightingsByPet(getSightingsByPetVars).then((response) => {
  const data = response.data;
  console.log(data.sightings);
});
```

### Using `GetSightingsByPet`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getSightingsByPetRef, GetSightingsByPetVariables } from '@dataconnect/generated';

// The `GetSightingsByPet` query requires an argument of type `GetSightingsByPetVariables`:
const getSightingsByPetVars: GetSightingsByPetVariables = {
  petId: ..., 
  missingSince: ..., // optional
};

// Call the `getSightingsByPetRef()` function to get a reference to the query.
const ref = getSightingsByPetRef(getSightingsByPetVars);
// Variables can be defined inline as well.
const ref = getSightingsByPetRef({ petId: ..., missingSince: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getSightingsByPetRef(dataConnect, getSightingsByPetVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.sightings);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.sightings);
});
```

## GetMyNotifications
You can execute the `GetMyNotifications` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getMyNotifications(vars: GetMyNotificationsVariables): QueryPromise<GetMyNotificationsData, GetMyNotificationsVariables>;

interface GetMyNotificationsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetMyNotificationsVariables): QueryRef<GetMyNotificationsData, GetMyNotificationsVariables>;
}
export const getMyNotificationsRef: GetMyNotificationsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getMyNotifications(dc: DataConnect, vars: GetMyNotificationsVariables): QueryPromise<GetMyNotificationsData, GetMyNotificationsVariables>;

interface GetMyNotificationsRef {
  ...
  (dc: DataConnect, vars: GetMyNotificationsVariables): QueryRef<GetMyNotificationsData, GetMyNotificationsVariables>;
}
export const getMyNotificationsRef: GetMyNotificationsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getMyNotificationsRef:
```typescript
const name = getMyNotificationsRef.operationName;
console.log(name);
```

### Variables
The `GetMyNotifications` query requires an argument of type `GetMyNotificationsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetMyNotificationsVariables {
  recipientId: string;
}
```
### Return Type
Recall that executing the `GetMyNotifications` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetMyNotificationsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetMyNotificationsData {
  notifications: ({
    id: UUIDString;
    type: string;
    message: string;
    isRead: boolean;
    pet?: {
      id: UUIDString;
      name: string;
      imagesUrl: string[];
    } & Pet_Key;
      createdAt: TimestampString;
  } & Notification_Key)[];
}
```
### Using `GetMyNotifications`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getMyNotifications, GetMyNotificationsVariables } from '@dataconnect/generated';

// The `GetMyNotifications` query requires an argument of type `GetMyNotificationsVariables`:
const getMyNotificationsVars: GetMyNotificationsVariables = {
  recipientId: ..., 
};

// Call the `getMyNotifications()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getMyNotifications(getMyNotificationsVars);
// Variables can be defined inline as well.
const { data } = await getMyNotifications({ recipientId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getMyNotifications(dataConnect, getMyNotificationsVars);

console.log(data.notifications);

// Or, you can use the `Promise` API.
getMyNotifications(getMyNotificationsVars).then((response) => {
  const data = response.data;
  console.log(data.notifications);
});
```

### Using `GetMyNotifications`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getMyNotificationsRef, GetMyNotificationsVariables } from '@dataconnect/generated';

// The `GetMyNotifications` query requires an argument of type `GetMyNotificationsVariables`:
const getMyNotificationsVars: GetMyNotificationsVariables = {
  recipientId: ..., 
};

// Call the `getMyNotificationsRef()` function to get a reference to the query.
const ref = getMyNotificationsRef(getMyNotificationsVars);
// Variables can be defined inline as well.
const ref = getMyNotificationsRef({ recipientId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getMyNotificationsRef(dataConnect, getMyNotificationsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.notifications);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.notifications);
});
```

## GetUnreadNotificationsCount
You can execute the `GetUnreadNotificationsCount` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getUnreadNotificationsCount(vars: GetUnreadNotificationsCountVariables): QueryPromise<GetUnreadNotificationsCountData, GetUnreadNotificationsCountVariables>;

interface GetUnreadNotificationsCountRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetUnreadNotificationsCountVariables): QueryRef<GetUnreadNotificationsCountData, GetUnreadNotificationsCountVariables>;
}
export const getUnreadNotificationsCountRef: GetUnreadNotificationsCountRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getUnreadNotificationsCount(dc: DataConnect, vars: GetUnreadNotificationsCountVariables): QueryPromise<GetUnreadNotificationsCountData, GetUnreadNotificationsCountVariables>;

interface GetUnreadNotificationsCountRef {
  ...
  (dc: DataConnect, vars: GetUnreadNotificationsCountVariables): QueryRef<GetUnreadNotificationsCountData, GetUnreadNotificationsCountVariables>;
}
export const getUnreadNotificationsCountRef: GetUnreadNotificationsCountRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getUnreadNotificationsCountRef:
```typescript
const name = getUnreadNotificationsCountRef.operationName;
console.log(name);
```

### Variables
The `GetUnreadNotificationsCount` query requires an argument of type `GetUnreadNotificationsCountVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetUnreadNotificationsCountVariables {
  recipientId: string;
}
```
### Return Type
Recall that executing the `GetUnreadNotificationsCount` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetUnreadNotificationsCountData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetUnreadNotificationsCountData {
  notifications: ({
    id: UUIDString;
  } & Notification_Key)[];
}
```
### Using `GetUnreadNotificationsCount`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getUnreadNotificationsCount, GetUnreadNotificationsCountVariables } from '@dataconnect/generated';

// The `GetUnreadNotificationsCount` query requires an argument of type `GetUnreadNotificationsCountVariables`:
const getUnreadNotificationsCountVars: GetUnreadNotificationsCountVariables = {
  recipientId: ..., 
};

// Call the `getUnreadNotificationsCount()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getUnreadNotificationsCount(getUnreadNotificationsCountVars);
// Variables can be defined inline as well.
const { data } = await getUnreadNotificationsCount({ recipientId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getUnreadNotificationsCount(dataConnect, getUnreadNotificationsCountVars);

console.log(data.notifications);

// Or, you can use the `Promise` API.
getUnreadNotificationsCount(getUnreadNotificationsCountVars).then((response) => {
  const data = response.data;
  console.log(data.notifications);
});
```

### Using `GetUnreadNotificationsCount`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getUnreadNotificationsCountRef, GetUnreadNotificationsCountVariables } from '@dataconnect/generated';

// The `GetUnreadNotificationsCount` query requires an argument of type `GetUnreadNotificationsCountVariables`:
const getUnreadNotificationsCountVars: GetUnreadNotificationsCountVariables = {
  recipientId: ..., 
};

// Call the `getUnreadNotificationsCountRef()` function to get a reference to the query.
const ref = getUnreadNotificationsCountRef(getUnreadNotificationsCountVars);
// Variables can be defined inline as well.
const ref = getUnreadNotificationsCountRef({ recipientId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getUnreadNotificationsCountRef(dataConnect, getUnreadNotificationsCountVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.notifications);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.notifications);
});
```

## GetOldNotifications
You can execute the `GetOldNotifications` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getOldNotifications(vars: GetOldNotificationsVariables): QueryPromise<GetOldNotificationsData, GetOldNotificationsVariables>;

interface GetOldNotificationsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetOldNotificationsVariables): QueryRef<GetOldNotificationsData, GetOldNotificationsVariables>;
}
export const getOldNotificationsRef: GetOldNotificationsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getOldNotifications(dc: DataConnect, vars: GetOldNotificationsVariables): QueryPromise<GetOldNotificationsData, GetOldNotificationsVariables>;

interface GetOldNotificationsRef {
  ...
  (dc: DataConnect, vars: GetOldNotificationsVariables): QueryRef<GetOldNotificationsData, GetOldNotificationsVariables>;
}
export const getOldNotificationsRef: GetOldNotificationsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getOldNotificationsRef:
```typescript
const name = getOldNotificationsRef.operationName;
console.log(name);
```

### Variables
The `GetOldNotifications` query requires an argument of type `GetOldNotificationsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetOldNotificationsVariables {
  olderThan: TimestampString;
}
```
### Return Type
Recall that executing the `GetOldNotifications` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetOldNotificationsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetOldNotificationsData {
  notifications: ({
    id: UUIDString;
    recipientId: string;
  } & Notification_Key)[];
}
```
### Using `GetOldNotifications`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getOldNotifications, GetOldNotificationsVariables } from '@dataconnect/generated';

// The `GetOldNotifications` query requires an argument of type `GetOldNotificationsVariables`:
const getOldNotificationsVars: GetOldNotificationsVariables = {
  olderThan: ..., 
};

// Call the `getOldNotifications()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getOldNotifications(getOldNotificationsVars);
// Variables can be defined inline as well.
const { data } = await getOldNotifications({ olderThan: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getOldNotifications(dataConnect, getOldNotificationsVars);

console.log(data.notifications);

// Or, you can use the `Promise` API.
getOldNotifications(getOldNotificationsVars).then((response) => {
  const data = response.data;
  console.log(data.notifications);
});
```

### Using `GetOldNotifications`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getOldNotificationsRef, GetOldNotificationsVariables } from '@dataconnect/generated';

// The `GetOldNotifications` query requires an argument of type `GetOldNotificationsVariables`:
const getOldNotificationsVars: GetOldNotificationsVariables = {
  olderThan: ..., 
};

// Call the `getOldNotificationsRef()` function to get a reference to the query.
const ref = getOldNotificationsRef(getOldNotificationsVars);
// Variables can be defined inline as well.
const ref = getOldNotificationsRef({ olderThan: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getOldNotificationsRef(dataConnect, getOldNotificationsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.notifications);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.notifications);
});
```

## GetPendingReports
You can execute the `GetPendingReports` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getPendingReports(): QueryPromise<GetPendingReportsData, undefined>;

interface GetPendingReportsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetPendingReportsData, undefined>;
}
export const getPendingReportsRef: GetPendingReportsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getPendingReports(dc: DataConnect): QueryPromise<GetPendingReportsData, undefined>;

interface GetPendingReportsRef {
  ...
  (dc: DataConnect): QueryRef<GetPendingReportsData, undefined>;
}
export const getPendingReportsRef: GetPendingReportsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getPendingReportsRef:
```typescript
const name = getPendingReportsRef.operationName;
console.log(name);
```

### Variables
The `GetPendingReports` query has no variables.
### Return Type
Recall that executing the `GetPendingReports` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetPendingReportsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetPendingReportsData {
  reports: ({
    id: UUIDString;
    reason: string;
    message?: string | null;
    pet: {
      id: UUIDString;
      name: string;
      owner: {
        id: string;
      } & User_Key;
    } & Pet_Key;
      reporter: {
        id: string;
        username: string;
      } & User_Key;
        resolutionStatus?: string | null;
        resolutionNote?: string | null;
        resolvedAt?: TimestampString | null;
        createdAt: TimestampString;
  } & Report_Key)[];
}
```
### Using `GetPendingReports`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getPendingReports } from '@dataconnect/generated';


// Call the `getPendingReports()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getPendingReports();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getPendingReports(dataConnect);

console.log(data.reports);

// Or, you can use the `Promise` API.
getPendingReports().then((response) => {
  const data = response.data;
  console.log(data.reports);
});
```

### Using `GetPendingReports`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getPendingReportsRef } from '@dataconnect/generated';


// Call the `getPendingReportsRef()` function to get a reference to the query.
const ref = getPendingReportsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getPendingReportsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.reports);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.reports);
});
```

## GetPetsUnderReview
You can execute the `GetPetsUnderReview` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getPetsUnderReview(): QueryPromise<GetPetsUnderReviewData, undefined>;

interface GetPetsUnderReviewRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetPetsUnderReviewData, undefined>;
}
export const getPetsUnderReviewRef: GetPetsUnderReviewRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getPetsUnderReview(dc: DataConnect): QueryPromise<GetPetsUnderReviewData, undefined>;

interface GetPetsUnderReviewRef {
  ...
  (dc: DataConnect): QueryRef<GetPetsUnderReviewData, undefined>;
}
export const getPetsUnderReviewRef: GetPetsUnderReviewRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getPetsUnderReviewRef:
```typescript
const name = getPetsUnderReviewRef.operationName;
console.log(name);
```

### Variables
The `GetPetsUnderReview` query has no variables.
### Return Type
Recall that executing the `GetPetsUnderReview` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetPetsUnderReviewData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetPetsUnderReviewData {
  pets: ({
    id: UUIDString;
    name: string;
    imagesUrl: string[];
    description: string;
    type: PetType;
    status: PetStatus;
    reportCount: number;
    isUnderReview: boolean;
    createdAt: TimestampString;
    owner: {
      id: string;
      username: string;
    } & User_Key;
  } & Pet_Key)[];
}
```
### Using `GetPetsUnderReview`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getPetsUnderReview } from '@dataconnect/generated';


// Call the `getPetsUnderReview()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getPetsUnderReview();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getPetsUnderReview(dataConnect);

console.log(data.pets);

// Or, you can use the `Promise` API.
getPetsUnderReview().then((response) => {
  const data = response.data;
  console.log(data.pets);
});
```

### Using `GetPetsUnderReview`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getPetsUnderReviewRef } from '@dataconnect/generated';


// Call the `getPetsUnderReviewRef()` function to get a reference to the query.
const ref = getPetsUnderReviewRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getPetsUnderReviewRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.pets);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.pets);
});
```

## GetArchivedPets
You can execute the `GetArchivedPets` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getArchivedPets(): QueryPromise<GetArchivedPetsData, undefined>;

interface GetArchivedPetsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetArchivedPetsData, undefined>;
}
export const getArchivedPetsRef: GetArchivedPetsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getArchivedPets(dc: DataConnect): QueryPromise<GetArchivedPetsData, undefined>;

interface GetArchivedPetsRef {
  ...
  (dc: DataConnect): QueryRef<GetArchivedPetsData, undefined>;
}
export const getArchivedPetsRef: GetArchivedPetsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getArchivedPetsRef:
```typescript
const name = getArchivedPetsRef.operationName;
console.log(name);
```

### Variables
The `GetArchivedPets` query has no variables.
### Return Type
Recall that executing the `GetArchivedPets` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetArchivedPetsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetArchivedPetsData {
  pets: ({
    id: UUIDString;
    name: string;
    imagesUrl: string[];
    description: string;
    type: PetType;
    status: PetStatus;
    reportCount: number;
    isUnderReview: boolean;
    createdAt: TimestampString;
    owner: {
      id: string;
      username: string;
    } & User_Key;
  } & Pet_Key)[];
}
```
### Using `GetArchivedPets`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getArchivedPets } from '@dataconnect/generated';


// Call the `getArchivedPets()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getArchivedPets();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getArchivedPets(dataConnect);

console.log(data.pets);

// Or, you can use the `Promise` API.
getArchivedPets().then((response) => {
  const data = response.data;
  console.log(data.pets);
});
```

### Using `GetArchivedPets`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getArchivedPetsRef } from '@dataconnect/generated';


// Call the `getArchivedPetsRef()` function to get a reference to the query.
const ref = getArchivedPetsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getArchivedPetsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.pets);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.pets);
});
```

## GetAllActivePets
You can execute the `GetAllActivePets` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getAllActivePets(): QueryPromise<GetAllActivePetsData, undefined>;

interface GetAllActivePetsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetAllActivePetsData, undefined>;
}
export const getAllActivePetsRef: GetAllActivePetsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getAllActivePets(dc: DataConnect): QueryPromise<GetAllActivePetsData, undefined>;

interface GetAllActivePetsRef {
  ...
  (dc: DataConnect): QueryRef<GetAllActivePetsData, undefined>;
}
export const getAllActivePetsRef: GetAllActivePetsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getAllActivePetsRef:
```typescript
const name = getAllActivePetsRef.operationName;
console.log(name);
```

### Variables
The `GetAllActivePets` query has no variables.
### Return Type
Recall that executing the `GetAllActivePets` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetAllActivePetsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetAllActivePetsData {
  pets: ({
    id: UUIDString;
    imagesUrl: string[];
  } & Pet_Key)[];
}
```
### Using `GetAllActivePets`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getAllActivePets } from '@dataconnect/generated';


// Call the `getAllActivePets()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getAllActivePets();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getAllActivePets(dataConnect);

console.log(data.pets);

// Or, you can use the `Promise` API.
getAllActivePets().then((response) => {
  const data = response.data;
  console.log(data.pets);
});
```

### Using `GetAllActivePets`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getAllActivePetsRef } from '@dataconnect/generated';


// Call the `getAllActivePetsRef()` function to get a reference to the query.
const ref = getAllActivePetsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getAllActivePetsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.pets);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.pets);
});
```

## GetRecentSightings
You can execute the `GetRecentSightings` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getRecentSightings(vars: GetRecentSightingsVariables): QueryPromise<GetRecentSightingsData, GetRecentSightingsVariables>;

interface GetRecentSightingsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetRecentSightingsVariables): QueryRef<GetRecentSightingsData, GetRecentSightingsVariables>;
}
export const getRecentSightingsRef: GetRecentSightingsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getRecentSightings(dc: DataConnect, vars: GetRecentSightingsVariables): QueryPromise<GetRecentSightingsData, GetRecentSightingsVariables>;

interface GetRecentSightingsRef {
  ...
  (dc: DataConnect, vars: GetRecentSightingsVariables): QueryRef<GetRecentSightingsData, GetRecentSightingsVariables>;
}
export const getRecentSightingsRef: GetRecentSightingsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getRecentSightingsRef:
```typescript
const name = getRecentSightingsRef.operationName;
console.log(name);
```

### Variables
The `GetRecentSightings` query requires an argument of type `GetRecentSightingsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetRecentSightingsVariables {
  since: TimestampString;
}
```
### Return Type
Recall that executing the `GetRecentSightings` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetRecentSightingsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetRecentSightingsData {
  sightings: ({
    id: UUIDString;
    message: string;
    createdAt: TimestampString;
    pet: {
      id: UUIDString;
      name: string;
      owner: {
        id: string;
        username: string;
        fcmTokens: string[];
      } & User_Key;
    } & Pet_Key;
      reporter: {
        id: string;
        username: string;
      } & User_Key;
  } & Sighting_Key)[];
}
```
### Using `GetRecentSightings`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getRecentSightings, GetRecentSightingsVariables } from '@dataconnect/generated';

// The `GetRecentSightings` query requires an argument of type `GetRecentSightingsVariables`:
const getRecentSightingsVars: GetRecentSightingsVariables = {
  since: ..., 
};

// Call the `getRecentSightings()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getRecentSightings(getRecentSightingsVars);
// Variables can be defined inline as well.
const { data } = await getRecentSightings({ since: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getRecentSightings(dataConnect, getRecentSightingsVars);

console.log(data.sightings);

// Or, you can use the `Promise` API.
getRecentSightings(getRecentSightingsVars).then((response) => {
  const data = response.data;
  console.log(data.sightings);
});
```

### Using `GetRecentSightings`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getRecentSightingsRef, GetRecentSightingsVariables } from '@dataconnect/generated';

// The `GetRecentSightings` query requires an argument of type `GetRecentSightingsVariables`:
const getRecentSightingsVars: GetRecentSightingsVariables = {
  since: ..., 
};

// Call the `getRecentSightingsRef()` function to get a reference to the query.
const ref = getRecentSightingsRef(getRecentSightingsVars);
// Variables can be defined inline as well.
const ref = getRecentSightingsRef({ since: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getRecentSightingsRef(dataConnect, getRecentSightingsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.sightings);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.sightings);
});
```

## GetPetsWithHighReportCount
You can execute the `GetPetsWithHighReportCount` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getPetsWithHighReportCount(vars: GetPetsWithHighReportCountVariables): QueryPromise<GetPetsWithHighReportCountData, GetPetsWithHighReportCountVariables>;

interface GetPetsWithHighReportCountRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetPetsWithHighReportCountVariables): QueryRef<GetPetsWithHighReportCountData, GetPetsWithHighReportCountVariables>;
}
export const getPetsWithHighReportCountRef: GetPetsWithHighReportCountRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getPetsWithHighReportCount(dc: DataConnect, vars: GetPetsWithHighReportCountVariables): QueryPromise<GetPetsWithHighReportCountData, GetPetsWithHighReportCountVariables>;

interface GetPetsWithHighReportCountRef {
  ...
  (dc: DataConnect, vars: GetPetsWithHighReportCountVariables): QueryRef<GetPetsWithHighReportCountData, GetPetsWithHighReportCountVariables>;
}
export const getPetsWithHighReportCountRef: GetPetsWithHighReportCountRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getPetsWithHighReportCountRef:
```typescript
const name = getPetsWithHighReportCountRef.operationName;
console.log(name);
```

### Variables
The `GetPetsWithHighReportCount` query requires an argument of type `GetPetsWithHighReportCountVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetPetsWithHighReportCountVariables {
  threshold: number;
}
```
### Return Type
Recall that executing the `GetPetsWithHighReportCount` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetPetsWithHighReportCountData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetPetsWithHighReportCountData {
  pets: ({
    id: UUIDString;
    name: string;
    reportCount: number;
    isUnderReview: boolean;
    owner: {
      id: string;
      username: string;
      fcmTokens: string[];
    } & User_Key;
  } & Pet_Key)[];
}
```
### Using `GetPetsWithHighReportCount`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getPetsWithHighReportCount, GetPetsWithHighReportCountVariables } from '@dataconnect/generated';

// The `GetPetsWithHighReportCount` query requires an argument of type `GetPetsWithHighReportCountVariables`:
const getPetsWithHighReportCountVars: GetPetsWithHighReportCountVariables = {
  threshold: ..., 
};

// Call the `getPetsWithHighReportCount()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getPetsWithHighReportCount(getPetsWithHighReportCountVars);
// Variables can be defined inline as well.
const { data } = await getPetsWithHighReportCount({ threshold: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getPetsWithHighReportCount(dataConnect, getPetsWithHighReportCountVars);

console.log(data.pets);

// Or, you can use the `Promise` API.
getPetsWithHighReportCount(getPetsWithHighReportCountVars).then((response) => {
  const data = response.data;
  console.log(data.pets);
});
```

### Using `GetPetsWithHighReportCount`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getPetsWithHighReportCountRef, GetPetsWithHighReportCountVariables } from '@dataconnect/generated';

// The `GetPetsWithHighReportCount` query requires an argument of type `GetPetsWithHighReportCountVariables`:
const getPetsWithHighReportCountVars: GetPetsWithHighReportCountVariables = {
  threshold: ..., 
};

// Call the `getPetsWithHighReportCountRef()` function to get a reference to the query.
const ref = getPetsWithHighReportCountRef(getPetsWithHighReportCountVars);
// Variables can be defined inline as well.
const ref = getPetsWithHighReportCountRef({ threshold: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getPetsWithHighReportCountRef(dataConnect, getPetsWithHighReportCountVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.pets);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.pets);
});
```

## GetSightingForNotification
You can execute the `GetSightingForNotification` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getSightingForNotification(vars: GetSightingForNotificationVariables): QueryPromise<GetSightingForNotificationData, GetSightingForNotificationVariables>;

interface GetSightingForNotificationRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetSightingForNotificationVariables): QueryRef<GetSightingForNotificationData, GetSightingForNotificationVariables>;
}
export const getSightingForNotificationRef: GetSightingForNotificationRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getSightingForNotification(dc: DataConnect, vars: GetSightingForNotificationVariables): QueryPromise<GetSightingForNotificationData, GetSightingForNotificationVariables>;

interface GetSightingForNotificationRef {
  ...
  (dc: DataConnect, vars: GetSightingForNotificationVariables): QueryRef<GetSightingForNotificationData, GetSightingForNotificationVariables>;
}
export const getSightingForNotificationRef: GetSightingForNotificationRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getSightingForNotificationRef:
```typescript
const name = getSightingForNotificationRef.operationName;
console.log(name);
```

### Variables
The `GetSightingForNotification` query requires an argument of type `GetSightingForNotificationVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetSightingForNotificationVariables {
  sightingId: UUIDString;
}
```
### Return Type
Recall that executing the `GetSightingForNotification` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetSightingForNotificationData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetSightingForNotificationData {
  sighting?: {
    id: UUIDString;
    message: string;
    latitude: number;
    longitude: number;
    createdAt: TimestampString;
    pet: {
      id: UUIDString;
      name: string;
      owner: {
        id: string;
        username: string;
        fcmTokens: string[];
      } & User_Key;
    } & Pet_Key;
      reporter: {
        id: string;
        username: string;
      } & User_Key;
  } & Sighting_Key;
}
```
### Using `GetSightingForNotification`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getSightingForNotification, GetSightingForNotificationVariables } from '@dataconnect/generated';

// The `GetSightingForNotification` query requires an argument of type `GetSightingForNotificationVariables`:
const getSightingForNotificationVars: GetSightingForNotificationVariables = {
  sightingId: ..., 
};

// Call the `getSightingForNotification()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getSightingForNotification(getSightingForNotificationVars);
// Variables can be defined inline as well.
const { data } = await getSightingForNotification({ sightingId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getSightingForNotification(dataConnect, getSightingForNotificationVars);

console.log(data.sighting);

// Or, you can use the `Promise` API.
getSightingForNotification(getSightingForNotificationVars).then((response) => {
  const data = response.data;
  console.log(data.sighting);
});
```

### Using `GetSightingForNotification`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getSightingForNotificationRef, GetSightingForNotificationVariables } from '@dataconnect/generated';

// The `GetSightingForNotification` query requires an argument of type `GetSightingForNotificationVariables`:
const getSightingForNotificationVars: GetSightingForNotificationVariables = {
  sightingId: ..., 
};

// Call the `getSightingForNotificationRef()` function to get a reference to the query.
const ref = getSightingForNotificationRef(getSightingForNotificationVars);
// Variables can be defined inline as well.
const ref = getSightingForNotificationRef({ sightingId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getSightingForNotificationRef(dataConnect, getSightingForNotificationVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.sighting);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.sighting);
});
```

## GetPetReportCount
You can execute the `GetPetReportCount` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getPetReportCount(vars: GetPetReportCountVariables): QueryPromise<GetPetReportCountData, GetPetReportCountVariables>;

interface GetPetReportCountRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetPetReportCountVariables): QueryRef<GetPetReportCountData, GetPetReportCountVariables>;
}
export const getPetReportCountRef: GetPetReportCountRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getPetReportCount(dc: DataConnect, vars: GetPetReportCountVariables): QueryPromise<GetPetReportCountData, GetPetReportCountVariables>;

interface GetPetReportCountRef {
  ...
  (dc: DataConnect, vars: GetPetReportCountVariables): QueryRef<GetPetReportCountData, GetPetReportCountVariables>;
}
export const getPetReportCountRef: GetPetReportCountRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getPetReportCountRef:
```typescript
const name = getPetReportCountRef.operationName;
console.log(name);
```

### Variables
The `GetPetReportCount` query requires an argument of type `GetPetReportCountVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetPetReportCountVariables {
  petId: UUIDString;
}
```
### Return Type
Recall that executing the `GetPetReportCount` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetPetReportCountData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetPetReportCountData {
  pet?: {
    id: UUIDString;
    name: string;
    reportCount: number;
    isUnderReview: boolean;
    status: PetStatus;
    lastUnderReviewNotificationAt?: TimestampString | null;
    lastArchivedNotificationAt?: TimestampString | null;
    lastRestoredNotificationAt?: TimestampString | null;
    owner: {
      id: string;
      username: string;
      fcmTokens: string[];
    } & User_Key;
  } & Pet_Key;
}
```
### Using `GetPetReportCount`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getPetReportCount, GetPetReportCountVariables } from '@dataconnect/generated';

// The `GetPetReportCount` query requires an argument of type `GetPetReportCountVariables`:
const getPetReportCountVars: GetPetReportCountVariables = {
  petId: ..., 
};

// Call the `getPetReportCount()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getPetReportCount(getPetReportCountVars);
// Variables can be defined inline as well.
const { data } = await getPetReportCount({ petId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getPetReportCount(dataConnect, getPetReportCountVars);

console.log(data.pet);

// Or, you can use the `Promise` API.
getPetReportCount(getPetReportCountVars).then((response) => {
  const data = response.data;
  console.log(data.pet);
});
```

### Using `GetPetReportCount`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getPetReportCountRef, GetPetReportCountVariables } from '@dataconnect/generated';

// The `GetPetReportCount` query requires an argument of type `GetPetReportCountVariables`:
const getPetReportCountVars: GetPetReportCountVariables = {
  petId: ..., 
};

// Call the `getPetReportCountRef()` function to get a reference to the query.
const ref = getPetReportCountRef(getPetReportCountVars);
// Variables can be defined inline as well.
const ref = getPetReportCountRef({ petId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getPetReportCountRef(dataConnect, getPetReportCountVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.pet);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.pet);
});
```

## GetPetForBackend
You can execute the `GetPetForBackend` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getPetForBackend(vars: GetPetForBackendVariables): QueryPromise<GetPetForBackendData, GetPetForBackendVariables>;

interface GetPetForBackendRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetPetForBackendVariables): QueryRef<GetPetForBackendData, GetPetForBackendVariables>;
}
export const getPetForBackendRef: GetPetForBackendRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getPetForBackend(dc: DataConnect, vars: GetPetForBackendVariables): QueryPromise<GetPetForBackendData, GetPetForBackendVariables>;

interface GetPetForBackendRef {
  ...
  (dc: DataConnect, vars: GetPetForBackendVariables): QueryRef<GetPetForBackendData, GetPetForBackendVariables>;
}
export const getPetForBackendRef: GetPetForBackendRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getPetForBackendRef:
```typescript
const name = getPetForBackendRef.operationName;
console.log(name);
```

### Variables
The `GetPetForBackend` query requires an argument of type `GetPetForBackendVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetPetForBackendVariables {
  petId: UUIDString;
}
```
### Return Type
Recall that executing the `GetPetForBackend` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetPetForBackendData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetPetForBackendData {
  pet?: {
    id: UUIDString;
    name: string;
    description: string;
    type: PetType;
    sex: PetSex;
    color?: string | null;
    size: PetSize;
    breed?: string | null;
    birthDate?: DateString | null;
    imagesUrl: string[];
    status: PetStatus;
    isUnderReview: boolean;
    latitude?: number | null;
    longitude?: number | null;
    ownerId: string;
    reportCount: number;
    createdAt: TimestampString;
    lastLocationUpdate?: TimestampString | null;
    missingSince?: TimestampString | null;
    deletedAt?: TimestampString | null;
    owner: {
      id: string;
      username: string;
      fcmTokens: string[];
    } & User_Key;
  } & Pet_Key;
}
```
### Using `GetPetForBackend`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getPetForBackend, GetPetForBackendVariables } from '@dataconnect/generated';

// The `GetPetForBackend` query requires an argument of type `GetPetForBackendVariables`:
const getPetForBackendVars: GetPetForBackendVariables = {
  petId: ..., 
};

// Call the `getPetForBackend()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getPetForBackend(getPetForBackendVars);
// Variables can be defined inline as well.
const { data } = await getPetForBackend({ petId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getPetForBackend(dataConnect, getPetForBackendVars);

console.log(data.pet);

// Or, you can use the `Promise` API.
getPetForBackend(getPetForBackendVars).then((response) => {
  const data = response.data;
  console.log(data.pet);
});
```

### Using `GetPetForBackend`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getPetForBackendRef, GetPetForBackendVariables } from '@dataconnect/generated';

// The `GetPetForBackend` query requires an argument of type `GetPetForBackendVariables`:
const getPetForBackendVars: GetPetForBackendVariables = {
  petId: ..., 
};

// Call the `getPetForBackendRef()` function to get a reference to the query.
const ref = getPetForBackendRef(getPetForBackendVars);
// Variables can be defined inline as well.
const ref = getPetForBackendRef({ petId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getPetForBackendRef(dataConnect, getPetForBackendVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.pet);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.pet);
});
```

## GetUserForBackend
You can execute the `GetUserForBackend` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getUserForBackend(vars: GetUserForBackendVariables): QueryPromise<GetUserForBackendData, GetUserForBackendVariables>;

interface GetUserForBackendRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetUserForBackendVariables): QueryRef<GetUserForBackendData, GetUserForBackendVariables>;
}
export const getUserForBackendRef: GetUserForBackendRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getUserForBackend(dc: DataConnect, vars: GetUserForBackendVariables): QueryPromise<GetUserForBackendData, GetUserForBackendVariables>;

interface GetUserForBackendRef {
  ...
  (dc: DataConnect, vars: GetUserForBackendVariables): QueryRef<GetUserForBackendData, GetUserForBackendVariables>;
}
export const getUserForBackendRef: GetUserForBackendRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getUserForBackendRef:
```typescript
const name = getUserForBackendRef.operationName;
console.log(name);
```

### Variables
The `GetUserForBackend` query requires an argument of type `GetUserForBackendVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetUserForBackendVariables {
  userId: string;
}
```
### Return Type
Recall that executing the `GetUserForBackend` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetUserForBackendData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetUserForBackendData {
  user?: {
    id: string;
    email: string;
    username: string;
    role: UserRole;
    fcmTokens: string[];
    createdAt: TimestampString;
  } & User_Key;
}
```
### Using `GetUserForBackend`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getUserForBackend, GetUserForBackendVariables } from '@dataconnect/generated';

// The `GetUserForBackend` query requires an argument of type `GetUserForBackendVariables`:
const getUserForBackendVars: GetUserForBackendVariables = {
  userId: ..., 
};

// Call the `getUserForBackend()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getUserForBackend(getUserForBackendVars);
// Variables can be defined inline as well.
const { data } = await getUserForBackend({ userId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getUserForBackend(dataConnect, getUserForBackendVars);

console.log(data.user);

// Or, you can use the `Promise` API.
getUserForBackend(getUserForBackendVars).then((response) => {
  const data = response.data;
  console.log(data.user);
});
```

### Using `GetUserForBackend`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getUserForBackendRef, GetUserForBackendVariables } from '@dataconnect/generated';

// The `GetUserForBackend` query requires an argument of type `GetUserForBackendVariables`:
const getUserForBackendVars: GetUserForBackendVariables = {
  userId: ..., 
};

// Call the `getUserForBackendRef()` function to get a reference to the query.
const ref = getUserForBackendRef(getUserForBackendVars);
// Variables can be defined inline as well.
const ref = getUserForBackendRef({ userId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getUserForBackendRef(dataConnect, getUserForBackendVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.user);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.user);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `connector` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## UpsertUser
You can execute the `UpsertUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
upsertUser(vars: UpsertUserVariables): MutationPromise<UpsertUserData, UpsertUserVariables>;

interface UpsertUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpsertUserVariables): MutationRef<UpsertUserData, UpsertUserVariables>;
}
export const upsertUserRef: UpsertUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
upsertUser(dc: DataConnect, vars: UpsertUserVariables): MutationPromise<UpsertUserData, UpsertUserVariables>;

interface UpsertUserRef {
  ...
  (dc: DataConnect, vars: UpsertUserVariables): MutationRef<UpsertUserData, UpsertUserVariables>;
}
export const upsertUserRef: UpsertUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the upsertUserRef:
```typescript
const name = upsertUserRef.operationName;
console.log(name);
```

### Variables
The `UpsertUser` mutation requires an argument of type `UpsertUserVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpsertUserVariables {
  email: string;
  username: string;
}
```
### Return Type
Recall that executing the `UpsertUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpsertUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpsertUserData {
  user_upsert: User_Key;
}
```
### Using `UpsertUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, upsertUser, UpsertUserVariables } from '@dataconnect/generated';

// The `UpsertUser` mutation requires an argument of type `UpsertUserVariables`:
const upsertUserVars: UpsertUserVariables = {
  email: ..., 
  username: ..., 
};

// Call the `upsertUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await upsertUser(upsertUserVars);
// Variables can be defined inline as well.
const { data } = await upsertUser({ email: ..., username: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await upsertUser(dataConnect, upsertUserVars);

console.log(data.user_upsert);

// Or, you can use the `Promise` API.
upsertUser(upsertUserVars).then((response) => {
  const data = response.data;
  console.log(data.user_upsert);
});
```

### Using `UpsertUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, upsertUserRef, UpsertUserVariables } from '@dataconnect/generated';

// The `UpsertUser` mutation requires an argument of type `UpsertUserVariables`:
const upsertUserVars: UpsertUserVariables = {
  email: ..., 
  username: ..., 
};

// Call the `upsertUserRef()` function to get a reference to the mutation.
const ref = upsertUserRef(upsertUserVars);
// Variables can be defined inline as well.
const ref = upsertUserRef({ email: ..., username: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = upsertUserRef(dataConnect, upsertUserVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_upsert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_upsert);
});
```

## UpdateUserFcmTokens
You can execute the `UpdateUserFcmTokens` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateUserFcmTokens(vars: UpdateUserFcmTokensVariables): MutationPromise<UpdateUserFcmTokensData, UpdateUserFcmTokensVariables>;

interface UpdateUserFcmTokensRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateUserFcmTokensVariables): MutationRef<UpdateUserFcmTokensData, UpdateUserFcmTokensVariables>;
}
export const updateUserFcmTokensRef: UpdateUserFcmTokensRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateUserFcmTokens(dc: DataConnect, vars: UpdateUserFcmTokensVariables): MutationPromise<UpdateUserFcmTokensData, UpdateUserFcmTokensVariables>;

interface UpdateUserFcmTokensRef {
  ...
  (dc: DataConnect, vars: UpdateUserFcmTokensVariables): MutationRef<UpdateUserFcmTokensData, UpdateUserFcmTokensVariables>;
}
export const updateUserFcmTokensRef: UpdateUserFcmTokensRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateUserFcmTokensRef:
```typescript
const name = updateUserFcmTokensRef.operationName;
console.log(name);
```

### Variables
The `UpdateUserFcmTokens` mutation requires an argument of type `UpdateUserFcmTokensVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateUserFcmTokensVariables {
  fcmTokens: string[];
}
```
### Return Type
Recall that executing the `UpdateUserFcmTokens` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateUserFcmTokensData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateUserFcmTokensData {
  user_update?: User_Key | null;
}
```
### Using `UpdateUserFcmTokens`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateUserFcmTokens, UpdateUserFcmTokensVariables } from '@dataconnect/generated';

// The `UpdateUserFcmTokens` mutation requires an argument of type `UpdateUserFcmTokensVariables`:
const updateUserFcmTokensVars: UpdateUserFcmTokensVariables = {
  fcmTokens: ..., 
};

// Call the `updateUserFcmTokens()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateUserFcmTokens(updateUserFcmTokensVars);
// Variables can be defined inline as well.
const { data } = await updateUserFcmTokens({ fcmTokens: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateUserFcmTokens(dataConnect, updateUserFcmTokensVars);

console.log(data.user_update);

// Or, you can use the `Promise` API.
updateUserFcmTokens(updateUserFcmTokensVars).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

### Using `UpdateUserFcmTokens`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateUserFcmTokensRef, UpdateUserFcmTokensVariables } from '@dataconnect/generated';

// The `UpdateUserFcmTokens` mutation requires an argument of type `UpdateUserFcmTokensVariables`:
const updateUserFcmTokensVars: UpdateUserFcmTokensVariables = {
  fcmTokens: ..., 
};

// Call the `updateUserFcmTokensRef()` function to get a reference to the mutation.
const ref = updateUserFcmTokensRef(updateUserFcmTokensVars);
// Variables can be defined inline as well.
const ref = updateUserFcmTokensRef({ fcmTokens: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateUserFcmTokensRef(dataConnect, updateUserFcmTokensVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

## CreatePet
You can execute the `CreatePet` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createPet(vars: CreatePetVariables): MutationPromise<CreatePetData, CreatePetVariables>;

interface CreatePetRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreatePetVariables): MutationRef<CreatePetData, CreatePetVariables>;
}
export const createPetRef: CreatePetRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createPet(dc: DataConnect, vars: CreatePetVariables): MutationPromise<CreatePetData, CreatePetVariables>;

interface CreatePetRef {
  ...
  (dc: DataConnect, vars: CreatePetVariables): MutationRef<CreatePetData, CreatePetVariables>;
}
export const createPetRef: CreatePetRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createPetRef:
```typescript
const name = createPetRef.operationName;
console.log(name);
```

### Variables
The `CreatePet` mutation requires an argument of type `CreatePetVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreatePetVariables {
  name: string;
  description: string;
  type: PetType;
  sex: PetSex;
  size: PetSize;
  imagesUrl?: string[] | null;
  birthDate?: DateString | null;
  breed?: string | null;
  color?: string | null;
  latitude?: number | null;
  longitude?: number | null;
}
```
### Return Type
Recall that executing the `CreatePet` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreatePetData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreatePetData {
  pet_insert: Pet_Key;
}
```
### Using `CreatePet`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createPet, CreatePetVariables } from '@dataconnect/generated';

// The `CreatePet` mutation requires an argument of type `CreatePetVariables`:
const createPetVars: CreatePetVariables = {
  name: ..., 
  description: ..., 
  type: ..., 
  sex: ..., 
  size: ..., 
  imagesUrl: ..., // optional
  birthDate: ..., // optional
  breed: ..., // optional
  color: ..., // optional
  latitude: ..., // optional
  longitude: ..., // optional
};

// Call the `createPet()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createPet(createPetVars);
// Variables can be defined inline as well.
const { data } = await createPet({ name: ..., description: ..., type: ..., sex: ..., size: ..., imagesUrl: ..., birthDate: ..., breed: ..., color: ..., latitude: ..., longitude: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createPet(dataConnect, createPetVars);

console.log(data.pet_insert);

// Or, you can use the `Promise` API.
createPet(createPetVars).then((response) => {
  const data = response.data;
  console.log(data.pet_insert);
});
```

### Using `CreatePet`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createPetRef, CreatePetVariables } from '@dataconnect/generated';

// The `CreatePet` mutation requires an argument of type `CreatePetVariables`:
const createPetVars: CreatePetVariables = {
  name: ..., 
  description: ..., 
  type: ..., 
  sex: ..., 
  size: ..., 
  imagesUrl: ..., // optional
  birthDate: ..., // optional
  breed: ..., // optional
  color: ..., // optional
  latitude: ..., // optional
  longitude: ..., // optional
};

// Call the `createPetRef()` function to get a reference to the mutation.
const ref = createPetRef(createPetVars);
// Variables can be defined inline as well.
const ref = createPetRef({ name: ..., description: ..., type: ..., sex: ..., size: ..., imagesUrl: ..., birthDate: ..., breed: ..., color: ..., latitude: ..., longitude: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createPetRef(dataConnect, createPetVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.pet_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.pet_insert);
});
```

## UpdatePet
You can execute the `UpdatePet` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updatePet(vars: UpdatePetVariables): MutationPromise<UpdatePetData, UpdatePetVariables>;

interface UpdatePetRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdatePetVariables): MutationRef<UpdatePetData, UpdatePetVariables>;
}
export const updatePetRef: UpdatePetRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updatePet(dc: DataConnect, vars: UpdatePetVariables): MutationPromise<UpdatePetData, UpdatePetVariables>;

interface UpdatePetRef {
  ...
  (dc: DataConnect, vars: UpdatePetVariables): MutationRef<UpdatePetData, UpdatePetVariables>;
}
export const updatePetRef: UpdatePetRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updatePetRef:
```typescript
const name = updatePetRef.operationName;
console.log(name);
```

### Variables
The `UpdatePet` mutation requires an argument of type `UpdatePetVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdatePetVariables {
  petId: UUIDString;
  name?: string | null;
  description?: string | null;
  type?: PetType | null;
  sex?: PetSex | null;
  size?: PetSize | null;
  imagesUrl?: string[] | null;
  birthDate?: DateString | null;
  breed?: string | null;
  color?: string | null;
}
```
### Return Type
Recall that executing the `UpdatePet` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdatePetData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdatePetData {
  pet_update?: Pet_Key | null;
}
```
### Using `UpdatePet`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updatePet, UpdatePetVariables } from '@dataconnect/generated';

// The `UpdatePet` mutation requires an argument of type `UpdatePetVariables`:
const updatePetVars: UpdatePetVariables = {
  petId: ..., 
  name: ..., // optional
  description: ..., // optional
  type: ..., // optional
  sex: ..., // optional
  size: ..., // optional
  imagesUrl: ..., // optional
  birthDate: ..., // optional
  breed: ..., // optional
  color: ..., // optional
};

// Call the `updatePet()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updatePet(updatePetVars);
// Variables can be defined inline as well.
const { data } = await updatePet({ petId: ..., name: ..., description: ..., type: ..., sex: ..., size: ..., imagesUrl: ..., birthDate: ..., breed: ..., color: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updatePet(dataConnect, updatePetVars);

console.log(data.pet_update);

// Or, you can use the `Promise` API.
updatePet(updatePetVars).then((response) => {
  const data = response.data;
  console.log(data.pet_update);
});
```

### Using `UpdatePet`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updatePetRef, UpdatePetVariables } from '@dataconnect/generated';

// The `UpdatePet` mutation requires an argument of type `UpdatePetVariables`:
const updatePetVars: UpdatePetVariables = {
  petId: ..., 
  name: ..., // optional
  description: ..., // optional
  type: ..., // optional
  sex: ..., // optional
  size: ..., // optional
  imagesUrl: ..., // optional
  birthDate: ..., // optional
  breed: ..., // optional
  color: ..., // optional
};

// Call the `updatePetRef()` function to get a reference to the mutation.
const ref = updatePetRef(updatePetVars);
// Variables can be defined inline as well.
const ref = updatePetRef({ petId: ..., name: ..., description: ..., type: ..., sex: ..., size: ..., imagesUrl: ..., birthDate: ..., breed: ..., color: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updatePetRef(dataConnect, updatePetVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.pet_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.pet_update);
});
```

## UpdatePetLocation
You can execute the `UpdatePetLocation` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updatePetLocation(vars: UpdatePetLocationVariables): MutationPromise<UpdatePetLocationData, UpdatePetLocationVariables>;

interface UpdatePetLocationRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdatePetLocationVariables): MutationRef<UpdatePetLocationData, UpdatePetLocationVariables>;
}
export const updatePetLocationRef: UpdatePetLocationRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updatePetLocation(dc: DataConnect, vars: UpdatePetLocationVariables): MutationPromise<UpdatePetLocationData, UpdatePetLocationVariables>;

interface UpdatePetLocationRef {
  ...
  (dc: DataConnect, vars: UpdatePetLocationVariables): MutationRef<UpdatePetLocationData, UpdatePetLocationVariables>;
}
export const updatePetLocationRef: UpdatePetLocationRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updatePetLocationRef:
```typescript
const name = updatePetLocationRef.operationName;
console.log(name);
```

### Variables
The `UpdatePetLocation` mutation requires an argument of type `UpdatePetLocationVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdatePetLocationVariables {
  petId: UUIDString;
  latitude?: number | null;
  longitude?: number | null;
}
```
### Return Type
Recall that executing the `UpdatePetLocation` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdatePetLocationData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdatePetLocationData {
  pet_update?: Pet_Key | null;
}
```
### Using `UpdatePetLocation`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updatePetLocation, UpdatePetLocationVariables } from '@dataconnect/generated';

// The `UpdatePetLocation` mutation requires an argument of type `UpdatePetLocationVariables`:
const updatePetLocationVars: UpdatePetLocationVariables = {
  petId: ..., 
  latitude: ..., // optional
  longitude: ..., // optional
};

// Call the `updatePetLocation()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updatePetLocation(updatePetLocationVars);
// Variables can be defined inline as well.
const { data } = await updatePetLocation({ petId: ..., latitude: ..., longitude: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updatePetLocation(dataConnect, updatePetLocationVars);

console.log(data.pet_update);

// Or, you can use the `Promise` API.
updatePetLocation(updatePetLocationVars).then((response) => {
  const data = response.data;
  console.log(data.pet_update);
});
```

### Using `UpdatePetLocation`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updatePetLocationRef, UpdatePetLocationVariables } from '@dataconnect/generated';

// The `UpdatePetLocation` mutation requires an argument of type `UpdatePetLocationVariables`:
const updatePetLocationVars: UpdatePetLocationVariables = {
  petId: ..., 
  latitude: ..., // optional
  longitude: ..., // optional
};

// Call the `updatePetLocationRef()` function to get a reference to the mutation.
const ref = updatePetLocationRef(updatePetLocationVars);
// Variables can be defined inline as well.
const ref = updatePetLocationRef({ petId: ..., latitude: ..., longitude: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updatePetLocationRef(dataConnect, updatePetLocationVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.pet_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.pet_update);
});
```

## MarkPetAsMissing
You can execute the `MarkPetAsMissing` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
markPetAsMissing(vars: MarkPetAsMissingVariables): MutationPromise<MarkPetAsMissingData, MarkPetAsMissingVariables>;

interface MarkPetAsMissingRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkPetAsMissingVariables): MutationRef<MarkPetAsMissingData, MarkPetAsMissingVariables>;
}
export const markPetAsMissingRef: MarkPetAsMissingRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
markPetAsMissing(dc: DataConnect, vars: MarkPetAsMissingVariables): MutationPromise<MarkPetAsMissingData, MarkPetAsMissingVariables>;

interface MarkPetAsMissingRef {
  ...
  (dc: DataConnect, vars: MarkPetAsMissingVariables): MutationRef<MarkPetAsMissingData, MarkPetAsMissingVariables>;
}
export const markPetAsMissingRef: MarkPetAsMissingRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the markPetAsMissingRef:
```typescript
const name = markPetAsMissingRef.operationName;
console.log(name);
```

### Variables
The `MarkPetAsMissing` mutation requires an argument of type `MarkPetAsMissingVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface MarkPetAsMissingVariables {
  petId: UUIDString;
  latitude?: number | null;
  longitude?: number | null;
}
```
### Return Type
Recall that executing the `MarkPetAsMissing` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `MarkPetAsMissingData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface MarkPetAsMissingData {
  pet_update?: Pet_Key | null;
}
```
### Using `MarkPetAsMissing`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, markPetAsMissing, MarkPetAsMissingVariables } from '@dataconnect/generated';

// The `MarkPetAsMissing` mutation requires an argument of type `MarkPetAsMissingVariables`:
const markPetAsMissingVars: MarkPetAsMissingVariables = {
  petId: ..., 
  latitude: ..., // optional
  longitude: ..., // optional
};

// Call the `markPetAsMissing()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await markPetAsMissing(markPetAsMissingVars);
// Variables can be defined inline as well.
const { data } = await markPetAsMissing({ petId: ..., latitude: ..., longitude: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await markPetAsMissing(dataConnect, markPetAsMissingVars);

console.log(data.pet_update);

// Or, you can use the `Promise` API.
markPetAsMissing(markPetAsMissingVars).then((response) => {
  const data = response.data;
  console.log(data.pet_update);
});
```

### Using `MarkPetAsMissing`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, markPetAsMissingRef, MarkPetAsMissingVariables } from '@dataconnect/generated';

// The `MarkPetAsMissing` mutation requires an argument of type `MarkPetAsMissingVariables`:
const markPetAsMissingVars: MarkPetAsMissingVariables = {
  petId: ..., 
  latitude: ..., // optional
  longitude: ..., // optional
};

// Call the `markPetAsMissingRef()` function to get a reference to the mutation.
const ref = markPetAsMissingRef(markPetAsMissingVars);
// Variables can be defined inline as well.
const ref = markPetAsMissingRef({ petId: ..., latitude: ..., longitude: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = markPetAsMissingRef(dataConnect, markPetAsMissingVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.pet_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.pet_update);
});
```

## MarkPetAsFound
You can execute the `MarkPetAsFound` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
markPetAsFound(vars: MarkPetAsFoundVariables): MutationPromise<MarkPetAsFoundData, MarkPetAsFoundVariables>;

interface MarkPetAsFoundRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkPetAsFoundVariables): MutationRef<MarkPetAsFoundData, MarkPetAsFoundVariables>;
}
export const markPetAsFoundRef: MarkPetAsFoundRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
markPetAsFound(dc: DataConnect, vars: MarkPetAsFoundVariables): MutationPromise<MarkPetAsFoundData, MarkPetAsFoundVariables>;

interface MarkPetAsFoundRef {
  ...
  (dc: DataConnect, vars: MarkPetAsFoundVariables): MutationRef<MarkPetAsFoundData, MarkPetAsFoundVariables>;
}
export const markPetAsFoundRef: MarkPetAsFoundRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the markPetAsFoundRef:
```typescript
const name = markPetAsFoundRef.operationName;
console.log(name);
```

### Variables
The `MarkPetAsFound` mutation requires an argument of type `MarkPetAsFoundVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface MarkPetAsFoundVariables {
  petId: UUIDString;
  latitude?: number | null;
  longitude?: number | null;
}
```
### Return Type
Recall that executing the `MarkPetAsFound` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `MarkPetAsFoundData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface MarkPetAsFoundData {
  pet_update?: Pet_Key | null;
}
```
### Using `MarkPetAsFound`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, markPetAsFound, MarkPetAsFoundVariables } from '@dataconnect/generated';

// The `MarkPetAsFound` mutation requires an argument of type `MarkPetAsFoundVariables`:
const markPetAsFoundVars: MarkPetAsFoundVariables = {
  petId: ..., 
  latitude: ..., // optional
  longitude: ..., // optional
};

// Call the `markPetAsFound()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await markPetAsFound(markPetAsFoundVars);
// Variables can be defined inline as well.
const { data } = await markPetAsFound({ petId: ..., latitude: ..., longitude: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await markPetAsFound(dataConnect, markPetAsFoundVars);

console.log(data.pet_update);

// Or, you can use the `Promise` API.
markPetAsFound(markPetAsFoundVars).then((response) => {
  const data = response.data;
  console.log(data.pet_update);
});
```

### Using `MarkPetAsFound`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, markPetAsFoundRef, MarkPetAsFoundVariables } from '@dataconnect/generated';

// The `MarkPetAsFound` mutation requires an argument of type `MarkPetAsFoundVariables`:
const markPetAsFoundVars: MarkPetAsFoundVariables = {
  petId: ..., 
  latitude: ..., // optional
  longitude: ..., // optional
};

// Call the `markPetAsFoundRef()` function to get a reference to the mutation.
const ref = markPetAsFoundRef(markPetAsFoundVars);
// Variables can be defined inline as well.
const ref = markPetAsFoundRef({ petId: ..., latitude: ..., longitude: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = markPetAsFoundRef(dataConnect, markPetAsFoundVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.pet_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.pet_update);
});
```

## MarkPetAsSafe
You can execute the `MarkPetAsSafe` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
markPetAsSafe(vars: MarkPetAsSafeVariables): MutationPromise<MarkPetAsSafeData, MarkPetAsSafeVariables>;

interface MarkPetAsSafeRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkPetAsSafeVariables): MutationRef<MarkPetAsSafeData, MarkPetAsSafeVariables>;
}
export const markPetAsSafeRef: MarkPetAsSafeRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
markPetAsSafe(dc: DataConnect, vars: MarkPetAsSafeVariables): MutationPromise<MarkPetAsSafeData, MarkPetAsSafeVariables>;

interface MarkPetAsSafeRef {
  ...
  (dc: DataConnect, vars: MarkPetAsSafeVariables): MutationRef<MarkPetAsSafeData, MarkPetAsSafeVariables>;
}
export const markPetAsSafeRef: MarkPetAsSafeRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the markPetAsSafeRef:
```typescript
const name = markPetAsSafeRef.operationName;
console.log(name);
```

### Variables
The `MarkPetAsSafe` mutation requires an argument of type `MarkPetAsSafeVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface MarkPetAsSafeVariables {
  petId: UUIDString;
}
```
### Return Type
Recall that executing the `MarkPetAsSafe` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `MarkPetAsSafeData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface MarkPetAsSafeData {
  pet_update?: Pet_Key | null;
}
```
### Using `MarkPetAsSafe`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, markPetAsSafe, MarkPetAsSafeVariables } from '@dataconnect/generated';

// The `MarkPetAsSafe` mutation requires an argument of type `MarkPetAsSafeVariables`:
const markPetAsSafeVars: MarkPetAsSafeVariables = {
  petId: ..., 
};

// Call the `markPetAsSafe()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await markPetAsSafe(markPetAsSafeVars);
// Variables can be defined inline as well.
const { data } = await markPetAsSafe({ petId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await markPetAsSafe(dataConnect, markPetAsSafeVars);

console.log(data.pet_update);

// Or, you can use the `Promise` API.
markPetAsSafe(markPetAsSafeVars).then((response) => {
  const data = response.data;
  console.log(data.pet_update);
});
```

### Using `MarkPetAsSafe`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, markPetAsSafeRef, MarkPetAsSafeVariables } from '@dataconnect/generated';

// The `MarkPetAsSafe` mutation requires an argument of type `MarkPetAsSafeVariables`:
const markPetAsSafeVars: MarkPetAsSafeVariables = {
  petId: ..., 
};

// Call the `markPetAsSafeRef()` function to get a reference to the mutation.
const ref = markPetAsSafeRef(markPetAsSafeVars);
// Variables can be defined inline as well.
const ref = markPetAsSafeRef({ petId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = markPetAsSafeRef(dataConnect, markPetAsSafeVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.pet_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.pet_update);
});
```

## DeletePet
You can execute the `DeletePet` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deletePet(vars: DeletePetVariables): MutationPromise<DeletePetData, DeletePetVariables>;

interface DeletePetRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeletePetVariables): MutationRef<DeletePetData, DeletePetVariables>;
}
export const deletePetRef: DeletePetRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deletePet(dc: DataConnect, vars: DeletePetVariables): MutationPromise<DeletePetData, DeletePetVariables>;

interface DeletePetRef {
  ...
  (dc: DataConnect, vars: DeletePetVariables): MutationRef<DeletePetData, DeletePetVariables>;
}
export const deletePetRef: DeletePetRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deletePetRef:
```typescript
const name = deletePetRef.operationName;
console.log(name);
```

### Variables
The `DeletePet` mutation requires an argument of type `DeletePetVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeletePetVariables {
  petId: UUIDString;
}
```
### Return Type
Recall that executing the `DeletePet` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeletePetData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeletePetData {
  pet_update?: Pet_Key | null;
}
```
### Using `DeletePet`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deletePet, DeletePetVariables } from '@dataconnect/generated';

// The `DeletePet` mutation requires an argument of type `DeletePetVariables`:
const deletePetVars: DeletePetVariables = {
  petId: ..., 
};

// Call the `deletePet()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deletePet(deletePetVars);
// Variables can be defined inline as well.
const { data } = await deletePet({ petId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deletePet(dataConnect, deletePetVars);

console.log(data.pet_update);

// Or, you can use the `Promise` API.
deletePet(deletePetVars).then((response) => {
  const data = response.data;
  console.log(data.pet_update);
});
```

### Using `DeletePet`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deletePetRef, DeletePetVariables } from '@dataconnect/generated';

// The `DeletePet` mutation requires an argument of type `DeletePetVariables`:
const deletePetVars: DeletePetVariables = {
  petId: ..., 
};

// Call the `deletePetRef()` function to get a reference to the mutation.
const ref = deletePetRef(deletePetVars);
// Variables can be defined inline as well.
const ref = deletePetRef({ petId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deletePetRef(dataConnect, deletePetVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.pet_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.pet_update);
});
```

## CreateSighting
You can execute the `CreateSighting` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createSighting(vars: CreateSightingVariables): MutationPromise<CreateSightingData, CreateSightingVariables>;

interface CreateSightingRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateSightingVariables): MutationRef<CreateSightingData, CreateSightingVariables>;
}
export const createSightingRef: CreateSightingRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createSighting(dc: DataConnect, vars: CreateSightingVariables): MutationPromise<CreateSightingData, CreateSightingVariables>;

interface CreateSightingRef {
  ...
  (dc: DataConnect, vars: CreateSightingVariables): MutationRef<CreateSightingData, CreateSightingVariables>;
}
export const createSightingRef: CreateSightingRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createSightingRef:
```typescript
const name = createSightingRef.operationName;
console.log(name);
```

### Variables
The `CreateSighting` mutation requires an argument of type `CreateSightingVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateSightingVariables {
  petId: UUIDString;
  message: string;
  latitude: number;
  longitude: number;
}
```
### Return Type
Recall that executing the `CreateSighting` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateSightingData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateSightingData {
  sighting_insert: Sighting_Key;
}
```
### Using `CreateSighting`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createSighting, CreateSightingVariables } from '@dataconnect/generated';

// The `CreateSighting` mutation requires an argument of type `CreateSightingVariables`:
const createSightingVars: CreateSightingVariables = {
  petId: ..., 
  message: ..., 
  latitude: ..., 
  longitude: ..., 
};

// Call the `createSighting()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createSighting(createSightingVars);
// Variables can be defined inline as well.
const { data } = await createSighting({ petId: ..., message: ..., latitude: ..., longitude: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createSighting(dataConnect, createSightingVars);

console.log(data.sighting_insert);

// Or, you can use the `Promise` API.
createSighting(createSightingVars).then((response) => {
  const data = response.data;
  console.log(data.sighting_insert);
});
```

### Using `CreateSighting`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createSightingRef, CreateSightingVariables } from '@dataconnect/generated';

// The `CreateSighting` mutation requires an argument of type `CreateSightingVariables`:
const createSightingVars: CreateSightingVariables = {
  petId: ..., 
  message: ..., 
  latitude: ..., 
  longitude: ..., 
};

// Call the `createSightingRef()` function to get a reference to the mutation.
const ref = createSightingRef(createSightingVars);
// Variables can be defined inline as well.
const ref = createSightingRef({ petId: ..., message: ..., latitude: ..., longitude: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createSightingRef(dataConnect, createSightingVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.sighting_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.sighting_insert);
});
```

## CreateReport
You can execute the `CreateReport` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createReport(vars: CreateReportVariables): MutationPromise<CreateReportData, CreateReportVariables>;

interface CreateReportRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateReportVariables): MutationRef<CreateReportData, CreateReportVariables>;
}
export const createReportRef: CreateReportRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createReport(dc: DataConnect, vars: CreateReportVariables): MutationPromise<CreateReportData, CreateReportVariables>;

interface CreateReportRef {
  ...
  (dc: DataConnect, vars: CreateReportVariables): MutationRef<CreateReportData, CreateReportVariables>;
}
export const createReportRef: CreateReportRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createReportRef:
```typescript
const name = createReportRef.operationName;
console.log(name);
```

### Variables
The `CreateReport` mutation requires an argument of type `CreateReportVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateReportVariables {
  petId: UUIDString;
  reason: string;
  message?: string | null;
}
```
### Return Type
Recall that executing the `CreateReport` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateReportData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateReportData {
  report_insert: Report_Key;
}
```
### Using `CreateReport`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createReport, CreateReportVariables } from '@dataconnect/generated';

// The `CreateReport` mutation requires an argument of type `CreateReportVariables`:
const createReportVars: CreateReportVariables = {
  petId: ..., 
  reason: ..., 
  message: ..., // optional
};

// Call the `createReport()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createReport(createReportVars);
// Variables can be defined inline as well.
const { data } = await createReport({ petId: ..., reason: ..., message: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createReport(dataConnect, createReportVars);

console.log(data.report_insert);

// Or, you can use the `Promise` API.
createReport(createReportVars).then((response) => {
  const data = response.data;
  console.log(data.report_insert);
});
```

### Using `CreateReport`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createReportRef, CreateReportVariables } from '@dataconnect/generated';

// The `CreateReport` mutation requires an argument of type `CreateReportVariables`:
const createReportVars: CreateReportVariables = {
  petId: ..., 
  reason: ..., 
  message: ..., // optional
};

// Call the `createReportRef()` function to get a reference to the mutation.
const ref = createReportRef(createReportVars);
// Variables can be defined inline as well.
const ref = createReportRef({ petId: ..., reason: ..., message: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createReportRef(dataConnect, createReportVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.report_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.report_insert);
});
```

## MarkNotificationAsRead
You can execute the `MarkNotificationAsRead` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
markNotificationAsRead(vars: MarkNotificationAsReadVariables): MutationPromise<MarkNotificationAsReadData, MarkNotificationAsReadVariables>;

interface MarkNotificationAsReadRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkNotificationAsReadVariables): MutationRef<MarkNotificationAsReadData, MarkNotificationAsReadVariables>;
}
export const markNotificationAsReadRef: MarkNotificationAsReadRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
markNotificationAsRead(dc: DataConnect, vars: MarkNotificationAsReadVariables): MutationPromise<MarkNotificationAsReadData, MarkNotificationAsReadVariables>;

interface MarkNotificationAsReadRef {
  ...
  (dc: DataConnect, vars: MarkNotificationAsReadVariables): MutationRef<MarkNotificationAsReadData, MarkNotificationAsReadVariables>;
}
export const markNotificationAsReadRef: MarkNotificationAsReadRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the markNotificationAsReadRef:
```typescript
const name = markNotificationAsReadRef.operationName;
console.log(name);
```

### Variables
The `MarkNotificationAsRead` mutation requires an argument of type `MarkNotificationAsReadVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface MarkNotificationAsReadVariables {
  notificationId: UUIDString;
}
```
### Return Type
Recall that executing the `MarkNotificationAsRead` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `MarkNotificationAsReadData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface MarkNotificationAsReadData {
  notification_update?: Notification_Key | null;
}
```
### Using `MarkNotificationAsRead`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, markNotificationAsRead, MarkNotificationAsReadVariables } from '@dataconnect/generated';

// The `MarkNotificationAsRead` mutation requires an argument of type `MarkNotificationAsReadVariables`:
const markNotificationAsReadVars: MarkNotificationAsReadVariables = {
  notificationId: ..., 
};

// Call the `markNotificationAsRead()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await markNotificationAsRead(markNotificationAsReadVars);
// Variables can be defined inline as well.
const { data } = await markNotificationAsRead({ notificationId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await markNotificationAsRead(dataConnect, markNotificationAsReadVars);

console.log(data.notification_update);

// Or, you can use the `Promise` API.
markNotificationAsRead(markNotificationAsReadVars).then((response) => {
  const data = response.data;
  console.log(data.notification_update);
});
```

### Using `MarkNotificationAsRead`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, markNotificationAsReadRef, MarkNotificationAsReadVariables } from '@dataconnect/generated';

// The `MarkNotificationAsRead` mutation requires an argument of type `MarkNotificationAsReadVariables`:
const markNotificationAsReadVars: MarkNotificationAsReadVariables = {
  notificationId: ..., 
};

// Call the `markNotificationAsReadRef()` function to get a reference to the mutation.
const ref = markNotificationAsReadRef(markNotificationAsReadVars);
// Variables can be defined inline as well.
const ref = markNotificationAsReadRef({ notificationId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = markNotificationAsReadRef(dataConnect, markNotificationAsReadVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.notification_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.notification_update);
});
```

## MarkAllNotificationsAsRead
You can execute the `MarkAllNotificationsAsRead` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
markAllNotificationsAsRead(vars: MarkAllNotificationsAsReadVariables): MutationPromise<MarkAllNotificationsAsReadData, MarkAllNotificationsAsReadVariables>;

interface MarkAllNotificationsAsReadRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkAllNotificationsAsReadVariables): MutationRef<MarkAllNotificationsAsReadData, MarkAllNotificationsAsReadVariables>;
}
export const markAllNotificationsAsReadRef: MarkAllNotificationsAsReadRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
markAllNotificationsAsRead(dc: DataConnect, vars: MarkAllNotificationsAsReadVariables): MutationPromise<MarkAllNotificationsAsReadData, MarkAllNotificationsAsReadVariables>;

interface MarkAllNotificationsAsReadRef {
  ...
  (dc: DataConnect, vars: MarkAllNotificationsAsReadVariables): MutationRef<MarkAllNotificationsAsReadData, MarkAllNotificationsAsReadVariables>;
}
export const markAllNotificationsAsReadRef: MarkAllNotificationsAsReadRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the markAllNotificationsAsReadRef:
```typescript
const name = markAllNotificationsAsReadRef.operationName;
console.log(name);
```

### Variables
The `MarkAllNotificationsAsRead` mutation requires an argument of type `MarkAllNotificationsAsReadVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface MarkAllNotificationsAsReadVariables {
  recipientId: string;
}
```
### Return Type
Recall that executing the `MarkAllNotificationsAsRead` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `MarkAllNotificationsAsReadData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface MarkAllNotificationsAsReadData {
  notification_updateMany: number;
}
```
### Using `MarkAllNotificationsAsRead`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, markAllNotificationsAsRead, MarkAllNotificationsAsReadVariables } from '@dataconnect/generated';

// The `MarkAllNotificationsAsRead` mutation requires an argument of type `MarkAllNotificationsAsReadVariables`:
const markAllNotificationsAsReadVars: MarkAllNotificationsAsReadVariables = {
  recipientId: ..., 
};

// Call the `markAllNotificationsAsRead()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await markAllNotificationsAsRead(markAllNotificationsAsReadVars);
// Variables can be defined inline as well.
const { data } = await markAllNotificationsAsRead({ recipientId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await markAllNotificationsAsRead(dataConnect, markAllNotificationsAsReadVars);

console.log(data.notification_updateMany);

// Or, you can use the `Promise` API.
markAllNotificationsAsRead(markAllNotificationsAsReadVars).then((response) => {
  const data = response.data;
  console.log(data.notification_updateMany);
});
```

### Using `MarkAllNotificationsAsRead`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, markAllNotificationsAsReadRef, MarkAllNotificationsAsReadVariables } from '@dataconnect/generated';

// The `MarkAllNotificationsAsRead` mutation requires an argument of type `MarkAllNotificationsAsReadVariables`:
const markAllNotificationsAsReadVars: MarkAllNotificationsAsReadVariables = {
  recipientId: ..., 
};

// Call the `markAllNotificationsAsReadRef()` function to get a reference to the mutation.
const ref = markAllNotificationsAsReadRef(markAllNotificationsAsReadVars);
// Variables can be defined inline as well.
const ref = markAllNotificationsAsReadRef({ recipientId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = markAllNotificationsAsReadRef(dataConnect, markAllNotificationsAsReadVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.notification_updateMany);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.notification_updateMany);
});
```

## CreateNotification
You can execute the `CreateNotification` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createNotification(vars: CreateNotificationVariables): MutationPromise<CreateNotificationData, CreateNotificationVariables>;

interface CreateNotificationRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateNotificationVariables): MutationRef<CreateNotificationData, CreateNotificationVariables>;
}
export const createNotificationRef: CreateNotificationRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createNotification(dc: DataConnect, vars: CreateNotificationVariables): MutationPromise<CreateNotificationData, CreateNotificationVariables>;

interface CreateNotificationRef {
  ...
  (dc: DataConnect, vars: CreateNotificationVariables): MutationRef<CreateNotificationData, CreateNotificationVariables>;
}
export const createNotificationRef: CreateNotificationRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createNotificationRef:
```typescript
const name = createNotificationRef.operationName;
console.log(name);
```

### Variables
The `CreateNotification` mutation requires an argument of type `CreateNotificationVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateNotificationVariables {
  recipientId: string;
  type: string;
  message: string;
  petId?: UUIDString | null;
}
```
### Return Type
Recall that executing the `CreateNotification` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateNotificationData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateNotificationData {
  notification_insert: Notification_Key;
}
```
### Using `CreateNotification`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createNotification, CreateNotificationVariables } from '@dataconnect/generated';

// The `CreateNotification` mutation requires an argument of type `CreateNotificationVariables`:
const createNotificationVars: CreateNotificationVariables = {
  recipientId: ..., 
  type: ..., 
  message: ..., 
  petId: ..., // optional
};

// Call the `createNotification()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createNotification(createNotificationVars);
// Variables can be defined inline as well.
const { data } = await createNotification({ recipientId: ..., type: ..., message: ..., petId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createNotification(dataConnect, createNotificationVars);

console.log(data.notification_insert);

// Or, you can use the `Promise` API.
createNotification(createNotificationVars).then((response) => {
  const data = response.data;
  console.log(data.notification_insert);
});
```

### Using `CreateNotification`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createNotificationRef, CreateNotificationVariables } from '@dataconnect/generated';

// The `CreateNotification` mutation requires an argument of type `CreateNotificationVariables`:
const createNotificationVars: CreateNotificationVariables = {
  recipientId: ..., 
  type: ..., 
  message: ..., 
  petId: ..., // optional
};

// Call the `createNotificationRef()` function to get a reference to the mutation.
const ref = createNotificationRef(createNotificationVars);
// Variables can be defined inline as well.
const ref = createNotificationRef({ recipientId: ..., type: ..., message: ..., petId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createNotificationRef(dataConnect, createNotificationVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.notification_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.notification_insert);
});
```

## UpdatePetReviewStatus
You can execute the `UpdatePetReviewStatus` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updatePetReviewStatus(vars: UpdatePetReviewStatusVariables): MutationPromise<UpdatePetReviewStatusData, UpdatePetReviewStatusVariables>;

interface UpdatePetReviewStatusRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdatePetReviewStatusVariables): MutationRef<UpdatePetReviewStatusData, UpdatePetReviewStatusVariables>;
}
export const updatePetReviewStatusRef: UpdatePetReviewStatusRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updatePetReviewStatus(dc: DataConnect, vars: UpdatePetReviewStatusVariables): MutationPromise<UpdatePetReviewStatusData, UpdatePetReviewStatusVariables>;

interface UpdatePetReviewStatusRef {
  ...
  (dc: DataConnect, vars: UpdatePetReviewStatusVariables): MutationRef<UpdatePetReviewStatusData, UpdatePetReviewStatusVariables>;
}
export const updatePetReviewStatusRef: UpdatePetReviewStatusRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updatePetReviewStatusRef:
```typescript
const name = updatePetReviewStatusRef.operationName;
console.log(name);
```

### Variables
The `UpdatePetReviewStatus` mutation requires an argument of type `UpdatePetReviewStatusVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdatePetReviewStatusVariables {
  petId: UUIDString;
  isUnderReview: boolean;
}
```
### Return Type
Recall that executing the `UpdatePetReviewStatus` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdatePetReviewStatusData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdatePetReviewStatusData {
  pet_update?: Pet_Key | null;
}
```
### Using `UpdatePetReviewStatus`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updatePetReviewStatus, UpdatePetReviewStatusVariables } from '@dataconnect/generated';

// The `UpdatePetReviewStatus` mutation requires an argument of type `UpdatePetReviewStatusVariables`:
const updatePetReviewStatusVars: UpdatePetReviewStatusVariables = {
  petId: ..., 
  isUnderReview: ..., 
};

// Call the `updatePetReviewStatus()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updatePetReviewStatus(updatePetReviewStatusVars);
// Variables can be defined inline as well.
const { data } = await updatePetReviewStatus({ petId: ..., isUnderReview: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updatePetReviewStatus(dataConnect, updatePetReviewStatusVars);

console.log(data.pet_update);

// Or, you can use the `Promise` API.
updatePetReviewStatus(updatePetReviewStatusVars).then((response) => {
  const data = response.data;
  console.log(data.pet_update);
});
```

### Using `UpdatePetReviewStatus`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updatePetReviewStatusRef, UpdatePetReviewStatusVariables } from '@dataconnect/generated';

// The `UpdatePetReviewStatus` mutation requires an argument of type `UpdatePetReviewStatusVariables`:
const updatePetReviewStatusVars: UpdatePetReviewStatusVariables = {
  petId: ..., 
  isUnderReview: ..., 
};

// Call the `updatePetReviewStatusRef()` function to get a reference to the mutation.
const ref = updatePetReviewStatusRef(updatePetReviewStatusVars);
// Variables can be defined inline as well.
const ref = updatePetReviewStatusRef({ petId: ..., isUnderReview: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updatePetReviewStatusRef(dataConnect, updatePetReviewStatusVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.pet_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.pet_update);
});
```

## UpdatePetReportCount
You can execute the `UpdatePetReportCount` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updatePetReportCount(vars: UpdatePetReportCountVariables): MutationPromise<UpdatePetReportCountData, UpdatePetReportCountVariables>;

interface UpdatePetReportCountRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdatePetReportCountVariables): MutationRef<UpdatePetReportCountData, UpdatePetReportCountVariables>;
}
export const updatePetReportCountRef: UpdatePetReportCountRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updatePetReportCount(dc: DataConnect, vars: UpdatePetReportCountVariables): MutationPromise<UpdatePetReportCountData, UpdatePetReportCountVariables>;

interface UpdatePetReportCountRef {
  ...
  (dc: DataConnect, vars: UpdatePetReportCountVariables): MutationRef<UpdatePetReportCountData, UpdatePetReportCountVariables>;
}
export const updatePetReportCountRef: UpdatePetReportCountRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updatePetReportCountRef:
```typescript
const name = updatePetReportCountRef.operationName;
console.log(name);
```

### Variables
The `UpdatePetReportCount` mutation requires an argument of type `UpdatePetReportCountVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdatePetReportCountVariables {
  petId: UUIDString;
  reportCount: number;
}
```
### Return Type
Recall that executing the `UpdatePetReportCount` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdatePetReportCountData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdatePetReportCountData {
  pet_update?: Pet_Key | null;
}
```
### Using `UpdatePetReportCount`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updatePetReportCount, UpdatePetReportCountVariables } from '@dataconnect/generated';

// The `UpdatePetReportCount` mutation requires an argument of type `UpdatePetReportCountVariables`:
const updatePetReportCountVars: UpdatePetReportCountVariables = {
  petId: ..., 
  reportCount: ..., 
};

// Call the `updatePetReportCount()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updatePetReportCount(updatePetReportCountVars);
// Variables can be defined inline as well.
const { data } = await updatePetReportCount({ petId: ..., reportCount: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updatePetReportCount(dataConnect, updatePetReportCountVars);

console.log(data.pet_update);

// Or, you can use the `Promise` API.
updatePetReportCount(updatePetReportCountVars).then((response) => {
  const data = response.data;
  console.log(data.pet_update);
});
```

### Using `UpdatePetReportCount`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updatePetReportCountRef, UpdatePetReportCountVariables } from '@dataconnect/generated';

// The `UpdatePetReportCount` mutation requires an argument of type `UpdatePetReportCountVariables`:
const updatePetReportCountVars: UpdatePetReportCountVariables = {
  petId: ..., 
  reportCount: ..., 
};

// Call the `updatePetReportCountRef()` function to get a reference to the mutation.
const ref = updatePetReportCountRef(updatePetReportCountVars);
// Variables can be defined inline as well.
const ref = updatePetReportCountRef({ petId: ..., reportCount: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updatePetReportCountRef(dataConnect, updatePetReportCountVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.pet_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.pet_update);
});
```

## ArchivePetByModerator
You can execute the `ArchivePetByModerator` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
archivePetByModerator(vars: ArchivePetByModeratorVariables): MutationPromise<ArchivePetByModeratorData, ArchivePetByModeratorVariables>;

interface ArchivePetByModeratorRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ArchivePetByModeratorVariables): MutationRef<ArchivePetByModeratorData, ArchivePetByModeratorVariables>;
}
export const archivePetByModeratorRef: ArchivePetByModeratorRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
archivePetByModerator(dc: DataConnect, vars: ArchivePetByModeratorVariables): MutationPromise<ArchivePetByModeratorData, ArchivePetByModeratorVariables>;

interface ArchivePetByModeratorRef {
  ...
  (dc: DataConnect, vars: ArchivePetByModeratorVariables): MutationRef<ArchivePetByModeratorData, ArchivePetByModeratorVariables>;
}
export const archivePetByModeratorRef: ArchivePetByModeratorRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the archivePetByModeratorRef:
```typescript
const name = archivePetByModeratorRef.operationName;
console.log(name);
```

### Variables
The `ArchivePetByModerator` mutation requires an argument of type `ArchivePetByModeratorVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ArchivePetByModeratorVariables {
  petId: UUIDString;
}
```
### Return Type
Recall that executing the `ArchivePetByModerator` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ArchivePetByModeratorData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ArchivePetByModeratorData {
  pet_update?: Pet_Key | null;
}
```
### Using `ArchivePetByModerator`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, archivePetByModerator, ArchivePetByModeratorVariables } from '@dataconnect/generated';

// The `ArchivePetByModerator` mutation requires an argument of type `ArchivePetByModeratorVariables`:
const archivePetByModeratorVars: ArchivePetByModeratorVariables = {
  petId: ..., 
};

// Call the `archivePetByModerator()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await archivePetByModerator(archivePetByModeratorVars);
// Variables can be defined inline as well.
const { data } = await archivePetByModerator({ petId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await archivePetByModerator(dataConnect, archivePetByModeratorVars);

console.log(data.pet_update);

// Or, you can use the `Promise` API.
archivePetByModerator(archivePetByModeratorVars).then((response) => {
  const data = response.data;
  console.log(data.pet_update);
});
```

### Using `ArchivePetByModerator`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, archivePetByModeratorRef, ArchivePetByModeratorVariables } from '@dataconnect/generated';

// The `ArchivePetByModerator` mutation requires an argument of type `ArchivePetByModeratorVariables`:
const archivePetByModeratorVars: ArchivePetByModeratorVariables = {
  petId: ..., 
};

// Call the `archivePetByModeratorRef()` function to get a reference to the mutation.
const ref = archivePetByModeratorRef(archivePetByModeratorVars);
// Variables can be defined inline as well.
const ref = archivePetByModeratorRef({ petId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = archivePetByModeratorRef(dataConnect, archivePetByModeratorVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.pet_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.pet_update);
});
```

## MarkUnderReviewNotificationSent
You can execute the `MarkUnderReviewNotificationSent` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
markUnderReviewNotificationSent(vars: MarkUnderReviewNotificationSentVariables): MutationPromise<MarkUnderReviewNotificationSentData, MarkUnderReviewNotificationSentVariables>;

interface MarkUnderReviewNotificationSentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkUnderReviewNotificationSentVariables): MutationRef<MarkUnderReviewNotificationSentData, MarkUnderReviewNotificationSentVariables>;
}
export const markUnderReviewNotificationSentRef: MarkUnderReviewNotificationSentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
markUnderReviewNotificationSent(dc: DataConnect, vars: MarkUnderReviewNotificationSentVariables): MutationPromise<MarkUnderReviewNotificationSentData, MarkUnderReviewNotificationSentVariables>;

interface MarkUnderReviewNotificationSentRef {
  ...
  (dc: DataConnect, vars: MarkUnderReviewNotificationSentVariables): MutationRef<MarkUnderReviewNotificationSentData, MarkUnderReviewNotificationSentVariables>;
}
export const markUnderReviewNotificationSentRef: MarkUnderReviewNotificationSentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the markUnderReviewNotificationSentRef:
```typescript
const name = markUnderReviewNotificationSentRef.operationName;
console.log(name);
```

### Variables
The `MarkUnderReviewNotificationSent` mutation requires an argument of type `MarkUnderReviewNotificationSentVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface MarkUnderReviewNotificationSentVariables {
  petId: UUIDString;
}
```
### Return Type
Recall that executing the `MarkUnderReviewNotificationSent` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `MarkUnderReviewNotificationSentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface MarkUnderReviewNotificationSentData {
  pet_update?: Pet_Key | null;
}
```
### Using `MarkUnderReviewNotificationSent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, markUnderReviewNotificationSent, MarkUnderReviewNotificationSentVariables } from '@dataconnect/generated';

// The `MarkUnderReviewNotificationSent` mutation requires an argument of type `MarkUnderReviewNotificationSentVariables`:
const markUnderReviewNotificationSentVars: MarkUnderReviewNotificationSentVariables = {
  petId: ..., 
};

// Call the `markUnderReviewNotificationSent()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await markUnderReviewNotificationSent(markUnderReviewNotificationSentVars);
// Variables can be defined inline as well.
const { data } = await markUnderReviewNotificationSent({ petId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await markUnderReviewNotificationSent(dataConnect, markUnderReviewNotificationSentVars);

console.log(data.pet_update);

// Or, you can use the `Promise` API.
markUnderReviewNotificationSent(markUnderReviewNotificationSentVars).then((response) => {
  const data = response.data;
  console.log(data.pet_update);
});
```

### Using `MarkUnderReviewNotificationSent`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, markUnderReviewNotificationSentRef, MarkUnderReviewNotificationSentVariables } from '@dataconnect/generated';

// The `MarkUnderReviewNotificationSent` mutation requires an argument of type `MarkUnderReviewNotificationSentVariables`:
const markUnderReviewNotificationSentVars: MarkUnderReviewNotificationSentVariables = {
  petId: ..., 
};

// Call the `markUnderReviewNotificationSentRef()` function to get a reference to the mutation.
const ref = markUnderReviewNotificationSentRef(markUnderReviewNotificationSentVars);
// Variables can be defined inline as well.
const ref = markUnderReviewNotificationSentRef({ petId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = markUnderReviewNotificationSentRef(dataConnect, markUnderReviewNotificationSentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.pet_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.pet_update);
});
```

## MarkArchivedNotificationSent
You can execute the `MarkArchivedNotificationSent` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
markArchivedNotificationSent(vars: MarkArchivedNotificationSentVariables): MutationPromise<MarkArchivedNotificationSentData, MarkArchivedNotificationSentVariables>;

interface MarkArchivedNotificationSentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkArchivedNotificationSentVariables): MutationRef<MarkArchivedNotificationSentData, MarkArchivedNotificationSentVariables>;
}
export const markArchivedNotificationSentRef: MarkArchivedNotificationSentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
markArchivedNotificationSent(dc: DataConnect, vars: MarkArchivedNotificationSentVariables): MutationPromise<MarkArchivedNotificationSentData, MarkArchivedNotificationSentVariables>;

interface MarkArchivedNotificationSentRef {
  ...
  (dc: DataConnect, vars: MarkArchivedNotificationSentVariables): MutationRef<MarkArchivedNotificationSentData, MarkArchivedNotificationSentVariables>;
}
export const markArchivedNotificationSentRef: MarkArchivedNotificationSentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the markArchivedNotificationSentRef:
```typescript
const name = markArchivedNotificationSentRef.operationName;
console.log(name);
```

### Variables
The `MarkArchivedNotificationSent` mutation requires an argument of type `MarkArchivedNotificationSentVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface MarkArchivedNotificationSentVariables {
  petId: UUIDString;
}
```
### Return Type
Recall that executing the `MarkArchivedNotificationSent` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `MarkArchivedNotificationSentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface MarkArchivedNotificationSentData {
  pet_update?: Pet_Key | null;
}
```
### Using `MarkArchivedNotificationSent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, markArchivedNotificationSent, MarkArchivedNotificationSentVariables } from '@dataconnect/generated';

// The `MarkArchivedNotificationSent` mutation requires an argument of type `MarkArchivedNotificationSentVariables`:
const markArchivedNotificationSentVars: MarkArchivedNotificationSentVariables = {
  petId: ..., 
};

// Call the `markArchivedNotificationSent()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await markArchivedNotificationSent(markArchivedNotificationSentVars);
// Variables can be defined inline as well.
const { data } = await markArchivedNotificationSent({ petId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await markArchivedNotificationSent(dataConnect, markArchivedNotificationSentVars);

console.log(data.pet_update);

// Or, you can use the `Promise` API.
markArchivedNotificationSent(markArchivedNotificationSentVars).then((response) => {
  const data = response.data;
  console.log(data.pet_update);
});
```

### Using `MarkArchivedNotificationSent`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, markArchivedNotificationSentRef, MarkArchivedNotificationSentVariables } from '@dataconnect/generated';

// The `MarkArchivedNotificationSent` mutation requires an argument of type `MarkArchivedNotificationSentVariables`:
const markArchivedNotificationSentVars: MarkArchivedNotificationSentVariables = {
  petId: ..., 
};

// Call the `markArchivedNotificationSentRef()` function to get a reference to the mutation.
const ref = markArchivedNotificationSentRef(markArchivedNotificationSentVars);
// Variables can be defined inline as well.
const ref = markArchivedNotificationSentRef({ petId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = markArchivedNotificationSentRef(dataConnect, markArchivedNotificationSentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.pet_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.pet_update);
});
```

## MarkRestoredNotificationSent
You can execute the `MarkRestoredNotificationSent` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
markRestoredNotificationSent(vars: MarkRestoredNotificationSentVariables): MutationPromise<MarkRestoredNotificationSentData, MarkRestoredNotificationSentVariables>;

interface MarkRestoredNotificationSentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkRestoredNotificationSentVariables): MutationRef<MarkRestoredNotificationSentData, MarkRestoredNotificationSentVariables>;
}
export const markRestoredNotificationSentRef: MarkRestoredNotificationSentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
markRestoredNotificationSent(dc: DataConnect, vars: MarkRestoredNotificationSentVariables): MutationPromise<MarkRestoredNotificationSentData, MarkRestoredNotificationSentVariables>;

interface MarkRestoredNotificationSentRef {
  ...
  (dc: DataConnect, vars: MarkRestoredNotificationSentVariables): MutationRef<MarkRestoredNotificationSentData, MarkRestoredNotificationSentVariables>;
}
export const markRestoredNotificationSentRef: MarkRestoredNotificationSentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the markRestoredNotificationSentRef:
```typescript
const name = markRestoredNotificationSentRef.operationName;
console.log(name);
```

### Variables
The `MarkRestoredNotificationSent` mutation requires an argument of type `MarkRestoredNotificationSentVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface MarkRestoredNotificationSentVariables {
  petId: UUIDString;
}
```
### Return Type
Recall that executing the `MarkRestoredNotificationSent` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `MarkRestoredNotificationSentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface MarkRestoredNotificationSentData {
  pet_update?: Pet_Key | null;
}
```
### Using `MarkRestoredNotificationSent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, markRestoredNotificationSent, MarkRestoredNotificationSentVariables } from '@dataconnect/generated';

// The `MarkRestoredNotificationSent` mutation requires an argument of type `MarkRestoredNotificationSentVariables`:
const markRestoredNotificationSentVars: MarkRestoredNotificationSentVariables = {
  petId: ..., 
};

// Call the `markRestoredNotificationSent()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await markRestoredNotificationSent(markRestoredNotificationSentVars);
// Variables can be defined inline as well.
const { data } = await markRestoredNotificationSent({ petId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await markRestoredNotificationSent(dataConnect, markRestoredNotificationSentVars);

console.log(data.pet_update);

// Or, you can use the `Promise` API.
markRestoredNotificationSent(markRestoredNotificationSentVars).then((response) => {
  const data = response.data;
  console.log(data.pet_update);
});
```

### Using `MarkRestoredNotificationSent`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, markRestoredNotificationSentRef, MarkRestoredNotificationSentVariables } from '@dataconnect/generated';

// The `MarkRestoredNotificationSent` mutation requires an argument of type `MarkRestoredNotificationSentVariables`:
const markRestoredNotificationSentVars: MarkRestoredNotificationSentVariables = {
  petId: ..., 
};

// Call the `markRestoredNotificationSentRef()` function to get a reference to the mutation.
const ref = markRestoredNotificationSentRef(markRestoredNotificationSentVars);
// Variables can be defined inline as well.
const ref = markRestoredNotificationSentRef({ petId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = markRestoredNotificationSentRef(dataConnect, markRestoredNotificationSentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.pet_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.pet_update);
});
```

## DeleteOldNotifications
You can execute the `DeleteOldNotifications` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteOldNotifications(vars: DeleteOldNotificationsVariables): MutationPromise<DeleteOldNotificationsData, DeleteOldNotificationsVariables>;

interface DeleteOldNotificationsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteOldNotificationsVariables): MutationRef<DeleteOldNotificationsData, DeleteOldNotificationsVariables>;
}
export const deleteOldNotificationsRef: DeleteOldNotificationsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteOldNotifications(dc: DataConnect, vars: DeleteOldNotificationsVariables): MutationPromise<DeleteOldNotificationsData, DeleteOldNotificationsVariables>;

interface DeleteOldNotificationsRef {
  ...
  (dc: DataConnect, vars: DeleteOldNotificationsVariables): MutationRef<DeleteOldNotificationsData, DeleteOldNotificationsVariables>;
}
export const deleteOldNotificationsRef: DeleteOldNotificationsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteOldNotificationsRef:
```typescript
const name = deleteOldNotificationsRef.operationName;
console.log(name);
```

### Variables
The `DeleteOldNotifications` mutation requires an argument of type `DeleteOldNotificationsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteOldNotificationsVariables {
  olderThan: TimestampString;
}
```
### Return Type
Recall that executing the `DeleteOldNotifications` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteOldNotificationsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteOldNotificationsData {
  notification_deleteMany: number;
}
```
### Using `DeleteOldNotifications`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteOldNotifications, DeleteOldNotificationsVariables } from '@dataconnect/generated';

// The `DeleteOldNotifications` mutation requires an argument of type `DeleteOldNotificationsVariables`:
const deleteOldNotificationsVars: DeleteOldNotificationsVariables = {
  olderThan: ..., 
};

// Call the `deleteOldNotifications()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteOldNotifications(deleteOldNotificationsVars);
// Variables can be defined inline as well.
const { data } = await deleteOldNotifications({ olderThan: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteOldNotifications(dataConnect, deleteOldNotificationsVars);

console.log(data.notification_deleteMany);

// Or, you can use the `Promise` API.
deleteOldNotifications(deleteOldNotificationsVars).then((response) => {
  const data = response.data;
  console.log(data.notification_deleteMany);
});
```

### Using `DeleteOldNotifications`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteOldNotificationsRef, DeleteOldNotificationsVariables } from '@dataconnect/generated';

// The `DeleteOldNotifications` mutation requires an argument of type `DeleteOldNotificationsVariables`:
const deleteOldNotificationsVars: DeleteOldNotificationsVariables = {
  olderThan: ..., 
};

// Call the `deleteOldNotificationsRef()` function to get a reference to the mutation.
const ref = deleteOldNotificationsRef(deleteOldNotificationsVars);
// Variables can be defined inline as well.
const ref = deleteOldNotificationsRef({ olderThan: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteOldNotificationsRef(dataConnect, deleteOldNotificationsVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.notification_deleteMany);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.notification_deleteMany);
});
```

## SoftDeletePet
You can execute the `SoftDeletePet` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
softDeletePet(vars: SoftDeletePetVariables): MutationPromise<SoftDeletePetData, SoftDeletePetVariables>;

interface SoftDeletePetRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: SoftDeletePetVariables): MutationRef<SoftDeletePetData, SoftDeletePetVariables>;
}
export const softDeletePetRef: SoftDeletePetRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
softDeletePet(dc: DataConnect, vars: SoftDeletePetVariables): MutationPromise<SoftDeletePetData, SoftDeletePetVariables>;

interface SoftDeletePetRef {
  ...
  (dc: DataConnect, vars: SoftDeletePetVariables): MutationRef<SoftDeletePetData, SoftDeletePetVariables>;
}
export const softDeletePetRef: SoftDeletePetRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the softDeletePetRef:
```typescript
const name = softDeletePetRef.operationName;
console.log(name);
```

### Variables
The `SoftDeletePet` mutation requires an argument of type `SoftDeletePetVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface SoftDeletePetVariables {
  petId: UUIDString;
}
```
### Return Type
Recall that executing the `SoftDeletePet` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `SoftDeletePetData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface SoftDeletePetData {
  pet_update?: Pet_Key | null;
}
```
### Using `SoftDeletePet`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, softDeletePet, SoftDeletePetVariables } from '@dataconnect/generated';

// The `SoftDeletePet` mutation requires an argument of type `SoftDeletePetVariables`:
const softDeletePetVars: SoftDeletePetVariables = {
  petId: ..., 
};

// Call the `softDeletePet()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await softDeletePet(softDeletePetVars);
// Variables can be defined inline as well.
const { data } = await softDeletePet({ petId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await softDeletePet(dataConnect, softDeletePetVars);

console.log(data.pet_update);

// Or, you can use the `Promise` API.
softDeletePet(softDeletePetVars).then((response) => {
  const data = response.data;
  console.log(data.pet_update);
});
```

### Using `SoftDeletePet`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, softDeletePetRef, SoftDeletePetVariables } from '@dataconnect/generated';

// The `SoftDeletePet` mutation requires an argument of type `SoftDeletePetVariables`:
const softDeletePetVars: SoftDeletePetVariables = {
  petId: ..., 
};

// Call the `softDeletePetRef()` function to get a reference to the mutation.
const ref = softDeletePetRef(softDeletePetVars);
// Variables can be defined inline as well.
const ref = softDeletePetRef({ petId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = softDeletePetRef(dataConnect, softDeletePetVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.pet_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.pet_update);
});
```

## ResolveReportAsRemoved
You can execute the `ResolveReportAsRemoved` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
resolveReportAsRemoved(vars: ResolveReportAsRemovedVariables): MutationPromise<ResolveReportAsRemovedData, ResolveReportAsRemovedVariables>;

interface ResolveReportAsRemovedRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ResolveReportAsRemovedVariables): MutationRef<ResolveReportAsRemovedData, ResolveReportAsRemovedVariables>;
}
export const resolveReportAsRemovedRef: ResolveReportAsRemovedRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
resolveReportAsRemoved(dc: DataConnect, vars: ResolveReportAsRemovedVariables): MutationPromise<ResolveReportAsRemovedData, ResolveReportAsRemovedVariables>;

interface ResolveReportAsRemovedRef {
  ...
  (dc: DataConnect, vars: ResolveReportAsRemovedVariables): MutationRef<ResolveReportAsRemovedData, ResolveReportAsRemovedVariables>;
}
export const resolveReportAsRemovedRef: ResolveReportAsRemovedRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the resolveReportAsRemovedRef:
```typescript
const name = resolveReportAsRemovedRef.operationName;
console.log(name);
```

### Variables
The `ResolveReportAsRemoved` mutation requires an argument of type `ResolveReportAsRemovedVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ResolveReportAsRemovedVariables {
  reportId: UUIDString;
  note?: string | null;
}
```
### Return Type
Recall that executing the `ResolveReportAsRemoved` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ResolveReportAsRemovedData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ResolveReportAsRemovedData {
  report_update?: Report_Key | null;
}
```
### Using `ResolveReportAsRemoved`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, resolveReportAsRemoved, ResolveReportAsRemovedVariables } from '@dataconnect/generated';

// The `ResolveReportAsRemoved` mutation requires an argument of type `ResolveReportAsRemovedVariables`:
const resolveReportAsRemovedVars: ResolveReportAsRemovedVariables = {
  reportId: ..., 
  note: ..., // optional
};

// Call the `resolveReportAsRemoved()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await resolveReportAsRemoved(resolveReportAsRemovedVars);
// Variables can be defined inline as well.
const { data } = await resolveReportAsRemoved({ reportId: ..., note: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await resolveReportAsRemoved(dataConnect, resolveReportAsRemovedVars);

console.log(data.report_update);

// Or, you can use the `Promise` API.
resolveReportAsRemoved(resolveReportAsRemovedVars).then((response) => {
  const data = response.data;
  console.log(data.report_update);
});
```

### Using `ResolveReportAsRemoved`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, resolveReportAsRemovedRef, ResolveReportAsRemovedVariables } from '@dataconnect/generated';

// The `ResolveReportAsRemoved` mutation requires an argument of type `ResolveReportAsRemovedVariables`:
const resolveReportAsRemovedVars: ResolveReportAsRemovedVariables = {
  reportId: ..., 
  note: ..., // optional
};

// Call the `resolveReportAsRemovedRef()` function to get a reference to the mutation.
const ref = resolveReportAsRemovedRef(resolveReportAsRemovedVars);
// Variables can be defined inline as well.
const ref = resolveReportAsRemovedRef({ reportId: ..., note: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = resolveReportAsRemovedRef(dataConnect, resolveReportAsRemovedVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.report_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.report_update);
});
```

## DismissReport
You can execute the `DismissReport` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
dismissReport(vars: DismissReportVariables): MutationPromise<DismissReportData, DismissReportVariables>;

interface DismissReportRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DismissReportVariables): MutationRef<DismissReportData, DismissReportVariables>;
}
export const dismissReportRef: DismissReportRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
dismissReport(dc: DataConnect, vars: DismissReportVariables): MutationPromise<DismissReportData, DismissReportVariables>;

interface DismissReportRef {
  ...
  (dc: DataConnect, vars: DismissReportVariables): MutationRef<DismissReportData, DismissReportVariables>;
}
export const dismissReportRef: DismissReportRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the dismissReportRef:
```typescript
const name = dismissReportRef.operationName;
console.log(name);
```

### Variables
The `DismissReport` mutation requires an argument of type `DismissReportVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DismissReportVariables {
  reportId: UUIDString;
}
```
### Return Type
Recall that executing the `DismissReport` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DismissReportData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DismissReportData {
  report_update?: Report_Key | null;
}
```
### Using `DismissReport`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, dismissReport, DismissReportVariables } from '@dataconnect/generated';

// The `DismissReport` mutation requires an argument of type `DismissReportVariables`:
const dismissReportVars: DismissReportVariables = {
  reportId: ..., 
};

// Call the `dismissReport()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await dismissReport(dismissReportVars);
// Variables can be defined inline as well.
const { data } = await dismissReport({ reportId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await dismissReport(dataConnect, dismissReportVars);

console.log(data.report_update);

// Or, you can use the `Promise` API.
dismissReport(dismissReportVars).then((response) => {
  const data = response.data;
  console.log(data.report_update);
});
```

### Using `DismissReport`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, dismissReportRef, DismissReportVariables } from '@dataconnect/generated';

// The `DismissReport` mutation requires an argument of type `DismissReportVariables`:
const dismissReportVars: DismissReportVariables = {
  reportId: ..., 
};

// Call the `dismissReportRef()` function to get a reference to the mutation.
const ref = dismissReportRef(dismissReportVars);
// Variables can be defined inline as well.
const ref = dismissReportRef({ reportId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = dismissReportRef(dataConnect, dismissReportVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.report_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.report_update);
});
```

## RestorePet
You can execute the `RestorePet` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
restorePet(vars: RestorePetVariables): MutationPromise<RestorePetData, RestorePetVariables>;

interface RestorePetRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: RestorePetVariables): MutationRef<RestorePetData, RestorePetVariables>;
}
export const restorePetRef: RestorePetRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
restorePet(dc: DataConnect, vars: RestorePetVariables): MutationPromise<RestorePetData, RestorePetVariables>;

interface RestorePetRef {
  ...
  (dc: DataConnect, vars: RestorePetVariables): MutationRef<RestorePetData, RestorePetVariables>;
}
export const restorePetRef: RestorePetRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the restorePetRef:
```typescript
const name = restorePetRef.operationName;
console.log(name);
```

### Variables
The `RestorePet` mutation requires an argument of type `RestorePetVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface RestorePetVariables {
  petId: UUIDString;
}
```
### Return Type
Recall that executing the `RestorePet` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `RestorePetData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface RestorePetData {
  pet_update?: Pet_Key | null;
}
```
### Using `RestorePet`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, restorePet, RestorePetVariables } from '@dataconnect/generated';

// The `RestorePet` mutation requires an argument of type `RestorePetVariables`:
const restorePetVars: RestorePetVariables = {
  petId: ..., 
};

// Call the `restorePet()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await restorePet(restorePetVars);
// Variables can be defined inline as well.
const { data } = await restorePet({ petId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await restorePet(dataConnect, restorePetVars);

console.log(data.pet_update);

// Or, you can use the `Promise` API.
restorePet(restorePetVars).then((response) => {
  const data = response.data;
  console.log(data.pet_update);
});
```

### Using `RestorePet`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, restorePetRef, RestorePetVariables } from '@dataconnect/generated';

// The `RestorePet` mutation requires an argument of type `RestorePetVariables`:
const restorePetVars: RestorePetVariables = {
  petId: ..., 
};

// Call the `restorePetRef()` function to get a reference to the mutation.
const ref = restorePetRef(restorePetVars);
// Variables can be defined inline as well.
const ref = restorePetRef({ petId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = restorePetRef(dataConnect, restorePetVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.pet_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.pet_update);
});
```

