# Generated Angular README
This README will guide you through the process of using the generated Angular SDK package for the connector `connector`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `JavaScript README`, you can find it at [`dataconnect-generated/README.md`](../README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

You can use this generated SDK by importing from the package `@dataconnect/generated/angular` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#angular).

# Table of Contents
- [**Overview**](#generated-angular-readme)
- [**TanStack Query Firebase & TanStack Angular Query**](#tanstack-query-firebase-tanstack-angular-query)
  - [*Package Installation*](#installing-tanstack-query-firebase-and-tanstack-angular-query-packages)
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

# TanStack Query Firebase & TanStack Angular Query
This SDK provides [Angular](https://angular.dev/) injectors generated specific to your application, for the operations found in the connector `connector`. These injectors are generated using [TanStack Query Firebase](https://react-query-firebase.invertase.dev/) by our partners at Invertase, a library built on top of [TanStack Angular Query v5](https://tanstack.com/query/v5/docs/framework/angular/overview) and [AngularFire](https://github.com/angular/angularfire/tree/main).

***You do not need to be familiar with Tanstack Query or Tanstack Query Firebase to use this SDK.*** However, you may find it useful to learn more about them, as they will empower you as a user of this Generated Angular SDK.

## Installing TanStack Query Firebase and TanStack Angular Query Packages
In order to use the Angular generated SDK, you must install `AngularFire` and select `Data Connect` during the setup.

You can install `AngularFire` using the [Angular CLI](https://angular.dev/installation#install-angular-cli). You can also follow the installation instructions from the [TanStack Query Firebase documentation](https://react-query-firebase.invertase.dev/angular#automatic-setup).

```bash
npm install -g @angular/cli
```
```bash
ng add @angular/fire
# select Data Connect during setup!
```

This should handle configuring your project to use TanStack Query. However, if you need to set up manually, please follow the [TanStack Query Firebase documentation](https://invertase.docs.page/tanstack-query-firebase/angular#usage).

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `connector`.

You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, edit your `main.ts` file and your `app/app.config.ts` file and update your `provideDataConnect` provider:
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#emulator-react-angular).

```javascript
... // other imports
// update your imports to include the function that connects to the emulator
import { getDataConnect, provideDataConnect, connectDataConnectEmulator } from '@angular/fire/data-connect';

// update the `provideDataConnect` provider to provide an instance of `DataConnect` which uses the emulator:
export const appConfig: ApplicationConfig = {
  providers: [
    ... // other providers
    // Firebase Data Connect providers
    ...
    provideDataConnect(() => {
      const dataConnect = getDataConnect(connectorConfig);
      connectDataConnectEmulator(dataConnect, 'localhost', 9399);
      return dataConnect;
    }),
  ],
};
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) using the injectors provided from your generated Angular SDK.

# Queries

The Angular generated SDK provides Query injectors that call [`injectDataConnectQuery`](https://react-query-firebase.invertase.dev/angular/data-connect/querying) from TanStack Query Firebase.

Calling these injectors will return a `CreateDataConnectQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and the most recent data returned by the Query, among other things. To learn more about these injectors and how to use them, see the [TanStack Query Firebase documentation](https://react-query-firebase.invertase.dev/angular/data-connect/querying).

TanStack Angular Query caches the results of your Queries, so using the same Query injector in multiple places in your application allows the entire application to automatically see updates to that Query's data.

Query injectors execute their Queries automatically when called, and periodically refresh, unless you change the `queryOptions` for the Query. To learn how to stop a Query from automatically executing, including how to make a query "lazy", see the [TanStack Angular Query documentation](https://tanstack.com/query/latest/docs/framework/angular/guides/disabling-queries).

To learn more about TanStack Angular Query's Queries, see the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/guides/queries).

## Using Query Injectors
Here's a general overview of how to use the generated Query injectors in your code:

- If the Query has no variables, the Query injector does not require arguments.
- If the Query has any required variables, the Query injector will require at least one argument: an object that contains all the required variables for the Query.
- If the Query has some required and some optional variables, only required variables are necessary in the variables argument object, and optional variables may be provided as well.
- If all of the Query's variables are optional, the Query injector does not require any arguments.
- The Angular generated SDK's Query injectors do not accept `DataConnect` instances as arguments.
- Query injector functions can be called with or without passing in an `options` argument, whose type is a function which returns an object. The type is generated alongside the operation's injector function in [dataconnect-generated/angular/index.d.ts](./index.d.ts). To learn more about the `options` argument, see the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/guides/query-options).
  - ***Special case:***  If the Query has all optional variables and you would like to provide an `options` argument to the Query injector without providing any variables, you must pass `undefined` where you would normally pass the Query's variables, and then may provide the `options` argument.

Below are examples of how to use the `connector` connector's generated Query injectors to execute each Query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#operations-react-angular).

## GetCurrentUser
You can execute the `GetCurrentUser` Query using the following Query injector, which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts):

```javascript
injectGetCurrentUser(options?: GetCurrentUserOptions, injector?: Injector): CreateDataConnectQueryResult<GetCurrentUserData, undefined>;
```

### Variables
The `GetCurrentUser` Query has no variables.
### Return Type
Recall that calling the `GetCurrentUser` Query injector returns a `CreateDataConnectQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `CreateDataConnectQueryResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectQueryResult.isPending()`, `CreateDataConnectQueryResult.isSuccess()`, and `CreateDataConnectQueryResult.isError()` functions.

To access the data returned by a Query, use the `CreateDataConnectQueryResult.data()` function. The data for the `GetCurrentUser` Query is of type `GetCurrentUserData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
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

To learn more about the `CreateDataConnectQueryResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectQuery) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectquery).

### Using `GetCurrentUser`'s Query injector

```javascript
... // other imports
import { connectorConfig } from '@dataconnect/generated';
import { injectGetCurrentUser, GetCurrentUserOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Query. -->
    @if (query.isPending()) {
      Loading...
    }
    @if (query.error()) {
      An error has occurred: {{ query.error() }}
    }
    <!-- If the Query is successful, you can access the data returned using
      the CreateDataConnectQueryResult.data() function. -->
    @if (query.data(); as data) {
      <!-- use your data to display something -->
            <div>Query successful!</div>
    }
  `,
})
export class MyComponent {
  // Since the execution of the query is eager, you don't have to call `execute` to "execute" the Query.
  // Call the Query injector function to get a `CreateDataConnectQueryResult` object which holds the state of your Query.
  query = injectGetCurrentUser();

  // You can also pass in an options function (not object) of type `GetCurrentUserOptions` to the Query injector function.
  options: GetCurrentUserOptions = () => {
    return {
      staleTime: 5 * 1000
    };
  };
  query = injectGetCurrentUser(this.options);
}
```

## GetMyPets
You can execute the `GetMyPets` Query using the following Query injector, which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts):

```javascript
injectGetMyPets(args: GetMyPetsArgs, options?: GetMyPetsOptions, injector?: Injector): CreateDataConnectQueryResult<GetMyPetsData, GetMyPetsVariables>;
```

### Variables
The `GetMyPets` Query requires an argument of type `GetMyPetsVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface GetMyPetsVariables {
  ownerId: string;
}
```
### Return Type
Recall that calling the `GetMyPets` Query injector returns a `CreateDataConnectQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `CreateDataConnectQueryResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectQueryResult.isPending()`, `CreateDataConnectQueryResult.isSuccess()`, and `CreateDataConnectQueryResult.isError()` functions.

To access the data returned by a Query, use the `CreateDataConnectQueryResult.data()` function. The data for the `GetMyPets` Query is of type `GetMyPetsData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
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

To learn more about the `CreateDataConnectQueryResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectQuery) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectquery).

### Using `GetMyPets`'s Query injector

```javascript
... // other imports
import { connectorConfig, GetMyPetsVariables } from '@dataconnect/generated';
import { injectGetMyPets, GetMyPetsOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Query. -->
    @if (query.isPending()) {
      Loading...
    }
    @if (query.error()) {
      An error has occurred: {{ query.error() }}
    }
    <!-- If the Query is successful, you can access the data returned using
      the CreateDataConnectQueryResult.data() function. -->
    @if (query.data(); as data) {
      <!-- use your data to display something -->
            <div>Query successful!</div>
    }
  `,
})
export class MyComponent {
  // The `GetMyPets` Query requires an argument of type `GetMyPetsVariables`:
  getMyPetsVars: GetMyPetsVariables = {
    ownerId: ..., 
  };

  // Since the execution of the query is eager, you don't have to call `execute` to "execute" the Query.
  // Call the Query injector function to get a `CreateDataConnectQueryResult` object which holds the state of your Query.
  query = injectGetMyPets(this.getMyPetsVars);
  // Variables can be defined inline as well.
  query = injectGetMyPets({ ownerId: ..., });

  // You can also pass in an options function (not object) of type `GetMyPetsOptions` to the Query injector function.
  options: GetMyPetsOptions = () => {
    return {
      staleTime: 5 * 1000
    };
  };
  query = injectGetMyPets(this.getMyPetsVars, this.options);
}
```

## GetPetById
You can execute the `GetPetById` Query using the following Query injector, which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts):

```javascript
injectGetPetById(args: GetPetByIdArgs, options?: GetPetByIdOptions, injector?: Injector): CreateDataConnectQueryResult<GetPetByIdData, GetPetByIdVariables>;
```

### Variables
The `GetPetById` Query requires an argument of type `GetPetByIdVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface GetPetByIdVariables {
  petId: UUIDString;
}
```
### Return Type
Recall that calling the `GetPetById` Query injector returns a `CreateDataConnectQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `CreateDataConnectQueryResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectQueryResult.isPending()`, `CreateDataConnectQueryResult.isSuccess()`, and `CreateDataConnectQueryResult.isError()` functions.

To access the data returned by a Query, use the `CreateDataConnectQueryResult.data()` function. The data for the `GetPetById` Query is of type `GetPetByIdData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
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

To learn more about the `CreateDataConnectQueryResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectQuery) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectquery).

### Using `GetPetById`'s Query injector

```javascript
... // other imports
import { connectorConfig, GetPetByIdVariables } from '@dataconnect/generated';
import { injectGetPetById, GetPetByIdOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Query. -->
    @if (query.isPending()) {
      Loading...
    }
    @if (query.error()) {
      An error has occurred: {{ query.error() }}
    }
    <!-- If the Query is successful, you can access the data returned using
      the CreateDataConnectQueryResult.data() function. -->
    @if (query.data(); as data) {
      <!-- use your data to display something -->
            <div>Query successful!</div>
    }
  `,
})
export class MyComponent {
  // The `GetPetById` Query requires an argument of type `GetPetByIdVariables`:
  getPetByIdVars: GetPetByIdVariables = {
    petId: ..., 
  };

  // Since the execution of the query is eager, you don't have to call `execute` to "execute" the Query.
  // Call the Query injector function to get a `CreateDataConnectQueryResult` object which holds the state of your Query.
  query = injectGetPetById(this.getPetByIdVars);
  // Variables can be defined inline as well.
  query = injectGetPetById({ petId: ..., });

  // You can also pass in an options function (not object) of type `GetPetByIdOptions` to the Query injector function.
  options: GetPetByIdOptions = () => {
    return {
      staleTime: 5 * 1000
    };
  };
  query = injectGetPetById(this.getPetByIdVars, this.options);
}
```

## GetPetByIdForOwner
You can execute the `GetPetByIdForOwner` Query using the following Query injector, which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts):

```javascript
injectGetPetByIdForOwner(args: GetPetByIdForOwnerArgs, options?: GetPetByIdForOwnerOptions, injector?: Injector): CreateDataConnectQueryResult<GetPetByIdForOwnerData, GetPetByIdForOwnerVariables>;
```

### Variables
The `GetPetByIdForOwner` Query requires an argument of type `GetPetByIdForOwnerVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface GetPetByIdForOwnerVariables {
  petId: UUIDString;
  ownerId: string;
}
```
### Return Type
Recall that calling the `GetPetByIdForOwner` Query injector returns a `CreateDataConnectQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `CreateDataConnectQueryResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectQueryResult.isPending()`, `CreateDataConnectQueryResult.isSuccess()`, and `CreateDataConnectQueryResult.isError()` functions.

To access the data returned by a Query, use the `CreateDataConnectQueryResult.data()` function. The data for the `GetPetByIdForOwner` Query is of type `GetPetByIdForOwnerData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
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

To learn more about the `CreateDataConnectQueryResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectQuery) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectquery).

### Using `GetPetByIdForOwner`'s Query injector

```javascript
... // other imports
import { connectorConfig, GetPetByIdForOwnerVariables } from '@dataconnect/generated';
import { injectGetPetByIdForOwner, GetPetByIdForOwnerOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Query. -->
    @if (query.isPending()) {
      Loading...
    }
    @if (query.error()) {
      An error has occurred: {{ query.error() }}
    }
    <!-- If the Query is successful, you can access the data returned using
      the CreateDataConnectQueryResult.data() function. -->
    @if (query.data(); as data) {
      <!-- use your data to display something -->
            <div>Query successful!</div>
    }
  `,
})
export class MyComponent {
  // The `GetPetByIdForOwner` Query requires an argument of type `GetPetByIdForOwnerVariables`:
  getPetByIdForOwnerVars: GetPetByIdForOwnerVariables = {
    petId: ..., 
    ownerId: ..., 
  };

  // Since the execution of the query is eager, you don't have to call `execute` to "execute" the Query.
  // Call the Query injector function to get a `CreateDataConnectQueryResult` object which holds the state of your Query.
  query = injectGetPetByIdForOwner(this.getPetByIdForOwnerVars);
  // Variables can be defined inline as well.
  query = injectGetPetByIdForOwner({ petId: ..., ownerId: ..., });

  // You can also pass in an options function (not object) of type `GetPetByIdForOwnerOptions` to the Query injector function.
  options: GetPetByIdForOwnerOptions = () => {
    return {
      staleTime: 5 * 1000
    };
  };
  query = injectGetPetByIdForOwner(this.getPetByIdForOwnerVars, this.options);
}
```

## GetAllPetsNearby
You can execute the `GetAllPetsNearby` Query using the following Query injector, which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts):

```javascript
injectGetAllPetsNearby(args: GetAllPetsNearbyArgs, options?: GetAllPetsNearbyOptions, injector?: Injector): CreateDataConnectQueryResult<GetAllPetsNearbyData, GetAllPetsNearbyVariables>;
```

### Variables
The `GetAllPetsNearby` Query requires an argument of type `GetAllPetsNearbyVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface GetAllPetsNearbyVariables {
  minLat: number;
  maxLat: number;
  minLng: number;
  maxLng: number;
}
```
### Return Type
Recall that calling the `GetAllPetsNearby` Query injector returns a `CreateDataConnectQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `CreateDataConnectQueryResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectQueryResult.isPending()`, `CreateDataConnectQueryResult.isSuccess()`, and `CreateDataConnectQueryResult.isError()` functions.

To access the data returned by a Query, use the `CreateDataConnectQueryResult.data()` function. The data for the `GetAllPetsNearby` Query is of type `GetAllPetsNearbyData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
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

To learn more about the `CreateDataConnectQueryResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectQuery) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectquery).

### Using `GetAllPetsNearby`'s Query injector

```javascript
... // other imports
import { connectorConfig, GetAllPetsNearbyVariables } from '@dataconnect/generated';
import { injectGetAllPetsNearby, GetAllPetsNearbyOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Query. -->
    @if (query.isPending()) {
      Loading...
    }
    @if (query.error()) {
      An error has occurred: {{ query.error() }}
    }
    <!-- If the Query is successful, you can access the data returned using
      the CreateDataConnectQueryResult.data() function. -->
    @if (query.data(); as data) {
      <!-- use your data to display something -->
            <div>Query successful!</div>
    }
  `,
})
export class MyComponent {
  // The `GetAllPetsNearby` Query requires an argument of type `GetAllPetsNearbyVariables`:
  getAllPetsNearbyVars: GetAllPetsNearbyVariables = {
    minLat: ..., 
    maxLat: ..., 
    minLng: ..., 
    maxLng: ..., 
  };

  // Since the execution of the query is eager, you don't have to call `execute` to "execute" the Query.
  // Call the Query injector function to get a `CreateDataConnectQueryResult` object which holds the state of your Query.
  query = injectGetAllPetsNearby(this.getAllPetsNearbyVars);
  // Variables can be defined inline as well.
  query = injectGetAllPetsNearby({ minLat: ..., maxLat: ..., minLng: ..., maxLng: ..., });

  // You can also pass in an options function (not object) of type `GetAllPetsNearbyOptions` to the Query injector function.
  options: GetAllPetsNearbyOptions = () => {
    return {
      staleTime: 5 * 1000
    };
  };
  query = injectGetAllPetsNearby(this.getAllPetsNearbyVars, this.options);
}
```

## GetMissingPetsNearby
You can execute the `GetMissingPetsNearby` Query using the following Query injector, which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts):

```javascript
injectGetMissingPetsNearby(args: GetMissingPetsNearbyArgs, options?: GetMissingPetsNearbyOptions, injector?: Injector): CreateDataConnectQueryResult<GetMissingPetsNearbyData, GetMissingPetsNearbyVariables>;
```

### Variables
The `GetMissingPetsNearby` Query requires an argument of type `GetMissingPetsNearbyVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface GetMissingPetsNearbyVariables {
  minLat: number;
  maxLat: number;
  minLng: number;
  maxLng: number;
}
```
### Return Type
Recall that calling the `GetMissingPetsNearby` Query injector returns a `CreateDataConnectQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `CreateDataConnectQueryResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectQueryResult.isPending()`, `CreateDataConnectQueryResult.isSuccess()`, and `CreateDataConnectQueryResult.isError()` functions.

To access the data returned by a Query, use the `CreateDataConnectQueryResult.data()` function. The data for the `GetMissingPetsNearby` Query is of type `GetMissingPetsNearbyData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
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

To learn more about the `CreateDataConnectQueryResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectQuery) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectquery).

### Using `GetMissingPetsNearby`'s Query injector

```javascript
... // other imports
import { connectorConfig, GetMissingPetsNearbyVariables } from '@dataconnect/generated';
import { injectGetMissingPetsNearby, GetMissingPetsNearbyOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Query. -->
    @if (query.isPending()) {
      Loading...
    }
    @if (query.error()) {
      An error has occurred: {{ query.error() }}
    }
    <!-- If the Query is successful, you can access the data returned using
      the CreateDataConnectQueryResult.data() function. -->
    @if (query.data(); as data) {
      <!-- use your data to display something -->
            <div>Query successful!</div>
    }
  `,
})
export class MyComponent {
  // The `GetMissingPetsNearby` Query requires an argument of type `GetMissingPetsNearbyVariables`:
  getMissingPetsNearbyVars: GetMissingPetsNearbyVariables = {
    minLat: ..., 
    maxLat: ..., 
    minLng: ..., 
    maxLng: ..., 
  };

  // Since the execution of the query is eager, you don't have to call `execute` to "execute" the Query.
  // Call the Query injector function to get a `CreateDataConnectQueryResult` object which holds the state of your Query.
  query = injectGetMissingPetsNearby(this.getMissingPetsNearbyVars);
  // Variables can be defined inline as well.
  query = injectGetMissingPetsNearby({ minLat: ..., maxLat: ..., minLng: ..., maxLng: ..., });

  // You can also pass in an options function (not object) of type `GetMissingPetsNearbyOptions` to the Query injector function.
  options: GetMissingPetsNearbyOptions = () => {
    return {
      staleTime: 5 * 1000
    };
  };
  query = injectGetMissingPetsNearby(this.getMissingPetsNearbyVars, this.options);
}
```

## GetSightingsByPet
You can execute the `GetSightingsByPet` Query using the following Query injector, which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts):

```javascript
injectGetSightingsByPet(args: GetSightingsByPetArgs, options?: GetSightingsByPetOptions, injector?: Injector): CreateDataConnectQueryResult<GetSightingsByPetData, GetSightingsByPetVariables>;
```

### Variables
The `GetSightingsByPet` Query requires an argument of type `GetSightingsByPetVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface GetSightingsByPetVariables {
  petId: UUIDString;
  missingSince?: TimestampString | null;
}
```
### Return Type
Recall that calling the `GetSightingsByPet` Query injector returns a `CreateDataConnectQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `CreateDataConnectQueryResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectQueryResult.isPending()`, `CreateDataConnectQueryResult.isSuccess()`, and `CreateDataConnectQueryResult.isError()` functions.

To access the data returned by a Query, use the `CreateDataConnectQueryResult.data()` function. The data for the `GetSightingsByPet` Query is of type `GetSightingsByPetData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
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

To learn more about the `CreateDataConnectQueryResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectQuery) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectquery).

### Using `GetSightingsByPet`'s Query injector

```javascript
... // other imports
import { connectorConfig, GetSightingsByPetVariables } from '@dataconnect/generated';
import { injectGetSightingsByPet, GetSightingsByPetOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Query. -->
    @if (query.isPending()) {
      Loading...
    }
    @if (query.error()) {
      An error has occurred: {{ query.error() }}
    }
    <!-- If the Query is successful, you can access the data returned using
      the CreateDataConnectQueryResult.data() function. -->
    @if (query.data(); as data) {
      <!-- use your data to display something -->
            <div>Query successful!</div>
    }
  `,
})
export class MyComponent {
  // The `GetSightingsByPet` Query requires an argument of type `GetSightingsByPetVariables`:
  getSightingsByPetVars: GetSightingsByPetVariables = {
    petId: ..., 
    missingSince: ..., // optional
  };

  // Since the execution of the query is eager, you don't have to call `execute` to "execute" the Query.
  // Call the Query injector function to get a `CreateDataConnectQueryResult` object which holds the state of your Query.
  query = injectGetSightingsByPet(this.getSightingsByPetVars);
  // Variables can be defined inline as well.
  query = injectGetSightingsByPet({ petId: ..., missingSince: ..., });

  // You can also pass in an options function (not object) of type `GetSightingsByPetOptions` to the Query injector function.
  options: GetSightingsByPetOptions = () => {
    return {
      staleTime: 5 * 1000
    };
  };
  query = injectGetSightingsByPet(this.getSightingsByPetVars, this.options);
}
```

## GetMyNotifications
You can execute the `GetMyNotifications` Query using the following Query injector, which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts):

```javascript
injectGetMyNotifications(args: GetMyNotificationsArgs, options?: GetMyNotificationsOptions, injector?: Injector): CreateDataConnectQueryResult<GetMyNotificationsData, GetMyNotificationsVariables>;
```

### Variables
The `GetMyNotifications` Query requires an argument of type `GetMyNotificationsVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface GetMyNotificationsVariables {
  recipientId: string;
}
```
### Return Type
Recall that calling the `GetMyNotifications` Query injector returns a `CreateDataConnectQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `CreateDataConnectQueryResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectQueryResult.isPending()`, `CreateDataConnectQueryResult.isSuccess()`, and `CreateDataConnectQueryResult.isError()` functions.

To access the data returned by a Query, use the `CreateDataConnectQueryResult.data()` function. The data for the `GetMyNotifications` Query is of type `GetMyNotificationsData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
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

To learn more about the `CreateDataConnectQueryResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectQuery) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectquery).

### Using `GetMyNotifications`'s Query injector

```javascript
... // other imports
import { connectorConfig, GetMyNotificationsVariables } from '@dataconnect/generated';
import { injectGetMyNotifications, GetMyNotificationsOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Query. -->
    @if (query.isPending()) {
      Loading...
    }
    @if (query.error()) {
      An error has occurred: {{ query.error() }}
    }
    <!-- If the Query is successful, you can access the data returned using
      the CreateDataConnectQueryResult.data() function. -->
    @if (query.data(); as data) {
      <!-- use your data to display something -->
            <div>Query successful!</div>
    }
  `,
})
export class MyComponent {
  // The `GetMyNotifications` Query requires an argument of type `GetMyNotificationsVariables`:
  getMyNotificationsVars: GetMyNotificationsVariables = {
    recipientId: ..., 
  };

  // Since the execution of the query is eager, you don't have to call `execute` to "execute" the Query.
  // Call the Query injector function to get a `CreateDataConnectQueryResult` object which holds the state of your Query.
  query = injectGetMyNotifications(this.getMyNotificationsVars);
  // Variables can be defined inline as well.
  query = injectGetMyNotifications({ recipientId: ..., });

  // You can also pass in an options function (not object) of type `GetMyNotificationsOptions` to the Query injector function.
  options: GetMyNotificationsOptions = () => {
    return {
      staleTime: 5 * 1000
    };
  };
  query = injectGetMyNotifications(this.getMyNotificationsVars, this.options);
}
```

## GetUnreadNotificationsCount
You can execute the `GetUnreadNotificationsCount` Query using the following Query injector, which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts):

```javascript
injectGetUnreadNotificationsCount(args: GetUnreadNotificationsCountArgs, options?: GetUnreadNotificationsCountOptions, injector?: Injector): CreateDataConnectQueryResult<GetUnreadNotificationsCountData, GetUnreadNotificationsCountVariables>;
```

### Variables
The `GetUnreadNotificationsCount` Query requires an argument of type `GetUnreadNotificationsCountVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface GetUnreadNotificationsCountVariables {
  recipientId: string;
}
```
### Return Type
Recall that calling the `GetUnreadNotificationsCount` Query injector returns a `CreateDataConnectQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `CreateDataConnectQueryResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectQueryResult.isPending()`, `CreateDataConnectQueryResult.isSuccess()`, and `CreateDataConnectQueryResult.isError()` functions.

To access the data returned by a Query, use the `CreateDataConnectQueryResult.data()` function. The data for the `GetUnreadNotificationsCount` Query is of type `GetUnreadNotificationsCountData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface GetUnreadNotificationsCountData {
  notifications: ({
    id: UUIDString;
  } & Notification_Key)[];
}
```

To learn more about the `CreateDataConnectQueryResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectQuery) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectquery).

### Using `GetUnreadNotificationsCount`'s Query injector

```javascript
... // other imports
import { connectorConfig, GetUnreadNotificationsCountVariables } from '@dataconnect/generated';
import { injectGetUnreadNotificationsCount, GetUnreadNotificationsCountOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Query. -->
    @if (query.isPending()) {
      Loading...
    }
    @if (query.error()) {
      An error has occurred: {{ query.error() }}
    }
    <!-- If the Query is successful, you can access the data returned using
      the CreateDataConnectQueryResult.data() function. -->
    @if (query.data(); as data) {
      <!-- use your data to display something -->
            <div>Query successful!</div>
    }
  `,
})
export class MyComponent {
  // The `GetUnreadNotificationsCount` Query requires an argument of type `GetUnreadNotificationsCountVariables`:
  getUnreadNotificationsCountVars: GetUnreadNotificationsCountVariables = {
    recipientId: ..., 
  };

  // Since the execution of the query is eager, you don't have to call `execute` to "execute" the Query.
  // Call the Query injector function to get a `CreateDataConnectQueryResult` object which holds the state of your Query.
  query = injectGetUnreadNotificationsCount(this.getUnreadNotificationsCountVars);
  // Variables can be defined inline as well.
  query = injectGetUnreadNotificationsCount({ recipientId: ..., });

  // You can also pass in an options function (not object) of type `GetUnreadNotificationsCountOptions` to the Query injector function.
  options: GetUnreadNotificationsCountOptions = () => {
    return {
      staleTime: 5 * 1000
    };
  };
  query = injectGetUnreadNotificationsCount(this.getUnreadNotificationsCountVars, this.options);
}
```

## GetOldNotifications
You can execute the `GetOldNotifications` Query using the following Query injector, which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts):

```javascript
injectGetOldNotifications(args: GetOldNotificationsArgs, options?: GetOldNotificationsOptions, injector?: Injector): CreateDataConnectQueryResult<GetOldNotificationsData, GetOldNotificationsVariables>;
```

### Variables
The `GetOldNotifications` Query requires an argument of type `GetOldNotificationsVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface GetOldNotificationsVariables {
  olderThan: TimestampString;
}
```
### Return Type
Recall that calling the `GetOldNotifications` Query injector returns a `CreateDataConnectQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `CreateDataConnectQueryResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectQueryResult.isPending()`, `CreateDataConnectQueryResult.isSuccess()`, and `CreateDataConnectQueryResult.isError()` functions.

To access the data returned by a Query, use the `CreateDataConnectQueryResult.data()` function. The data for the `GetOldNotifications` Query is of type `GetOldNotificationsData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface GetOldNotificationsData {
  notifications: ({
    id: UUIDString;
    recipientId: string;
  } & Notification_Key)[];
}
```

To learn more about the `CreateDataConnectQueryResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectQuery) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectquery).

### Using `GetOldNotifications`'s Query injector

```javascript
... // other imports
import { connectorConfig, GetOldNotificationsVariables } from '@dataconnect/generated';
import { injectGetOldNotifications, GetOldNotificationsOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Query. -->
    @if (query.isPending()) {
      Loading...
    }
    @if (query.error()) {
      An error has occurred: {{ query.error() }}
    }
    <!-- If the Query is successful, you can access the data returned using
      the CreateDataConnectQueryResult.data() function. -->
    @if (query.data(); as data) {
      <!-- use your data to display something -->
            <div>Query successful!</div>
    }
  `,
})
export class MyComponent {
  // The `GetOldNotifications` Query requires an argument of type `GetOldNotificationsVariables`:
  getOldNotificationsVars: GetOldNotificationsVariables = {
    olderThan: ..., 
  };

  // Since the execution of the query is eager, you don't have to call `execute` to "execute" the Query.
  // Call the Query injector function to get a `CreateDataConnectQueryResult` object which holds the state of your Query.
  query = injectGetOldNotifications(this.getOldNotificationsVars);
  // Variables can be defined inline as well.
  query = injectGetOldNotifications({ olderThan: ..., });

  // You can also pass in an options function (not object) of type `GetOldNotificationsOptions` to the Query injector function.
  options: GetOldNotificationsOptions = () => {
    return {
      staleTime: 5 * 1000
    };
  };
  query = injectGetOldNotifications(this.getOldNotificationsVars, this.options);
}
```

## GetPendingReports
You can execute the `GetPendingReports` Query using the following Query injector, which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts):

```javascript
injectGetPendingReports(options?: GetPendingReportsOptions, injector?: Injector): CreateDataConnectQueryResult<GetPendingReportsData, undefined>;
```

### Variables
The `GetPendingReports` Query has no variables.
### Return Type
Recall that calling the `GetPendingReports` Query injector returns a `CreateDataConnectQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `CreateDataConnectQueryResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectQueryResult.isPending()`, `CreateDataConnectQueryResult.isSuccess()`, and `CreateDataConnectQueryResult.isError()` functions.

To access the data returned by a Query, use the `CreateDataConnectQueryResult.data()` function. The data for the `GetPendingReports` Query is of type `GetPendingReportsData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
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

To learn more about the `CreateDataConnectQueryResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectQuery) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectquery).

### Using `GetPendingReports`'s Query injector

```javascript
... // other imports
import { connectorConfig } from '@dataconnect/generated';
import { injectGetPendingReports, GetPendingReportsOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Query. -->
    @if (query.isPending()) {
      Loading...
    }
    @if (query.error()) {
      An error has occurred: {{ query.error() }}
    }
    <!-- If the Query is successful, you can access the data returned using
      the CreateDataConnectQueryResult.data() function. -->
    @if (query.data(); as data) {
      <!-- use your data to display something -->
            <div>Query successful!</div>
    }
  `,
})
export class MyComponent {
  // Since the execution of the query is eager, you don't have to call `execute` to "execute" the Query.
  // Call the Query injector function to get a `CreateDataConnectQueryResult` object which holds the state of your Query.
  query = injectGetPendingReports();

  // You can also pass in an options function (not object) of type `GetPendingReportsOptions` to the Query injector function.
  options: GetPendingReportsOptions = () => {
    return {
      staleTime: 5 * 1000
    };
  };
  query = injectGetPendingReports(this.options);
}
```

## GetPetsUnderReview
You can execute the `GetPetsUnderReview` Query using the following Query injector, which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts):

```javascript
injectGetPetsUnderReview(options?: GetPetsUnderReviewOptions, injector?: Injector): CreateDataConnectQueryResult<GetPetsUnderReviewData, undefined>;
```

### Variables
The `GetPetsUnderReview` Query has no variables.
### Return Type
Recall that calling the `GetPetsUnderReview` Query injector returns a `CreateDataConnectQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `CreateDataConnectQueryResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectQueryResult.isPending()`, `CreateDataConnectQueryResult.isSuccess()`, and `CreateDataConnectQueryResult.isError()` functions.

To access the data returned by a Query, use the `CreateDataConnectQueryResult.data()` function. The data for the `GetPetsUnderReview` Query is of type `GetPetsUnderReviewData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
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

To learn more about the `CreateDataConnectQueryResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectQuery) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectquery).

### Using `GetPetsUnderReview`'s Query injector

```javascript
... // other imports
import { connectorConfig } from '@dataconnect/generated';
import { injectGetPetsUnderReview, GetPetsUnderReviewOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Query. -->
    @if (query.isPending()) {
      Loading...
    }
    @if (query.error()) {
      An error has occurred: {{ query.error() }}
    }
    <!-- If the Query is successful, you can access the data returned using
      the CreateDataConnectQueryResult.data() function. -->
    @if (query.data(); as data) {
      <!-- use your data to display something -->
            <div>Query successful!</div>
    }
  `,
})
export class MyComponent {
  // Since the execution of the query is eager, you don't have to call `execute` to "execute" the Query.
  // Call the Query injector function to get a `CreateDataConnectQueryResult` object which holds the state of your Query.
  query = injectGetPetsUnderReview();

  // You can also pass in an options function (not object) of type `GetPetsUnderReviewOptions` to the Query injector function.
  options: GetPetsUnderReviewOptions = () => {
    return {
      staleTime: 5 * 1000
    };
  };
  query = injectGetPetsUnderReview(this.options);
}
```

## GetArchivedPets
You can execute the `GetArchivedPets` Query using the following Query injector, which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts):

```javascript
injectGetArchivedPets(options?: GetArchivedPetsOptions, injector?: Injector): CreateDataConnectQueryResult<GetArchivedPetsData, undefined>;
```

### Variables
The `GetArchivedPets` Query has no variables.
### Return Type
Recall that calling the `GetArchivedPets` Query injector returns a `CreateDataConnectQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `CreateDataConnectQueryResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectQueryResult.isPending()`, `CreateDataConnectQueryResult.isSuccess()`, and `CreateDataConnectQueryResult.isError()` functions.

To access the data returned by a Query, use the `CreateDataConnectQueryResult.data()` function. The data for the `GetArchivedPets` Query is of type `GetArchivedPetsData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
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

To learn more about the `CreateDataConnectQueryResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectQuery) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectquery).

### Using `GetArchivedPets`'s Query injector

```javascript
... // other imports
import { connectorConfig } from '@dataconnect/generated';
import { injectGetArchivedPets, GetArchivedPetsOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Query. -->
    @if (query.isPending()) {
      Loading...
    }
    @if (query.error()) {
      An error has occurred: {{ query.error() }}
    }
    <!-- If the Query is successful, you can access the data returned using
      the CreateDataConnectQueryResult.data() function. -->
    @if (query.data(); as data) {
      <!-- use your data to display something -->
            <div>Query successful!</div>
    }
  `,
})
export class MyComponent {
  // Since the execution of the query is eager, you don't have to call `execute` to "execute" the Query.
  // Call the Query injector function to get a `CreateDataConnectQueryResult` object which holds the state of your Query.
  query = injectGetArchivedPets();

  // You can also pass in an options function (not object) of type `GetArchivedPetsOptions` to the Query injector function.
  options: GetArchivedPetsOptions = () => {
    return {
      staleTime: 5 * 1000
    };
  };
  query = injectGetArchivedPets(this.options);
}
```

## GetAllActivePets
You can execute the `GetAllActivePets` Query using the following Query injector, which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts):

```javascript
injectGetAllActivePets(options?: GetAllActivePetsOptions, injector?: Injector): CreateDataConnectQueryResult<GetAllActivePetsData, undefined>;
```

### Variables
The `GetAllActivePets` Query has no variables.
### Return Type
Recall that calling the `GetAllActivePets` Query injector returns a `CreateDataConnectQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `CreateDataConnectQueryResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectQueryResult.isPending()`, `CreateDataConnectQueryResult.isSuccess()`, and `CreateDataConnectQueryResult.isError()` functions.

To access the data returned by a Query, use the `CreateDataConnectQueryResult.data()` function. The data for the `GetAllActivePets` Query is of type `GetAllActivePetsData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface GetAllActivePetsData {
  pets: ({
    id: UUIDString;
    imagesUrl: string[];
  } & Pet_Key)[];
}
```

To learn more about the `CreateDataConnectQueryResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectQuery) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectquery).

### Using `GetAllActivePets`'s Query injector

```javascript
... // other imports
import { connectorConfig } from '@dataconnect/generated';
import { injectGetAllActivePets, GetAllActivePetsOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Query. -->
    @if (query.isPending()) {
      Loading...
    }
    @if (query.error()) {
      An error has occurred: {{ query.error() }}
    }
    <!-- If the Query is successful, you can access the data returned using
      the CreateDataConnectQueryResult.data() function. -->
    @if (query.data(); as data) {
      <!-- use your data to display something -->
            <div>Query successful!</div>
    }
  `,
})
export class MyComponent {
  // Since the execution of the query is eager, you don't have to call `execute` to "execute" the Query.
  // Call the Query injector function to get a `CreateDataConnectQueryResult` object which holds the state of your Query.
  query = injectGetAllActivePets();

  // You can also pass in an options function (not object) of type `GetAllActivePetsOptions` to the Query injector function.
  options: GetAllActivePetsOptions = () => {
    return {
      staleTime: 5 * 1000
    };
  };
  query = injectGetAllActivePets(this.options);
}
```

## GetRecentSightings
You can execute the `GetRecentSightings` Query using the following Query injector, which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts):

```javascript
injectGetRecentSightings(args: GetRecentSightingsArgs, options?: GetRecentSightingsOptions, injector?: Injector): CreateDataConnectQueryResult<GetRecentSightingsData, GetRecentSightingsVariables>;
```

### Variables
The `GetRecentSightings` Query requires an argument of type `GetRecentSightingsVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface GetRecentSightingsVariables {
  since: TimestampString;
}
```
### Return Type
Recall that calling the `GetRecentSightings` Query injector returns a `CreateDataConnectQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `CreateDataConnectQueryResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectQueryResult.isPending()`, `CreateDataConnectQueryResult.isSuccess()`, and `CreateDataConnectQueryResult.isError()` functions.

To access the data returned by a Query, use the `CreateDataConnectQueryResult.data()` function. The data for the `GetRecentSightings` Query is of type `GetRecentSightingsData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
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

To learn more about the `CreateDataConnectQueryResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectQuery) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectquery).

### Using `GetRecentSightings`'s Query injector

```javascript
... // other imports
import { connectorConfig, GetRecentSightingsVariables } from '@dataconnect/generated';
import { injectGetRecentSightings, GetRecentSightingsOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Query. -->
    @if (query.isPending()) {
      Loading...
    }
    @if (query.error()) {
      An error has occurred: {{ query.error() }}
    }
    <!-- If the Query is successful, you can access the data returned using
      the CreateDataConnectQueryResult.data() function. -->
    @if (query.data(); as data) {
      <!-- use your data to display something -->
            <div>Query successful!</div>
    }
  `,
})
export class MyComponent {
  // The `GetRecentSightings` Query requires an argument of type `GetRecentSightingsVariables`:
  getRecentSightingsVars: GetRecentSightingsVariables = {
    since: ..., 
  };

  // Since the execution of the query is eager, you don't have to call `execute` to "execute" the Query.
  // Call the Query injector function to get a `CreateDataConnectQueryResult` object which holds the state of your Query.
  query = injectGetRecentSightings(this.getRecentSightingsVars);
  // Variables can be defined inline as well.
  query = injectGetRecentSightings({ since: ..., });

  // You can also pass in an options function (not object) of type `GetRecentSightingsOptions` to the Query injector function.
  options: GetRecentSightingsOptions = () => {
    return {
      staleTime: 5 * 1000
    };
  };
  query = injectGetRecentSightings(this.getRecentSightingsVars, this.options);
}
```

## GetPetsWithHighReportCount
You can execute the `GetPetsWithHighReportCount` Query using the following Query injector, which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts):

```javascript
injectGetPetsWithHighReportCount(args: GetPetsWithHighReportCountArgs, options?: GetPetsWithHighReportCountOptions, injector?: Injector): CreateDataConnectQueryResult<GetPetsWithHighReportCountData, GetPetsWithHighReportCountVariables>;
```

### Variables
The `GetPetsWithHighReportCount` Query requires an argument of type `GetPetsWithHighReportCountVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface GetPetsWithHighReportCountVariables {
  threshold: number;
}
```
### Return Type
Recall that calling the `GetPetsWithHighReportCount` Query injector returns a `CreateDataConnectQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `CreateDataConnectQueryResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectQueryResult.isPending()`, `CreateDataConnectQueryResult.isSuccess()`, and `CreateDataConnectQueryResult.isError()` functions.

To access the data returned by a Query, use the `CreateDataConnectQueryResult.data()` function. The data for the `GetPetsWithHighReportCount` Query is of type `GetPetsWithHighReportCountData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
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

To learn more about the `CreateDataConnectQueryResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectQuery) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectquery).

### Using `GetPetsWithHighReportCount`'s Query injector

```javascript
... // other imports
import { connectorConfig, GetPetsWithHighReportCountVariables } from '@dataconnect/generated';
import { injectGetPetsWithHighReportCount, GetPetsWithHighReportCountOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Query. -->
    @if (query.isPending()) {
      Loading...
    }
    @if (query.error()) {
      An error has occurred: {{ query.error() }}
    }
    <!-- If the Query is successful, you can access the data returned using
      the CreateDataConnectQueryResult.data() function. -->
    @if (query.data(); as data) {
      <!-- use your data to display something -->
            <div>Query successful!</div>
    }
  `,
})
export class MyComponent {
  // The `GetPetsWithHighReportCount` Query requires an argument of type `GetPetsWithHighReportCountVariables`:
  getPetsWithHighReportCountVars: GetPetsWithHighReportCountVariables = {
    threshold: ..., 
  };

  // Since the execution of the query is eager, you don't have to call `execute` to "execute" the Query.
  // Call the Query injector function to get a `CreateDataConnectQueryResult` object which holds the state of your Query.
  query = injectGetPetsWithHighReportCount(this.getPetsWithHighReportCountVars);
  // Variables can be defined inline as well.
  query = injectGetPetsWithHighReportCount({ threshold: ..., });

  // You can also pass in an options function (not object) of type `GetPetsWithHighReportCountOptions` to the Query injector function.
  options: GetPetsWithHighReportCountOptions = () => {
    return {
      staleTime: 5 * 1000
    };
  };
  query = injectGetPetsWithHighReportCount(this.getPetsWithHighReportCountVars, this.options);
}
```

## GetSightingForNotification
You can execute the `GetSightingForNotification` Query using the following Query injector, which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts):

```javascript
injectGetSightingForNotification(args: GetSightingForNotificationArgs, options?: GetSightingForNotificationOptions, injector?: Injector): CreateDataConnectQueryResult<GetSightingForNotificationData, GetSightingForNotificationVariables>;
```

### Variables
The `GetSightingForNotification` Query requires an argument of type `GetSightingForNotificationVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface GetSightingForNotificationVariables {
  sightingId: UUIDString;
}
```
### Return Type
Recall that calling the `GetSightingForNotification` Query injector returns a `CreateDataConnectQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `CreateDataConnectQueryResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectQueryResult.isPending()`, `CreateDataConnectQueryResult.isSuccess()`, and `CreateDataConnectQueryResult.isError()` functions.

To access the data returned by a Query, use the `CreateDataConnectQueryResult.data()` function. The data for the `GetSightingForNotification` Query is of type `GetSightingForNotificationData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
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

To learn more about the `CreateDataConnectQueryResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectQuery) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectquery).

### Using `GetSightingForNotification`'s Query injector

```javascript
... // other imports
import { connectorConfig, GetSightingForNotificationVariables } from '@dataconnect/generated';
import { injectGetSightingForNotification, GetSightingForNotificationOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Query. -->
    @if (query.isPending()) {
      Loading...
    }
    @if (query.error()) {
      An error has occurred: {{ query.error() }}
    }
    <!-- If the Query is successful, you can access the data returned using
      the CreateDataConnectQueryResult.data() function. -->
    @if (query.data(); as data) {
      <!-- use your data to display something -->
            <div>Query successful!</div>
    }
  `,
})
export class MyComponent {
  // The `GetSightingForNotification` Query requires an argument of type `GetSightingForNotificationVariables`:
  getSightingForNotificationVars: GetSightingForNotificationVariables = {
    sightingId: ..., 
  };

  // Since the execution of the query is eager, you don't have to call `execute` to "execute" the Query.
  // Call the Query injector function to get a `CreateDataConnectQueryResult` object which holds the state of your Query.
  query = injectGetSightingForNotification(this.getSightingForNotificationVars);
  // Variables can be defined inline as well.
  query = injectGetSightingForNotification({ sightingId: ..., });

  // You can also pass in an options function (not object) of type `GetSightingForNotificationOptions` to the Query injector function.
  options: GetSightingForNotificationOptions = () => {
    return {
      staleTime: 5 * 1000
    };
  };
  query = injectGetSightingForNotification(this.getSightingForNotificationVars, this.options);
}
```

## GetPetReportCount
You can execute the `GetPetReportCount` Query using the following Query injector, which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts):

```javascript
injectGetPetReportCount(args: GetPetReportCountArgs, options?: GetPetReportCountOptions, injector?: Injector): CreateDataConnectQueryResult<GetPetReportCountData, GetPetReportCountVariables>;
```

### Variables
The `GetPetReportCount` Query requires an argument of type `GetPetReportCountVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface GetPetReportCountVariables {
  petId: UUIDString;
}
```
### Return Type
Recall that calling the `GetPetReportCount` Query injector returns a `CreateDataConnectQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `CreateDataConnectQueryResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectQueryResult.isPending()`, `CreateDataConnectQueryResult.isSuccess()`, and `CreateDataConnectQueryResult.isError()` functions.

To access the data returned by a Query, use the `CreateDataConnectQueryResult.data()` function. The data for the `GetPetReportCount` Query is of type `GetPetReportCountData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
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

To learn more about the `CreateDataConnectQueryResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectQuery) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectquery).

### Using `GetPetReportCount`'s Query injector

```javascript
... // other imports
import { connectorConfig, GetPetReportCountVariables } from '@dataconnect/generated';
import { injectGetPetReportCount, GetPetReportCountOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Query. -->
    @if (query.isPending()) {
      Loading...
    }
    @if (query.error()) {
      An error has occurred: {{ query.error() }}
    }
    <!-- If the Query is successful, you can access the data returned using
      the CreateDataConnectQueryResult.data() function. -->
    @if (query.data(); as data) {
      <!-- use your data to display something -->
            <div>Query successful!</div>
    }
  `,
})
export class MyComponent {
  // The `GetPetReportCount` Query requires an argument of type `GetPetReportCountVariables`:
  getPetReportCountVars: GetPetReportCountVariables = {
    petId: ..., 
  };

  // Since the execution of the query is eager, you don't have to call `execute` to "execute" the Query.
  // Call the Query injector function to get a `CreateDataConnectQueryResult` object which holds the state of your Query.
  query = injectGetPetReportCount(this.getPetReportCountVars);
  // Variables can be defined inline as well.
  query = injectGetPetReportCount({ petId: ..., });

  // You can also pass in an options function (not object) of type `GetPetReportCountOptions` to the Query injector function.
  options: GetPetReportCountOptions = () => {
    return {
      staleTime: 5 * 1000
    };
  };
  query = injectGetPetReportCount(this.getPetReportCountVars, this.options);
}
```

## GetPetForBackend
You can execute the `GetPetForBackend` Query using the following Query injector, which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts):

```javascript
injectGetPetForBackend(args: GetPetForBackendArgs, options?: GetPetForBackendOptions, injector?: Injector): CreateDataConnectQueryResult<GetPetForBackendData, GetPetForBackendVariables>;
```

### Variables
The `GetPetForBackend` Query requires an argument of type `GetPetForBackendVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface GetPetForBackendVariables {
  petId: UUIDString;
}
```
### Return Type
Recall that calling the `GetPetForBackend` Query injector returns a `CreateDataConnectQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `CreateDataConnectQueryResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectQueryResult.isPending()`, `CreateDataConnectQueryResult.isSuccess()`, and `CreateDataConnectQueryResult.isError()` functions.

To access the data returned by a Query, use the `CreateDataConnectQueryResult.data()` function. The data for the `GetPetForBackend` Query is of type `GetPetForBackendData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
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

To learn more about the `CreateDataConnectQueryResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectQuery) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectquery).

### Using `GetPetForBackend`'s Query injector

```javascript
... // other imports
import { connectorConfig, GetPetForBackendVariables } from '@dataconnect/generated';
import { injectGetPetForBackend, GetPetForBackendOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Query. -->
    @if (query.isPending()) {
      Loading...
    }
    @if (query.error()) {
      An error has occurred: {{ query.error() }}
    }
    <!-- If the Query is successful, you can access the data returned using
      the CreateDataConnectQueryResult.data() function. -->
    @if (query.data(); as data) {
      <!-- use your data to display something -->
            <div>Query successful!</div>
    }
  `,
})
export class MyComponent {
  // The `GetPetForBackend` Query requires an argument of type `GetPetForBackendVariables`:
  getPetForBackendVars: GetPetForBackendVariables = {
    petId: ..., 
  };

  // Since the execution of the query is eager, you don't have to call `execute` to "execute" the Query.
  // Call the Query injector function to get a `CreateDataConnectQueryResult` object which holds the state of your Query.
  query = injectGetPetForBackend(this.getPetForBackendVars);
  // Variables can be defined inline as well.
  query = injectGetPetForBackend({ petId: ..., });

  // You can also pass in an options function (not object) of type `GetPetForBackendOptions` to the Query injector function.
  options: GetPetForBackendOptions = () => {
    return {
      staleTime: 5 * 1000
    };
  };
  query = injectGetPetForBackend(this.getPetForBackendVars, this.options);
}
```

## GetUserForBackend
You can execute the `GetUserForBackend` Query using the following Query injector, which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts):

```javascript
injectGetUserForBackend(args: GetUserForBackendArgs, options?: GetUserForBackendOptions, injector?: Injector): CreateDataConnectQueryResult<GetUserForBackendData, GetUserForBackendVariables>;
```

### Variables
The `GetUserForBackend` Query requires an argument of type `GetUserForBackendVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface GetUserForBackendVariables {
  userId: string;
}
```
### Return Type
Recall that calling the `GetUserForBackend` Query injector returns a `CreateDataConnectQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `CreateDataConnectQueryResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectQueryResult.isPending()`, `CreateDataConnectQueryResult.isSuccess()`, and `CreateDataConnectQueryResult.isError()` functions.

To access the data returned by a Query, use the `CreateDataConnectQueryResult.data()` function. The data for the `GetUserForBackend` Query is of type `GetUserForBackendData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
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

To learn more about the `CreateDataConnectQueryResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectQuery) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectquery).

### Using `GetUserForBackend`'s Query injector

```javascript
... // other imports
import { connectorConfig, GetUserForBackendVariables } from '@dataconnect/generated';
import { injectGetUserForBackend, GetUserForBackendOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Query. -->
    @if (query.isPending()) {
      Loading...
    }
    @if (query.error()) {
      An error has occurred: {{ query.error() }}
    }
    <!-- If the Query is successful, you can access the data returned using
      the CreateDataConnectQueryResult.data() function. -->
    @if (query.data(); as data) {
      <!-- use your data to display something -->
            <div>Query successful!</div>
    }
  `,
})
export class MyComponent {
  // The `GetUserForBackend` Query requires an argument of type `GetUserForBackendVariables`:
  getUserForBackendVars: GetUserForBackendVariables = {
    userId: ..., 
  };

  // Since the execution of the query is eager, you don't have to call `execute` to "execute" the Query.
  // Call the Query injector function to get a `CreateDataConnectQueryResult` object which holds the state of your Query.
  query = injectGetUserForBackend(this.getUserForBackendVars);
  // Variables can be defined inline as well.
  query = injectGetUserForBackend({ userId: ..., });

  // You can also pass in an options function (not object) of type `GetUserForBackendOptions` to the Query injector function.
  options: GetUserForBackendOptions = () => {
    return {
      staleTime: 5 * 1000
    };
  };
  query = injectGetUserForBackend(this.getUserForBackendVars, this.options);
}
```

# Mutations

The Angular generated SDK provides Mutations injectors that call [`injectDataConnectMutation`](https://react-query-firebase.invertase.dev/angular/data-connect/mutations) from TanStack Query Firebase.

Calling these injectors will return a `CreateDataConnectMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, and the most recent data returned by the Mutation, among other things. To learn more about these injectors and how to use them, see the [TanStack Query Firebase documentation](https://react-query-firebase.invertase.dev/angular/data-connect/mutations).

Mutation injectors do not execute their Mutations automatically when called. Rather, after calling the Mutation injector and getting a `CreateDataConnectMutationResult` object, you must call the `CreateDataConnectMutationResult.mutate()` function to execute the Mutation.

To learn more about TanStack Angular Query's Mutations, see the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/guides/mutations).

## Using Mutation Injectors
Here's a general overview of how to use the generated Mutation injectors in your code:

- Mutation injectors are not called with the arguments to the Mutation. Instead, arguments are passed to `CreateDataConnectMutationResult.mutate()`.
- If the Mutation has no variables, the `mutate()` function does not require arguments.
- If the Mutation has any required variables, the `mutate()` function will require at least one argument: an object that contains all the required variables for the Mutation.
- If the Mutation has some required and some optional variables, only required variables are necessary in the variables argument object, and optional variables may be provided as well.
- If all of the Mutation's variables are optional, the Mutation injector does not require any arguments.
- The Angular generated SDK's Mutation injectors do not accept `DataConnect` instances as arguments.
- Mutation injector functions can be called with or without passing in an `options` argument, whose type is a function which returns an object. The type is generated alongside the operation's injector function in [dataconnect-generated/angular/index.d.ts](./index.d.ts). The type is generated alongside the operation's injector function. To learn more about the `options` argument, see the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/guides/mutations#mutation-side-effects).
  - `CreateDataConnectMutationResult.mutate()` also accepts an `options` argument. It's type is not a function which returns an object, but the object itself.
  - ***Special case:*** If the Mutation has no arguments (or all optional arguments and you wish to provide none), and you want to pass `options` to `CreateDataConnectMutationResult.mutate()`, you must pass `undefined` where you would normally pass the Mutation's arguments, and then may provide the options argument.

Below are examples of how to use the `connector` connector's generated Mutation injectors to execute each Mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#operations-react-angular).

## UpsertUser
You can execute the `UpsertUser` Mutation using the `CreateDataConnectMutationResult` object returned by the following Mutation injector (which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts)):
```javascript
injectUpsertUser(options?: UpsertUserOptions, injector?: Injector): CreateDataConnectMutationResult<UpsertUserData, UpsertUserVariables, UpsertUserVariables>;
```

### Variables
The `UpsertUser` Mutation requires an argument of type `UpsertUserVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface UpsertUserVariables {
  email: string;
  username: string;
}
```
### Return Type
Recall that calling the `UpsertUser` Mutation injector returns a `CreateDataConnectMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `CreateDataConnectMutationResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectMutationResult.isPending()`, `CreateDataConnectMutationResult.isSuccess()`, and `CreateDataConnectMutationResult.isError()` functions.

To execute the Mutation, call `CreateDataConnectMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation. 

To access the data returned by a Mutation, use the `CreateDataConnectMutationResult.data()` function. The data for the `UpsertUser` Mutation is of type `UpsertUserData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface UpsertUserData {
  user_upsert: User_Key;
}
```

You can also call `CreateDataConnectMutationResult.mutateAsync()`, which executes the Mutation and returns a promise with the data returned from the Mutation. To learn more, see the [TanStack Angular Query documentation](https://tanstack.com/query/latest/docs/framework/angular/guides/mutations#promises).

To learn more about the `CreateDataConnectMutationResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectMutation) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectmutation).

### Using `UpsertUser`'s Mutation injector

```javascript
... // other imports
import { connectorConfig, UpsertUserVariables } from '@dataconnect/generated';
import { injectUpsertUser, UpsertUserOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Mutation. -->
    @if (mutation.isPending()) {
      Loading...
    }
    @if (mutation.error()) {
      An error has occurred: {{ mutation.error() }}
    }
    <!-- If the Mutation is successful, you can access the data returned using
      the CreateDataConnectMutationResult.data() function. -->
    @if (mutation.data(); as data) {
      <!-- Use your data to display something -->
      <div>Mutation successful!</div>
    }
    <!-- Let's create a button that executes our mutation when clicked. -->
    <button
      (disabled)="mutation.isPending()"
      (click)="executeMutation()"
    >
      {{ mutation.isPending() ? 'Pending...' : 'Mutate!' }}
    </button>
  `,
})
export class MyComponent {
  // Call the Mutation injector function to get a `CreateDataConnectMutationResult` object which holds the state of your Mutation.
  mutation = injectUpsertUser();

  // You can also pass in a `UpsertUserOptions` function (not object) to the Mutation injector function.
  options: UpsertUserOptions = () => {
    return {
      onSuccess: () => { console.log('Mutation succeeded!'); }
    };
  };
  mutation = injectUpsertUser(this.options);

  // After calling the Mutation injector function, you must call `CreateDataConnectMutationResult.mutate()` to execute the Mutation.
  executeMutation() {
    // The `UpsertUser` Mutation requires an argument of type `UpsertUserVariables`:
    const upsertUserVars: UpsertUserVariables = {
      email: ..., 
      username: ..., 
    };
    this.mutation.mutate(upsertUserVars);
    // Variables can be defined inline as well.
    this.mutation.mutate({ email: ..., username: ..., });

    // You can call `CreateDataConnectMutationResult.mutateAsync()` to execute the Mutation and return a promise with the data returned from the Mutation.
    this.mutation.mutateAsync(upsertUserVars);

    // You can also pass in a `UpsertUserOptions` object (not function) to `CreateDataConnectMutationResult.mutate()`.
    this.mutation.mutate(upsertUserVars, this.options());
  }
}
```

## UpdateUserFcmTokens
You can execute the `UpdateUserFcmTokens` Mutation using the `CreateDataConnectMutationResult` object returned by the following Mutation injector (which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts)):
```javascript
injectUpdateUserFcmTokens(options?: UpdateUserFcmTokensOptions, injector?: Injector): CreateDataConnectMutationResult<UpdateUserFcmTokensData, UpdateUserFcmTokensVariables, UpdateUserFcmTokensVariables>;
```

### Variables
The `UpdateUserFcmTokens` Mutation requires an argument of type `UpdateUserFcmTokensVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface UpdateUserFcmTokensVariables {
  fcmTokens: string[];
}
```
### Return Type
Recall that calling the `UpdateUserFcmTokens` Mutation injector returns a `CreateDataConnectMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `CreateDataConnectMutationResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectMutationResult.isPending()`, `CreateDataConnectMutationResult.isSuccess()`, and `CreateDataConnectMutationResult.isError()` functions.

To execute the Mutation, call `CreateDataConnectMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation. 

To access the data returned by a Mutation, use the `CreateDataConnectMutationResult.data()` function. The data for the `UpdateUserFcmTokens` Mutation is of type `UpdateUserFcmTokensData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface UpdateUserFcmTokensData {
  user_update?: User_Key | null;
}
```

You can also call `CreateDataConnectMutationResult.mutateAsync()`, which executes the Mutation and returns a promise with the data returned from the Mutation. To learn more, see the [TanStack Angular Query documentation](https://tanstack.com/query/latest/docs/framework/angular/guides/mutations#promises).

To learn more about the `CreateDataConnectMutationResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectMutation) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectmutation).

### Using `UpdateUserFcmTokens`'s Mutation injector

```javascript
... // other imports
import { connectorConfig, UpdateUserFcmTokensVariables } from '@dataconnect/generated';
import { injectUpdateUserFcmTokens, UpdateUserFcmTokensOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Mutation. -->
    @if (mutation.isPending()) {
      Loading...
    }
    @if (mutation.error()) {
      An error has occurred: {{ mutation.error() }}
    }
    <!-- If the Mutation is successful, you can access the data returned using
      the CreateDataConnectMutationResult.data() function. -->
    @if (mutation.data(); as data) {
      <!-- Use your data to display something -->
      <div>Mutation successful!</div>
    }
    <!-- Let's create a button that executes our mutation when clicked. -->
    <button
      (disabled)="mutation.isPending()"
      (click)="executeMutation()"
    >
      {{ mutation.isPending() ? 'Pending...' : 'Mutate!' }}
    </button>
  `,
})
export class MyComponent {
  // Call the Mutation injector function to get a `CreateDataConnectMutationResult` object which holds the state of your Mutation.
  mutation = injectUpdateUserFcmTokens();

  // You can also pass in a `UpdateUserFcmTokensOptions` function (not object) to the Mutation injector function.
  options: UpdateUserFcmTokensOptions = () => {
    return {
      onSuccess: () => { console.log('Mutation succeeded!'); }
    };
  };
  mutation = injectUpdateUserFcmTokens(this.options);

  // After calling the Mutation injector function, you must call `CreateDataConnectMutationResult.mutate()` to execute the Mutation.
  executeMutation() {
    // The `UpdateUserFcmTokens` Mutation requires an argument of type `UpdateUserFcmTokensVariables`:
    const updateUserFcmTokensVars: UpdateUserFcmTokensVariables = {
      fcmTokens: ..., 
    };
    this.mutation.mutate(updateUserFcmTokensVars);
    // Variables can be defined inline as well.
    this.mutation.mutate({ fcmTokens: ..., });

    // You can call `CreateDataConnectMutationResult.mutateAsync()` to execute the Mutation and return a promise with the data returned from the Mutation.
    this.mutation.mutateAsync(updateUserFcmTokensVars);

    // You can also pass in a `UpdateUserFcmTokensOptions` object (not function) to `CreateDataConnectMutationResult.mutate()`.
    this.mutation.mutate(updateUserFcmTokensVars, this.options());
  }
}
```

## CreatePet
You can execute the `CreatePet` Mutation using the `CreateDataConnectMutationResult` object returned by the following Mutation injector (which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts)):
```javascript
injectCreatePet(options?: CreatePetOptions, injector?: Injector): CreateDataConnectMutationResult<CreatePetData, CreatePetVariables, CreatePetVariables>;
```

### Variables
The `CreatePet` Mutation requires an argument of type `CreatePetVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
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
Recall that calling the `CreatePet` Mutation injector returns a `CreateDataConnectMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `CreateDataConnectMutationResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectMutationResult.isPending()`, `CreateDataConnectMutationResult.isSuccess()`, and `CreateDataConnectMutationResult.isError()` functions.

To execute the Mutation, call `CreateDataConnectMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation. 

To access the data returned by a Mutation, use the `CreateDataConnectMutationResult.data()` function. The data for the `CreatePet` Mutation is of type `CreatePetData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface CreatePetData {
  pet_insert: Pet_Key;
}
```

You can also call `CreateDataConnectMutationResult.mutateAsync()`, which executes the Mutation and returns a promise with the data returned from the Mutation. To learn more, see the [TanStack Angular Query documentation](https://tanstack.com/query/latest/docs/framework/angular/guides/mutations#promises).

To learn more about the `CreateDataConnectMutationResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectMutation) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectmutation).

### Using `CreatePet`'s Mutation injector

```javascript
... // other imports
import { connectorConfig, CreatePetVariables } from '@dataconnect/generated';
import { injectCreatePet, CreatePetOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Mutation. -->
    @if (mutation.isPending()) {
      Loading...
    }
    @if (mutation.error()) {
      An error has occurred: {{ mutation.error() }}
    }
    <!-- If the Mutation is successful, you can access the data returned using
      the CreateDataConnectMutationResult.data() function. -->
    @if (mutation.data(); as data) {
      <!-- Use your data to display something -->
      <div>Mutation successful!</div>
    }
    <!-- Let's create a button that executes our mutation when clicked. -->
    <button
      (disabled)="mutation.isPending()"
      (click)="executeMutation()"
    >
      {{ mutation.isPending() ? 'Pending...' : 'Mutate!' }}
    </button>
  `,
})
export class MyComponent {
  // Call the Mutation injector function to get a `CreateDataConnectMutationResult` object which holds the state of your Mutation.
  mutation = injectCreatePet();

  // You can also pass in a `CreatePetOptions` function (not object) to the Mutation injector function.
  options: CreatePetOptions = () => {
    return {
      onSuccess: () => { console.log('Mutation succeeded!'); }
    };
  };
  mutation = injectCreatePet(this.options);

  // After calling the Mutation injector function, you must call `CreateDataConnectMutationResult.mutate()` to execute the Mutation.
  executeMutation() {
    // The `CreatePet` Mutation requires an argument of type `CreatePetVariables`:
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
    this.mutation.mutate(createPetVars);
    // Variables can be defined inline as well.
    this.mutation.mutate({ name: ..., description: ..., type: ..., sex: ..., size: ..., imagesUrl: ..., birthDate: ..., breed: ..., color: ..., latitude: ..., longitude: ..., });

    // You can call `CreateDataConnectMutationResult.mutateAsync()` to execute the Mutation and return a promise with the data returned from the Mutation.
    this.mutation.mutateAsync(createPetVars);

    // You can also pass in a `CreatePetOptions` object (not function) to `CreateDataConnectMutationResult.mutate()`.
    this.mutation.mutate(createPetVars, this.options());
  }
}
```

## UpdatePet
You can execute the `UpdatePet` Mutation using the `CreateDataConnectMutationResult` object returned by the following Mutation injector (which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts)):
```javascript
injectUpdatePet(options?: UpdatePetOptions, injector?: Injector): CreateDataConnectMutationResult<UpdatePetData, UpdatePetVariables, UpdatePetVariables>;
```

### Variables
The `UpdatePet` Mutation requires an argument of type `UpdatePetVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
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
Recall that calling the `UpdatePet` Mutation injector returns a `CreateDataConnectMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `CreateDataConnectMutationResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectMutationResult.isPending()`, `CreateDataConnectMutationResult.isSuccess()`, and `CreateDataConnectMutationResult.isError()` functions.

To execute the Mutation, call `CreateDataConnectMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation. 

To access the data returned by a Mutation, use the `CreateDataConnectMutationResult.data()` function. The data for the `UpdatePet` Mutation is of type `UpdatePetData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface UpdatePetData {
  pet_update?: Pet_Key | null;
}
```

You can also call `CreateDataConnectMutationResult.mutateAsync()`, which executes the Mutation and returns a promise with the data returned from the Mutation. To learn more, see the [TanStack Angular Query documentation](https://tanstack.com/query/latest/docs/framework/angular/guides/mutations#promises).

To learn more about the `CreateDataConnectMutationResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectMutation) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectmutation).

### Using `UpdatePet`'s Mutation injector

```javascript
... // other imports
import { connectorConfig, UpdatePetVariables } from '@dataconnect/generated';
import { injectUpdatePet, UpdatePetOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Mutation. -->
    @if (mutation.isPending()) {
      Loading...
    }
    @if (mutation.error()) {
      An error has occurred: {{ mutation.error() }}
    }
    <!-- If the Mutation is successful, you can access the data returned using
      the CreateDataConnectMutationResult.data() function. -->
    @if (mutation.data(); as data) {
      <!-- Use your data to display something -->
      <div>Mutation successful!</div>
    }
    <!-- Let's create a button that executes our mutation when clicked. -->
    <button
      (disabled)="mutation.isPending()"
      (click)="executeMutation()"
    >
      {{ mutation.isPending() ? 'Pending...' : 'Mutate!' }}
    </button>
  `,
})
export class MyComponent {
  // Call the Mutation injector function to get a `CreateDataConnectMutationResult` object which holds the state of your Mutation.
  mutation = injectUpdatePet();

  // You can also pass in a `UpdatePetOptions` function (not object) to the Mutation injector function.
  options: UpdatePetOptions = () => {
    return {
      onSuccess: () => { console.log('Mutation succeeded!'); }
    };
  };
  mutation = injectUpdatePet(this.options);

  // After calling the Mutation injector function, you must call `CreateDataConnectMutationResult.mutate()` to execute the Mutation.
  executeMutation() {
    // The `UpdatePet` Mutation requires an argument of type `UpdatePetVariables`:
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
    this.mutation.mutate(updatePetVars);
    // Variables can be defined inline as well.
    this.mutation.mutate({ petId: ..., name: ..., description: ..., type: ..., sex: ..., size: ..., imagesUrl: ..., birthDate: ..., breed: ..., color: ..., });

    // You can call `CreateDataConnectMutationResult.mutateAsync()` to execute the Mutation and return a promise with the data returned from the Mutation.
    this.mutation.mutateAsync(updatePetVars);

    // You can also pass in a `UpdatePetOptions` object (not function) to `CreateDataConnectMutationResult.mutate()`.
    this.mutation.mutate(updatePetVars, this.options());
  }
}
```

## UpdatePetLocation
You can execute the `UpdatePetLocation` Mutation using the `CreateDataConnectMutationResult` object returned by the following Mutation injector (which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts)):
```javascript
injectUpdatePetLocation(options?: UpdatePetLocationOptions, injector?: Injector): CreateDataConnectMutationResult<UpdatePetLocationData, UpdatePetLocationVariables, UpdatePetLocationVariables>;
```

### Variables
The `UpdatePetLocation` Mutation requires an argument of type `UpdatePetLocationVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface UpdatePetLocationVariables {
  petId: UUIDString;
  latitude?: number | null;
  longitude?: number | null;
}
```
### Return Type
Recall that calling the `UpdatePetLocation` Mutation injector returns a `CreateDataConnectMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `CreateDataConnectMutationResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectMutationResult.isPending()`, `CreateDataConnectMutationResult.isSuccess()`, and `CreateDataConnectMutationResult.isError()` functions.

To execute the Mutation, call `CreateDataConnectMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation. 

To access the data returned by a Mutation, use the `CreateDataConnectMutationResult.data()` function. The data for the `UpdatePetLocation` Mutation is of type `UpdatePetLocationData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface UpdatePetLocationData {
  pet_update?: Pet_Key | null;
}
```

You can also call `CreateDataConnectMutationResult.mutateAsync()`, which executes the Mutation and returns a promise with the data returned from the Mutation. To learn more, see the [TanStack Angular Query documentation](https://tanstack.com/query/latest/docs/framework/angular/guides/mutations#promises).

To learn more about the `CreateDataConnectMutationResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectMutation) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectmutation).

### Using `UpdatePetLocation`'s Mutation injector

```javascript
... // other imports
import { connectorConfig, UpdatePetLocationVariables } from '@dataconnect/generated';
import { injectUpdatePetLocation, UpdatePetLocationOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Mutation. -->
    @if (mutation.isPending()) {
      Loading...
    }
    @if (mutation.error()) {
      An error has occurred: {{ mutation.error() }}
    }
    <!-- If the Mutation is successful, you can access the data returned using
      the CreateDataConnectMutationResult.data() function. -->
    @if (mutation.data(); as data) {
      <!-- Use your data to display something -->
      <div>Mutation successful!</div>
    }
    <!-- Let's create a button that executes our mutation when clicked. -->
    <button
      (disabled)="mutation.isPending()"
      (click)="executeMutation()"
    >
      {{ mutation.isPending() ? 'Pending...' : 'Mutate!' }}
    </button>
  `,
})
export class MyComponent {
  // Call the Mutation injector function to get a `CreateDataConnectMutationResult` object which holds the state of your Mutation.
  mutation = injectUpdatePetLocation();

  // You can also pass in a `UpdatePetLocationOptions` function (not object) to the Mutation injector function.
  options: UpdatePetLocationOptions = () => {
    return {
      onSuccess: () => { console.log('Mutation succeeded!'); }
    };
  };
  mutation = injectUpdatePetLocation(this.options);

  // After calling the Mutation injector function, you must call `CreateDataConnectMutationResult.mutate()` to execute the Mutation.
  executeMutation() {
    // The `UpdatePetLocation` Mutation requires an argument of type `UpdatePetLocationVariables`:
    const updatePetLocationVars: UpdatePetLocationVariables = {
      petId: ..., 
      latitude: ..., // optional
      longitude: ..., // optional
    };
    this.mutation.mutate(updatePetLocationVars);
    // Variables can be defined inline as well.
    this.mutation.mutate({ petId: ..., latitude: ..., longitude: ..., });

    // You can call `CreateDataConnectMutationResult.mutateAsync()` to execute the Mutation and return a promise with the data returned from the Mutation.
    this.mutation.mutateAsync(updatePetLocationVars);

    // You can also pass in a `UpdatePetLocationOptions` object (not function) to `CreateDataConnectMutationResult.mutate()`.
    this.mutation.mutate(updatePetLocationVars, this.options());
  }
}
```

## MarkPetAsMissing
You can execute the `MarkPetAsMissing` Mutation using the `CreateDataConnectMutationResult` object returned by the following Mutation injector (which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts)):
```javascript
injectMarkPetAsMissing(options?: MarkPetAsMissingOptions, injector?: Injector): CreateDataConnectMutationResult<MarkPetAsMissingData, MarkPetAsMissingVariables, MarkPetAsMissingVariables>;
```

### Variables
The `MarkPetAsMissing` Mutation requires an argument of type `MarkPetAsMissingVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface MarkPetAsMissingVariables {
  petId: UUIDString;
  latitude?: number | null;
  longitude?: number | null;
}
```
### Return Type
Recall that calling the `MarkPetAsMissing` Mutation injector returns a `CreateDataConnectMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `CreateDataConnectMutationResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectMutationResult.isPending()`, `CreateDataConnectMutationResult.isSuccess()`, and `CreateDataConnectMutationResult.isError()` functions.

To execute the Mutation, call `CreateDataConnectMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation. 

To access the data returned by a Mutation, use the `CreateDataConnectMutationResult.data()` function. The data for the `MarkPetAsMissing` Mutation is of type `MarkPetAsMissingData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface MarkPetAsMissingData {
  pet_update?: Pet_Key | null;
}
```

You can also call `CreateDataConnectMutationResult.mutateAsync()`, which executes the Mutation and returns a promise with the data returned from the Mutation. To learn more, see the [TanStack Angular Query documentation](https://tanstack.com/query/latest/docs/framework/angular/guides/mutations#promises).

To learn more about the `CreateDataConnectMutationResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectMutation) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectmutation).

### Using `MarkPetAsMissing`'s Mutation injector

```javascript
... // other imports
import { connectorConfig, MarkPetAsMissingVariables } from '@dataconnect/generated';
import { injectMarkPetAsMissing, MarkPetAsMissingOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Mutation. -->
    @if (mutation.isPending()) {
      Loading...
    }
    @if (mutation.error()) {
      An error has occurred: {{ mutation.error() }}
    }
    <!-- If the Mutation is successful, you can access the data returned using
      the CreateDataConnectMutationResult.data() function. -->
    @if (mutation.data(); as data) {
      <!-- Use your data to display something -->
      <div>Mutation successful!</div>
    }
    <!-- Let's create a button that executes our mutation when clicked. -->
    <button
      (disabled)="mutation.isPending()"
      (click)="executeMutation()"
    >
      {{ mutation.isPending() ? 'Pending...' : 'Mutate!' }}
    </button>
  `,
})
export class MyComponent {
  // Call the Mutation injector function to get a `CreateDataConnectMutationResult` object which holds the state of your Mutation.
  mutation = injectMarkPetAsMissing();

  // You can also pass in a `MarkPetAsMissingOptions` function (not object) to the Mutation injector function.
  options: MarkPetAsMissingOptions = () => {
    return {
      onSuccess: () => { console.log('Mutation succeeded!'); }
    };
  };
  mutation = injectMarkPetAsMissing(this.options);

  // After calling the Mutation injector function, you must call `CreateDataConnectMutationResult.mutate()` to execute the Mutation.
  executeMutation() {
    // The `MarkPetAsMissing` Mutation requires an argument of type `MarkPetAsMissingVariables`:
    const markPetAsMissingVars: MarkPetAsMissingVariables = {
      petId: ..., 
      latitude: ..., // optional
      longitude: ..., // optional
    };
    this.mutation.mutate(markPetAsMissingVars);
    // Variables can be defined inline as well.
    this.mutation.mutate({ petId: ..., latitude: ..., longitude: ..., });

    // You can call `CreateDataConnectMutationResult.mutateAsync()` to execute the Mutation and return a promise with the data returned from the Mutation.
    this.mutation.mutateAsync(markPetAsMissingVars);

    // You can also pass in a `MarkPetAsMissingOptions` object (not function) to `CreateDataConnectMutationResult.mutate()`.
    this.mutation.mutate(markPetAsMissingVars, this.options());
  }
}
```

## MarkPetAsFound
You can execute the `MarkPetAsFound` Mutation using the `CreateDataConnectMutationResult` object returned by the following Mutation injector (which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts)):
```javascript
injectMarkPetAsFound(options?: MarkPetAsFoundOptions, injector?: Injector): CreateDataConnectMutationResult<MarkPetAsFoundData, MarkPetAsFoundVariables, MarkPetAsFoundVariables>;
```

### Variables
The `MarkPetAsFound` Mutation requires an argument of type `MarkPetAsFoundVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface MarkPetAsFoundVariables {
  petId: UUIDString;
  latitude?: number | null;
  longitude?: number | null;
}
```
### Return Type
Recall that calling the `MarkPetAsFound` Mutation injector returns a `CreateDataConnectMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `CreateDataConnectMutationResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectMutationResult.isPending()`, `CreateDataConnectMutationResult.isSuccess()`, and `CreateDataConnectMutationResult.isError()` functions.

To execute the Mutation, call `CreateDataConnectMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation. 

To access the data returned by a Mutation, use the `CreateDataConnectMutationResult.data()` function. The data for the `MarkPetAsFound` Mutation is of type `MarkPetAsFoundData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface MarkPetAsFoundData {
  pet_update?: Pet_Key | null;
}
```

You can also call `CreateDataConnectMutationResult.mutateAsync()`, which executes the Mutation and returns a promise with the data returned from the Mutation. To learn more, see the [TanStack Angular Query documentation](https://tanstack.com/query/latest/docs/framework/angular/guides/mutations#promises).

To learn more about the `CreateDataConnectMutationResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectMutation) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectmutation).

### Using `MarkPetAsFound`'s Mutation injector

```javascript
... // other imports
import { connectorConfig, MarkPetAsFoundVariables } from '@dataconnect/generated';
import { injectMarkPetAsFound, MarkPetAsFoundOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Mutation. -->
    @if (mutation.isPending()) {
      Loading...
    }
    @if (mutation.error()) {
      An error has occurred: {{ mutation.error() }}
    }
    <!-- If the Mutation is successful, you can access the data returned using
      the CreateDataConnectMutationResult.data() function. -->
    @if (mutation.data(); as data) {
      <!-- Use your data to display something -->
      <div>Mutation successful!</div>
    }
    <!-- Let's create a button that executes our mutation when clicked. -->
    <button
      (disabled)="mutation.isPending()"
      (click)="executeMutation()"
    >
      {{ mutation.isPending() ? 'Pending...' : 'Mutate!' }}
    </button>
  `,
})
export class MyComponent {
  // Call the Mutation injector function to get a `CreateDataConnectMutationResult` object which holds the state of your Mutation.
  mutation = injectMarkPetAsFound();

  // You can also pass in a `MarkPetAsFoundOptions` function (not object) to the Mutation injector function.
  options: MarkPetAsFoundOptions = () => {
    return {
      onSuccess: () => { console.log('Mutation succeeded!'); }
    };
  };
  mutation = injectMarkPetAsFound(this.options);

  // After calling the Mutation injector function, you must call `CreateDataConnectMutationResult.mutate()` to execute the Mutation.
  executeMutation() {
    // The `MarkPetAsFound` Mutation requires an argument of type `MarkPetAsFoundVariables`:
    const markPetAsFoundVars: MarkPetAsFoundVariables = {
      petId: ..., 
      latitude: ..., // optional
      longitude: ..., // optional
    };
    this.mutation.mutate(markPetAsFoundVars);
    // Variables can be defined inline as well.
    this.mutation.mutate({ petId: ..., latitude: ..., longitude: ..., });

    // You can call `CreateDataConnectMutationResult.mutateAsync()` to execute the Mutation and return a promise with the data returned from the Mutation.
    this.mutation.mutateAsync(markPetAsFoundVars);

    // You can also pass in a `MarkPetAsFoundOptions` object (not function) to `CreateDataConnectMutationResult.mutate()`.
    this.mutation.mutate(markPetAsFoundVars, this.options());
  }
}
```

## MarkPetAsSafe
You can execute the `MarkPetAsSafe` Mutation using the `CreateDataConnectMutationResult` object returned by the following Mutation injector (which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts)):
```javascript
injectMarkPetAsSafe(options?: MarkPetAsSafeOptions, injector?: Injector): CreateDataConnectMutationResult<MarkPetAsSafeData, MarkPetAsSafeVariables, MarkPetAsSafeVariables>;
```

### Variables
The `MarkPetAsSafe` Mutation requires an argument of type `MarkPetAsSafeVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface MarkPetAsSafeVariables {
  petId: UUIDString;
}
```
### Return Type
Recall that calling the `MarkPetAsSafe` Mutation injector returns a `CreateDataConnectMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `CreateDataConnectMutationResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectMutationResult.isPending()`, `CreateDataConnectMutationResult.isSuccess()`, and `CreateDataConnectMutationResult.isError()` functions.

To execute the Mutation, call `CreateDataConnectMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation. 

To access the data returned by a Mutation, use the `CreateDataConnectMutationResult.data()` function. The data for the `MarkPetAsSafe` Mutation is of type `MarkPetAsSafeData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface MarkPetAsSafeData {
  pet_update?: Pet_Key | null;
}
```

You can also call `CreateDataConnectMutationResult.mutateAsync()`, which executes the Mutation and returns a promise with the data returned from the Mutation. To learn more, see the [TanStack Angular Query documentation](https://tanstack.com/query/latest/docs/framework/angular/guides/mutations#promises).

To learn more about the `CreateDataConnectMutationResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectMutation) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectmutation).

### Using `MarkPetAsSafe`'s Mutation injector

```javascript
... // other imports
import { connectorConfig, MarkPetAsSafeVariables } from '@dataconnect/generated';
import { injectMarkPetAsSafe, MarkPetAsSafeOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Mutation. -->
    @if (mutation.isPending()) {
      Loading...
    }
    @if (mutation.error()) {
      An error has occurred: {{ mutation.error() }}
    }
    <!-- If the Mutation is successful, you can access the data returned using
      the CreateDataConnectMutationResult.data() function. -->
    @if (mutation.data(); as data) {
      <!-- Use your data to display something -->
      <div>Mutation successful!</div>
    }
    <!-- Let's create a button that executes our mutation when clicked. -->
    <button
      (disabled)="mutation.isPending()"
      (click)="executeMutation()"
    >
      {{ mutation.isPending() ? 'Pending...' : 'Mutate!' }}
    </button>
  `,
})
export class MyComponent {
  // Call the Mutation injector function to get a `CreateDataConnectMutationResult` object which holds the state of your Mutation.
  mutation = injectMarkPetAsSafe();

  // You can also pass in a `MarkPetAsSafeOptions` function (not object) to the Mutation injector function.
  options: MarkPetAsSafeOptions = () => {
    return {
      onSuccess: () => { console.log('Mutation succeeded!'); }
    };
  };
  mutation = injectMarkPetAsSafe(this.options);

  // After calling the Mutation injector function, you must call `CreateDataConnectMutationResult.mutate()` to execute the Mutation.
  executeMutation() {
    // The `MarkPetAsSafe` Mutation requires an argument of type `MarkPetAsSafeVariables`:
    const markPetAsSafeVars: MarkPetAsSafeVariables = {
      petId: ..., 
    };
    this.mutation.mutate(markPetAsSafeVars);
    // Variables can be defined inline as well.
    this.mutation.mutate({ petId: ..., });

    // You can call `CreateDataConnectMutationResult.mutateAsync()` to execute the Mutation and return a promise with the data returned from the Mutation.
    this.mutation.mutateAsync(markPetAsSafeVars);

    // You can also pass in a `MarkPetAsSafeOptions` object (not function) to `CreateDataConnectMutationResult.mutate()`.
    this.mutation.mutate(markPetAsSafeVars, this.options());
  }
}
```

## DeletePet
You can execute the `DeletePet` Mutation using the `CreateDataConnectMutationResult` object returned by the following Mutation injector (which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts)):
```javascript
injectDeletePet(options?: DeletePetOptions, injector?: Injector): CreateDataConnectMutationResult<DeletePetData, DeletePetVariables, DeletePetVariables>;
```

### Variables
The `DeletePet` Mutation requires an argument of type `DeletePetVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface DeletePetVariables {
  petId: UUIDString;
}
```
### Return Type
Recall that calling the `DeletePet` Mutation injector returns a `CreateDataConnectMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `CreateDataConnectMutationResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectMutationResult.isPending()`, `CreateDataConnectMutationResult.isSuccess()`, and `CreateDataConnectMutationResult.isError()` functions.

To execute the Mutation, call `CreateDataConnectMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation. 

To access the data returned by a Mutation, use the `CreateDataConnectMutationResult.data()` function. The data for the `DeletePet` Mutation is of type `DeletePetData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface DeletePetData {
  pet_update?: Pet_Key | null;
}
```

You can also call `CreateDataConnectMutationResult.mutateAsync()`, which executes the Mutation and returns a promise with the data returned from the Mutation. To learn more, see the [TanStack Angular Query documentation](https://tanstack.com/query/latest/docs/framework/angular/guides/mutations#promises).

To learn more about the `CreateDataConnectMutationResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectMutation) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectmutation).

### Using `DeletePet`'s Mutation injector

```javascript
... // other imports
import { connectorConfig, DeletePetVariables } from '@dataconnect/generated';
import { injectDeletePet, DeletePetOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Mutation. -->
    @if (mutation.isPending()) {
      Loading...
    }
    @if (mutation.error()) {
      An error has occurred: {{ mutation.error() }}
    }
    <!-- If the Mutation is successful, you can access the data returned using
      the CreateDataConnectMutationResult.data() function. -->
    @if (mutation.data(); as data) {
      <!-- Use your data to display something -->
      <div>Mutation successful!</div>
    }
    <!-- Let's create a button that executes our mutation when clicked. -->
    <button
      (disabled)="mutation.isPending()"
      (click)="executeMutation()"
    >
      {{ mutation.isPending() ? 'Pending...' : 'Mutate!' }}
    </button>
  `,
})
export class MyComponent {
  // Call the Mutation injector function to get a `CreateDataConnectMutationResult` object which holds the state of your Mutation.
  mutation = injectDeletePet();

  // You can also pass in a `DeletePetOptions` function (not object) to the Mutation injector function.
  options: DeletePetOptions = () => {
    return {
      onSuccess: () => { console.log('Mutation succeeded!'); }
    };
  };
  mutation = injectDeletePet(this.options);

  // After calling the Mutation injector function, you must call `CreateDataConnectMutationResult.mutate()` to execute the Mutation.
  executeMutation() {
    // The `DeletePet` Mutation requires an argument of type `DeletePetVariables`:
    const deletePetVars: DeletePetVariables = {
      petId: ..., 
    };
    this.mutation.mutate(deletePetVars);
    // Variables can be defined inline as well.
    this.mutation.mutate({ petId: ..., });

    // You can call `CreateDataConnectMutationResult.mutateAsync()` to execute the Mutation and return a promise with the data returned from the Mutation.
    this.mutation.mutateAsync(deletePetVars);

    // You can also pass in a `DeletePetOptions` object (not function) to `CreateDataConnectMutationResult.mutate()`.
    this.mutation.mutate(deletePetVars, this.options());
  }
}
```

## CreateSighting
You can execute the `CreateSighting` Mutation using the `CreateDataConnectMutationResult` object returned by the following Mutation injector (which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts)):
```javascript
injectCreateSighting(options?: CreateSightingOptions, injector?: Injector): CreateDataConnectMutationResult<CreateSightingData, CreateSightingVariables, CreateSightingVariables>;
```

### Variables
The `CreateSighting` Mutation requires an argument of type `CreateSightingVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface CreateSightingVariables {
  petId: UUIDString;
  message: string;
  latitude: number;
  longitude: number;
}
```
### Return Type
Recall that calling the `CreateSighting` Mutation injector returns a `CreateDataConnectMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `CreateDataConnectMutationResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectMutationResult.isPending()`, `CreateDataConnectMutationResult.isSuccess()`, and `CreateDataConnectMutationResult.isError()` functions.

To execute the Mutation, call `CreateDataConnectMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation. 

To access the data returned by a Mutation, use the `CreateDataConnectMutationResult.data()` function. The data for the `CreateSighting` Mutation is of type `CreateSightingData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface CreateSightingData {
  sighting_insert: Sighting_Key;
}
```

You can also call `CreateDataConnectMutationResult.mutateAsync()`, which executes the Mutation and returns a promise with the data returned from the Mutation. To learn more, see the [TanStack Angular Query documentation](https://tanstack.com/query/latest/docs/framework/angular/guides/mutations#promises).

To learn more about the `CreateDataConnectMutationResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectMutation) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectmutation).

### Using `CreateSighting`'s Mutation injector

```javascript
... // other imports
import { connectorConfig, CreateSightingVariables } from '@dataconnect/generated';
import { injectCreateSighting, CreateSightingOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Mutation. -->
    @if (mutation.isPending()) {
      Loading...
    }
    @if (mutation.error()) {
      An error has occurred: {{ mutation.error() }}
    }
    <!-- If the Mutation is successful, you can access the data returned using
      the CreateDataConnectMutationResult.data() function. -->
    @if (mutation.data(); as data) {
      <!-- Use your data to display something -->
      <div>Mutation successful!</div>
    }
    <!-- Let's create a button that executes our mutation when clicked. -->
    <button
      (disabled)="mutation.isPending()"
      (click)="executeMutation()"
    >
      {{ mutation.isPending() ? 'Pending...' : 'Mutate!' }}
    </button>
  `,
})
export class MyComponent {
  // Call the Mutation injector function to get a `CreateDataConnectMutationResult` object which holds the state of your Mutation.
  mutation = injectCreateSighting();

  // You can also pass in a `CreateSightingOptions` function (not object) to the Mutation injector function.
  options: CreateSightingOptions = () => {
    return {
      onSuccess: () => { console.log('Mutation succeeded!'); }
    };
  };
  mutation = injectCreateSighting(this.options);

  // After calling the Mutation injector function, you must call `CreateDataConnectMutationResult.mutate()` to execute the Mutation.
  executeMutation() {
    // The `CreateSighting` Mutation requires an argument of type `CreateSightingVariables`:
    const createSightingVars: CreateSightingVariables = {
      petId: ..., 
      message: ..., 
      latitude: ..., 
      longitude: ..., 
    };
    this.mutation.mutate(createSightingVars);
    // Variables can be defined inline as well.
    this.mutation.mutate({ petId: ..., message: ..., latitude: ..., longitude: ..., });

    // You can call `CreateDataConnectMutationResult.mutateAsync()` to execute the Mutation and return a promise with the data returned from the Mutation.
    this.mutation.mutateAsync(createSightingVars);

    // You can also pass in a `CreateSightingOptions` object (not function) to `CreateDataConnectMutationResult.mutate()`.
    this.mutation.mutate(createSightingVars, this.options());
  }
}
```

## CreateReport
You can execute the `CreateReport` Mutation using the `CreateDataConnectMutationResult` object returned by the following Mutation injector (which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts)):
```javascript
injectCreateReport(options?: CreateReportOptions, injector?: Injector): CreateDataConnectMutationResult<CreateReportData, CreateReportVariables, CreateReportVariables>;
```

### Variables
The `CreateReport` Mutation requires an argument of type `CreateReportVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface CreateReportVariables {
  petId: UUIDString;
  reason: string;
  message?: string | null;
}
```
### Return Type
Recall that calling the `CreateReport` Mutation injector returns a `CreateDataConnectMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `CreateDataConnectMutationResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectMutationResult.isPending()`, `CreateDataConnectMutationResult.isSuccess()`, and `CreateDataConnectMutationResult.isError()` functions.

To execute the Mutation, call `CreateDataConnectMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation. 

To access the data returned by a Mutation, use the `CreateDataConnectMutationResult.data()` function. The data for the `CreateReport` Mutation is of type `CreateReportData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface CreateReportData {
  report_insert: Report_Key;
}
```

You can also call `CreateDataConnectMutationResult.mutateAsync()`, which executes the Mutation and returns a promise with the data returned from the Mutation. To learn more, see the [TanStack Angular Query documentation](https://tanstack.com/query/latest/docs/framework/angular/guides/mutations#promises).

To learn more about the `CreateDataConnectMutationResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectMutation) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectmutation).

### Using `CreateReport`'s Mutation injector

```javascript
... // other imports
import { connectorConfig, CreateReportVariables } from '@dataconnect/generated';
import { injectCreateReport, CreateReportOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Mutation. -->
    @if (mutation.isPending()) {
      Loading...
    }
    @if (mutation.error()) {
      An error has occurred: {{ mutation.error() }}
    }
    <!-- If the Mutation is successful, you can access the data returned using
      the CreateDataConnectMutationResult.data() function. -->
    @if (mutation.data(); as data) {
      <!-- Use your data to display something -->
      <div>Mutation successful!</div>
    }
    <!-- Let's create a button that executes our mutation when clicked. -->
    <button
      (disabled)="mutation.isPending()"
      (click)="executeMutation()"
    >
      {{ mutation.isPending() ? 'Pending...' : 'Mutate!' }}
    </button>
  `,
})
export class MyComponent {
  // Call the Mutation injector function to get a `CreateDataConnectMutationResult` object which holds the state of your Mutation.
  mutation = injectCreateReport();

  // You can also pass in a `CreateReportOptions` function (not object) to the Mutation injector function.
  options: CreateReportOptions = () => {
    return {
      onSuccess: () => { console.log('Mutation succeeded!'); }
    };
  };
  mutation = injectCreateReport(this.options);

  // After calling the Mutation injector function, you must call `CreateDataConnectMutationResult.mutate()` to execute the Mutation.
  executeMutation() {
    // The `CreateReport` Mutation requires an argument of type `CreateReportVariables`:
    const createReportVars: CreateReportVariables = {
      petId: ..., 
      reason: ..., 
      message: ..., // optional
    };
    this.mutation.mutate(createReportVars);
    // Variables can be defined inline as well.
    this.mutation.mutate({ petId: ..., reason: ..., message: ..., });

    // You can call `CreateDataConnectMutationResult.mutateAsync()` to execute the Mutation and return a promise with the data returned from the Mutation.
    this.mutation.mutateAsync(createReportVars);

    // You can also pass in a `CreateReportOptions` object (not function) to `CreateDataConnectMutationResult.mutate()`.
    this.mutation.mutate(createReportVars, this.options());
  }
}
```

## MarkNotificationAsRead
You can execute the `MarkNotificationAsRead` Mutation using the `CreateDataConnectMutationResult` object returned by the following Mutation injector (which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts)):
```javascript
injectMarkNotificationAsRead(options?: MarkNotificationAsReadOptions, injector?: Injector): CreateDataConnectMutationResult<MarkNotificationAsReadData, MarkNotificationAsReadVariables, MarkNotificationAsReadVariables>;
```

### Variables
The `MarkNotificationAsRead` Mutation requires an argument of type `MarkNotificationAsReadVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface MarkNotificationAsReadVariables {
  notificationId: UUIDString;
}
```
### Return Type
Recall that calling the `MarkNotificationAsRead` Mutation injector returns a `CreateDataConnectMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `CreateDataConnectMutationResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectMutationResult.isPending()`, `CreateDataConnectMutationResult.isSuccess()`, and `CreateDataConnectMutationResult.isError()` functions.

To execute the Mutation, call `CreateDataConnectMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation. 

To access the data returned by a Mutation, use the `CreateDataConnectMutationResult.data()` function. The data for the `MarkNotificationAsRead` Mutation is of type `MarkNotificationAsReadData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface MarkNotificationAsReadData {
  notification_update?: Notification_Key | null;
}
```

You can also call `CreateDataConnectMutationResult.mutateAsync()`, which executes the Mutation and returns a promise with the data returned from the Mutation. To learn more, see the [TanStack Angular Query documentation](https://tanstack.com/query/latest/docs/framework/angular/guides/mutations#promises).

To learn more about the `CreateDataConnectMutationResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectMutation) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectmutation).

### Using `MarkNotificationAsRead`'s Mutation injector

```javascript
... // other imports
import { connectorConfig, MarkNotificationAsReadVariables } from '@dataconnect/generated';
import { injectMarkNotificationAsRead, MarkNotificationAsReadOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Mutation. -->
    @if (mutation.isPending()) {
      Loading...
    }
    @if (mutation.error()) {
      An error has occurred: {{ mutation.error() }}
    }
    <!-- If the Mutation is successful, you can access the data returned using
      the CreateDataConnectMutationResult.data() function. -->
    @if (mutation.data(); as data) {
      <!-- Use your data to display something -->
      <div>Mutation successful!</div>
    }
    <!-- Let's create a button that executes our mutation when clicked. -->
    <button
      (disabled)="mutation.isPending()"
      (click)="executeMutation()"
    >
      {{ mutation.isPending() ? 'Pending...' : 'Mutate!' }}
    </button>
  `,
})
export class MyComponent {
  // Call the Mutation injector function to get a `CreateDataConnectMutationResult` object which holds the state of your Mutation.
  mutation = injectMarkNotificationAsRead();

  // You can also pass in a `MarkNotificationAsReadOptions` function (not object) to the Mutation injector function.
  options: MarkNotificationAsReadOptions = () => {
    return {
      onSuccess: () => { console.log('Mutation succeeded!'); }
    };
  };
  mutation = injectMarkNotificationAsRead(this.options);

  // After calling the Mutation injector function, you must call `CreateDataConnectMutationResult.mutate()` to execute the Mutation.
  executeMutation() {
    // The `MarkNotificationAsRead` Mutation requires an argument of type `MarkNotificationAsReadVariables`:
    const markNotificationAsReadVars: MarkNotificationAsReadVariables = {
      notificationId: ..., 
    };
    this.mutation.mutate(markNotificationAsReadVars);
    // Variables can be defined inline as well.
    this.mutation.mutate({ notificationId: ..., });

    // You can call `CreateDataConnectMutationResult.mutateAsync()` to execute the Mutation and return a promise with the data returned from the Mutation.
    this.mutation.mutateAsync(markNotificationAsReadVars);

    // You can also pass in a `MarkNotificationAsReadOptions` object (not function) to `CreateDataConnectMutationResult.mutate()`.
    this.mutation.mutate(markNotificationAsReadVars, this.options());
  }
}
```

## MarkAllNotificationsAsRead
You can execute the `MarkAllNotificationsAsRead` Mutation using the `CreateDataConnectMutationResult` object returned by the following Mutation injector (which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts)):
```javascript
injectMarkAllNotificationsAsRead(options?: MarkAllNotificationsAsReadOptions, injector?: Injector): CreateDataConnectMutationResult<MarkAllNotificationsAsReadData, MarkAllNotificationsAsReadVariables, MarkAllNotificationsAsReadVariables>;
```

### Variables
The `MarkAllNotificationsAsRead` Mutation requires an argument of type `MarkAllNotificationsAsReadVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface MarkAllNotificationsAsReadVariables {
  recipientId: string;
}
```
### Return Type
Recall that calling the `MarkAllNotificationsAsRead` Mutation injector returns a `CreateDataConnectMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `CreateDataConnectMutationResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectMutationResult.isPending()`, `CreateDataConnectMutationResult.isSuccess()`, and `CreateDataConnectMutationResult.isError()` functions.

To execute the Mutation, call `CreateDataConnectMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation. 

To access the data returned by a Mutation, use the `CreateDataConnectMutationResult.data()` function. The data for the `MarkAllNotificationsAsRead` Mutation is of type `MarkAllNotificationsAsReadData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface MarkAllNotificationsAsReadData {
  notification_updateMany: number;
}
```

You can also call `CreateDataConnectMutationResult.mutateAsync()`, which executes the Mutation and returns a promise with the data returned from the Mutation. To learn more, see the [TanStack Angular Query documentation](https://tanstack.com/query/latest/docs/framework/angular/guides/mutations#promises).

To learn more about the `CreateDataConnectMutationResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectMutation) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectmutation).

### Using `MarkAllNotificationsAsRead`'s Mutation injector

```javascript
... // other imports
import { connectorConfig, MarkAllNotificationsAsReadVariables } from '@dataconnect/generated';
import { injectMarkAllNotificationsAsRead, MarkAllNotificationsAsReadOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Mutation. -->
    @if (mutation.isPending()) {
      Loading...
    }
    @if (mutation.error()) {
      An error has occurred: {{ mutation.error() }}
    }
    <!-- If the Mutation is successful, you can access the data returned using
      the CreateDataConnectMutationResult.data() function. -->
    @if (mutation.data(); as data) {
      <!-- Use your data to display something -->
      <div>Mutation successful!</div>
    }
    <!-- Let's create a button that executes our mutation when clicked. -->
    <button
      (disabled)="mutation.isPending()"
      (click)="executeMutation()"
    >
      {{ mutation.isPending() ? 'Pending...' : 'Mutate!' }}
    </button>
  `,
})
export class MyComponent {
  // Call the Mutation injector function to get a `CreateDataConnectMutationResult` object which holds the state of your Mutation.
  mutation = injectMarkAllNotificationsAsRead();

  // You can also pass in a `MarkAllNotificationsAsReadOptions` function (not object) to the Mutation injector function.
  options: MarkAllNotificationsAsReadOptions = () => {
    return {
      onSuccess: () => { console.log('Mutation succeeded!'); }
    };
  };
  mutation = injectMarkAllNotificationsAsRead(this.options);

  // After calling the Mutation injector function, you must call `CreateDataConnectMutationResult.mutate()` to execute the Mutation.
  executeMutation() {
    // The `MarkAllNotificationsAsRead` Mutation requires an argument of type `MarkAllNotificationsAsReadVariables`:
    const markAllNotificationsAsReadVars: MarkAllNotificationsAsReadVariables = {
      recipientId: ..., 
    };
    this.mutation.mutate(markAllNotificationsAsReadVars);
    // Variables can be defined inline as well.
    this.mutation.mutate({ recipientId: ..., });

    // You can call `CreateDataConnectMutationResult.mutateAsync()` to execute the Mutation and return a promise with the data returned from the Mutation.
    this.mutation.mutateAsync(markAllNotificationsAsReadVars);

    // You can also pass in a `MarkAllNotificationsAsReadOptions` object (not function) to `CreateDataConnectMutationResult.mutate()`.
    this.mutation.mutate(markAllNotificationsAsReadVars, this.options());
  }
}
```

## CreateNotification
You can execute the `CreateNotification` Mutation using the `CreateDataConnectMutationResult` object returned by the following Mutation injector (which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts)):
```javascript
injectCreateNotification(options?: CreateNotificationOptions, injector?: Injector): CreateDataConnectMutationResult<CreateNotificationData, CreateNotificationVariables, CreateNotificationVariables>;
```

### Variables
The `CreateNotification` Mutation requires an argument of type `CreateNotificationVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface CreateNotificationVariables {
  recipientId: string;
  type: string;
  message: string;
  petId?: UUIDString | null;
}
```
### Return Type
Recall that calling the `CreateNotification` Mutation injector returns a `CreateDataConnectMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `CreateDataConnectMutationResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectMutationResult.isPending()`, `CreateDataConnectMutationResult.isSuccess()`, and `CreateDataConnectMutationResult.isError()` functions.

To execute the Mutation, call `CreateDataConnectMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation. 

To access the data returned by a Mutation, use the `CreateDataConnectMutationResult.data()` function. The data for the `CreateNotification` Mutation is of type `CreateNotificationData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface CreateNotificationData {
  notification_insert: Notification_Key;
}
```

You can also call `CreateDataConnectMutationResult.mutateAsync()`, which executes the Mutation and returns a promise with the data returned from the Mutation. To learn more, see the [TanStack Angular Query documentation](https://tanstack.com/query/latest/docs/framework/angular/guides/mutations#promises).

To learn more about the `CreateDataConnectMutationResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectMutation) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectmutation).

### Using `CreateNotification`'s Mutation injector

```javascript
... // other imports
import { connectorConfig, CreateNotificationVariables } from '@dataconnect/generated';
import { injectCreateNotification, CreateNotificationOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Mutation. -->
    @if (mutation.isPending()) {
      Loading...
    }
    @if (mutation.error()) {
      An error has occurred: {{ mutation.error() }}
    }
    <!-- If the Mutation is successful, you can access the data returned using
      the CreateDataConnectMutationResult.data() function. -->
    @if (mutation.data(); as data) {
      <!-- Use your data to display something -->
      <div>Mutation successful!</div>
    }
    <!-- Let's create a button that executes our mutation when clicked. -->
    <button
      (disabled)="mutation.isPending()"
      (click)="executeMutation()"
    >
      {{ mutation.isPending() ? 'Pending...' : 'Mutate!' }}
    </button>
  `,
})
export class MyComponent {
  // Call the Mutation injector function to get a `CreateDataConnectMutationResult` object which holds the state of your Mutation.
  mutation = injectCreateNotification();

  // You can also pass in a `CreateNotificationOptions` function (not object) to the Mutation injector function.
  options: CreateNotificationOptions = () => {
    return {
      onSuccess: () => { console.log('Mutation succeeded!'); }
    };
  };
  mutation = injectCreateNotification(this.options);

  // After calling the Mutation injector function, you must call `CreateDataConnectMutationResult.mutate()` to execute the Mutation.
  executeMutation() {
    // The `CreateNotification` Mutation requires an argument of type `CreateNotificationVariables`:
    const createNotificationVars: CreateNotificationVariables = {
      recipientId: ..., 
      type: ..., 
      message: ..., 
      petId: ..., // optional
    };
    this.mutation.mutate(createNotificationVars);
    // Variables can be defined inline as well.
    this.mutation.mutate({ recipientId: ..., type: ..., message: ..., petId: ..., });

    // You can call `CreateDataConnectMutationResult.mutateAsync()` to execute the Mutation and return a promise with the data returned from the Mutation.
    this.mutation.mutateAsync(createNotificationVars);

    // You can also pass in a `CreateNotificationOptions` object (not function) to `CreateDataConnectMutationResult.mutate()`.
    this.mutation.mutate(createNotificationVars, this.options());
  }
}
```

## UpdatePetReviewStatus
You can execute the `UpdatePetReviewStatus` Mutation using the `CreateDataConnectMutationResult` object returned by the following Mutation injector (which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts)):
```javascript
injectUpdatePetReviewStatus(options?: UpdatePetReviewStatusOptions, injector?: Injector): CreateDataConnectMutationResult<UpdatePetReviewStatusData, UpdatePetReviewStatusVariables, UpdatePetReviewStatusVariables>;
```

### Variables
The `UpdatePetReviewStatus` Mutation requires an argument of type `UpdatePetReviewStatusVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface UpdatePetReviewStatusVariables {
  petId: UUIDString;
  isUnderReview: boolean;
}
```
### Return Type
Recall that calling the `UpdatePetReviewStatus` Mutation injector returns a `CreateDataConnectMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `CreateDataConnectMutationResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectMutationResult.isPending()`, `CreateDataConnectMutationResult.isSuccess()`, and `CreateDataConnectMutationResult.isError()` functions.

To execute the Mutation, call `CreateDataConnectMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation. 

To access the data returned by a Mutation, use the `CreateDataConnectMutationResult.data()` function. The data for the `UpdatePetReviewStatus` Mutation is of type `UpdatePetReviewStatusData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface UpdatePetReviewStatusData {
  pet_update?: Pet_Key | null;
}
```

You can also call `CreateDataConnectMutationResult.mutateAsync()`, which executes the Mutation and returns a promise with the data returned from the Mutation. To learn more, see the [TanStack Angular Query documentation](https://tanstack.com/query/latest/docs/framework/angular/guides/mutations#promises).

To learn more about the `CreateDataConnectMutationResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectMutation) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectmutation).

### Using `UpdatePetReviewStatus`'s Mutation injector

```javascript
... // other imports
import { connectorConfig, UpdatePetReviewStatusVariables } from '@dataconnect/generated';
import { injectUpdatePetReviewStatus, UpdatePetReviewStatusOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Mutation. -->
    @if (mutation.isPending()) {
      Loading...
    }
    @if (mutation.error()) {
      An error has occurred: {{ mutation.error() }}
    }
    <!-- If the Mutation is successful, you can access the data returned using
      the CreateDataConnectMutationResult.data() function. -->
    @if (mutation.data(); as data) {
      <!-- Use your data to display something -->
      <div>Mutation successful!</div>
    }
    <!-- Let's create a button that executes our mutation when clicked. -->
    <button
      (disabled)="mutation.isPending()"
      (click)="executeMutation()"
    >
      {{ mutation.isPending() ? 'Pending...' : 'Mutate!' }}
    </button>
  `,
})
export class MyComponent {
  // Call the Mutation injector function to get a `CreateDataConnectMutationResult` object which holds the state of your Mutation.
  mutation = injectUpdatePetReviewStatus();

  // You can also pass in a `UpdatePetReviewStatusOptions` function (not object) to the Mutation injector function.
  options: UpdatePetReviewStatusOptions = () => {
    return {
      onSuccess: () => { console.log('Mutation succeeded!'); }
    };
  };
  mutation = injectUpdatePetReviewStatus(this.options);

  // After calling the Mutation injector function, you must call `CreateDataConnectMutationResult.mutate()` to execute the Mutation.
  executeMutation() {
    // The `UpdatePetReviewStatus` Mutation requires an argument of type `UpdatePetReviewStatusVariables`:
    const updatePetReviewStatusVars: UpdatePetReviewStatusVariables = {
      petId: ..., 
      isUnderReview: ..., 
    };
    this.mutation.mutate(updatePetReviewStatusVars);
    // Variables can be defined inline as well.
    this.mutation.mutate({ petId: ..., isUnderReview: ..., });

    // You can call `CreateDataConnectMutationResult.mutateAsync()` to execute the Mutation and return a promise with the data returned from the Mutation.
    this.mutation.mutateAsync(updatePetReviewStatusVars);

    // You can also pass in a `UpdatePetReviewStatusOptions` object (not function) to `CreateDataConnectMutationResult.mutate()`.
    this.mutation.mutate(updatePetReviewStatusVars, this.options());
  }
}
```

## UpdatePetReportCount
You can execute the `UpdatePetReportCount` Mutation using the `CreateDataConnectMutationResult` object returned by the following Mutation injector (which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts)):
```javascript
injectUpdatePetReportCount(options?: UpdatePetReportCountOptions, injector?: Injector): CreateDataConnectMutationResult<UpdatePetReportCountData, UpdatePetReportCountVariables, UpdatePetReportCountVariables>;
```

### Variables
The `UpdatePetReportCount` Mutation requires an argument of type `UpdatePetReportCountVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface UpdatePetReportCountVariables {
  petId: UUIDString;
  reportCount: number;
}
```
### Return Type
Recall that calling the `UpdatePetReportCount` Mutation injector returns a `CreateDataConnectMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `CreateDataConnectMutationResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectMutationResult.isPending()`, `CreateDataConnectMutationResult.isSuccess()`, and `CreateDataConnectMutationResult.isError()` functions.

To execute the Mutation, call `CreateDataConnectMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation. 

To access the data returned by a Mutation, use the `CreateDataConnectMutationResult.data()` function. The data for the `UpdatePetReportCount` Mutation is of type `UpdatePetReportCountData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface UpdatePetReportCountData {
  pet_update?: Pet_Key | null;
}
```

You can also call `CreateDataConnectMutationResult.mutateAsync()`, which executes the Mutation and returns a promise with the data returned from the Mutation. To learn more, see the [TanStack Angular Query documentation](https://tanstack.com/query/latest/docs/framework/angular/guides/mutations#promises).

To learn more about the `CreateDataConnectMutationResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectMutation) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectmutation).

### Using `UpdatePetReportCount`'s Mutation injector

```javascript
... // other imports
import { connectorConfig, UpdatePetReportCountVariables } from '@dataconnect/generated';
import { injectUpdatePetReportCount, UpdatePetReportCountOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Mutation. -->
    @if (mutation.isPending()) {
      Loading...
    }
    @if (mutation.error()) {
      An error has occurred: {{ mutation.error() }}
    }
    <!-- If the Mutation is successful, you can access the data returned using
      the CreateDataConnectMutationResult.data() function. -->
    @if (mutation.data(); as data) {
      <!-- Use your data to display something -->
      <div>Mutation successful!</div>
    }
    <!-- Let's create a button that executes our mutation when clicked. -->
    <button
      (disabled)="mutation.isPending()"
      (click)="executeMutation()"
    >
      {{ mutation.isPending() ? 'Pending...' : 'Mutate!' }}
    </button>
  `,
})
export class MyComponent {
  // Call the Mutation injector function to get a `CreateDataConnectMutationResult` object which holds the state of your Mutation.
  mutation = injectUpdatePetReportCount();

  // You can also pass in a `UpdatePetReportCountOptions` function (not object) to the Mutation injector function.
  options: UpdatePetReportCountOptions = () => {
    return {
      onSuccess: () => { console.log('Mutation succeeded!'); }
    };
  };
  mutation = injectUpdatePetReportCount(this.options);

  // After calling the Mutation injector function, you must call `CreateDataConnectMutationResult.mutate()` to execute the Mutation.
  executeMutation() {
    // The `UpdatePetReportCount` Mutation requires an argument of type `UpdatePetReportCountVariables`:
    const updatePetReportCountVars: UpdatePetReportCountVariables = {
      petId: ..., 
      reportCount: ..., 
    };
    this.mutation.mutate(updatePetReportCountVars);
    // Variables can be defined inline as well.
    this.mutation.mutate({ petId: ..., reportCount: ..., });

    // You can call `CreateDataConnectMutationResult.mutateAsync()` to execute the Mutation and return a promise with the data returned from the Mutation.
    this.mutation.mutateAsync(updatePetReportCountVars);

    // You can also pass in a `UpdatePetReportCountOptions` object (not function) to `CreateDataConnectMutationResult.mutate()`.
    this.mutation.mutate(updatePetReportCountVars, this.options());
  }
}
```

## ArchivePetByModerator
You can execute the `ArchivePetByModerator` Mutation using the `CreateDataConnectMutationResult` object returned by the following Mutation injector (which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts)):
```javascript
injectArchivePetByModerator(options?: ArchivePetByModeratorOptions, injector?: Injector): CreateDataConnectMutationResult<ArchivePetByModeratorData, ArchivePetByModeratorVariables, ArchivePetByModeratorVariables>;
```

### Variables
The `ArchivePetByModerator` Mutation requires an argument of type `ArchivePetByModeratorVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface ArchivePetByModeratorVariables {
  petId: UUIDString;
}
```
### Return Type
Recall that calling the `ArchivePetByModerator` Mutation injector returns a `CreateDataConnectMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `CreateDataConnectMutationResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectMutationResult.isPending()`, `CreateDataConnectMutationResult.isSuccess()`, and `CreateDataConnectMutationResult.isError()` functions.

To execute the Mutation, call `CreateDataConnectMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation. 

To access the data returned by a Mutation, use the `CreateDataConnectMutationResult.data()` function. The data for the `ArchivePetByModerator` Mutation is of type `ArchivePetByModeratorData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface ArchivePetByModeratorData {
  pet_update?: Pet_Key | null;
}
```

You can also call `CreateDataConnectMutationResult.mutateAsync()`, which executes the Mutation and returns a promise with the data returned from the Mutation. To learn more, see the [TanStack Angular Query documentation](https://tanstack.com/query/latest/docs/framework/angular/guides/mutations#promises).

To learn more about the `CreateDataConnectMutationResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectMutation) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectmutation).

### Using `ArchivePetByModerator`'s Mutation injector

```javascript
... // other imports
import { connectorConfig, ArchivePetByModeratorVariables } from '@dataconnect/generated';
import { injectArchivePetByModerator, ArchivePetByModeratorOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Mutation. -->
    @if (mutation.isPending()) {
      Loading...
    }
    @if (mutation.error()) {
      An error has occurred: {{ mutation.error() }}
    }
    <!-- If the Mutation is successful, you can access the data returned using
      the CreateDataConnectMutationResult.data() function. -->
    @if (mutation.data(); as data) {
      <!-- Use your data to display something -->
      <div>Mutation successful!</div>
    }
    <!-- Let's create a button that executes our mutation when clicked. -->
    <button
      (disabled)="mutation.isPending()"
      (click)="executeMutation()"
    >
      {{ mutation.isPending() ? 'Pending...' : 'Mutate!' }}
    </button>
  `,
})
export class MyComponent {
  // Call the Mutation injector function to get a `CreateDataConnectMutationResult` object which holds the state of your Mutation.
  mutation = injectArchivePetByModerator();

  // You can also pass in a `ArchivePetByModeratorOptions` function (not object) to the Mutation injector function.
  options: ArchivePetByModeratorOptions = () => {
    return {
      onSuccess: () => { console.log('Mutation succeeded!'); }
    };
  };
  mutation = injectArchivePetByModerator(this.options);

  // After calling the Mutation injector function, you must call `CreateDataConnectMutationResult.mutate()` to execute the Mutation.
  executeMutation() {
    // The `ArchivePetByModerator` Mutation requires an argument of type `ArchivePetByModeratorVariables`:
    const archivePetByModeratorVars: ArchivePetByModeratorVariables = {
      petId: ..., 
    };
    this.mutation.mutate(archivePetByModeratorVars);
    // Variables can be defined inline as well.
    this.mutation.mutate({ petId: ..., });

    // You can call `CreateDataConnectMutationResult.mutateAsync()` to execute the Mutation and return a promise with the data returned from the Mutation.
    this.mutation.mutateAsync(archivePetByModeratorVars);

    // You can also pass in a `ArchivePetByModeratorOptions` object (not function) to `CreateDataConnectMutationResult.mutate()`.
    this.mutation.mutate(archivePetByModeratorVars, this.options());
  }
}
```

## MarkUnderReviewNotificationSent
You can execute the `MarkUnderReviewNotificationSent` Mutation using the `CreateDataConnectMutationResult` object returned by the following Mutation injector (which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts)):
```javascript
injectMarkUnderReviewNotificationSent(options?: MarkUnderReviewNotificationSentOptions, injector?: Injector): CreateDataConnectMutationResult<MarkUnderReviewNotificationSentData, MarkUnderReviewNotificationSentVariables, MarkUnderReviewNotificationSentVariables>;
```

### Variables
The `MarkUnderReviewNotificationSent` Mutation requires an argument of type `MarkUnderReviewNotificationSentVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface MarkUnderReviewNotificationSentVariables {
  petId: UUIDString;
}
```
### Return Type
Recall that calling the `MarkUnderReviewNotificationSent` Mutation injector returns a `CreateDataConnectMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `CreateDataConnectMutationResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectMutationResult.isPending()`, `CreateDataConnectMutationResult.isSuccess()`, and `CreateDataConnectMutationResult.isError()` functions.

To execute the Mutation, call `CreateDataConnectMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation. 

To access the data returned by a Mutation, use the `CreateDataConnectMutationResult.data()` function. The data for the `MarkUnderReviewNotificationSent` Mutation is of type `MarkUnderReviewNotificationSentData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface MarkUnderReviewNotificationSentData {
  pet_update?: Pet_Key | null;
}
```

You can also call `CreateDataConnectMutationResult.mutateAsync()`, which executes the Mutation and returns a promise with the data returned from the Mutation. To learn more, see the [TanStack Angular Query documentation](https://tanstack.com/query/latest/docs/framework/angular/guides/mutations#promises).

To learn more about the `CreateDataConnectMutationResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectMutation) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectmutation).

### Using `MarkUnderReviewNotificationSent`'s Mutation injector

```javascript
... // other imports
import { connectorConfig, MarkUnderReviewNotificationSentVariables } from '@dataconnect/generated';
import { injectMarkUnderReviewNotificationSent, MarkUnderReviewNotificationSentOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Mutation. -->
    @if (mutation.isPending()) {
      Loading...
    }
    @if (mutation.error()) {
      An error has occurred: {{ mutation.error() }}
    }
    <!-- If the Mutation is successful, you can access the data returned using
      the CreateDataConnectMutationResult.data() function. -->
    @if (mutation.data(); as data) {
      <!-- Use your data to display something -->
      <div>Mutation successful!</div>
    }
    <!-- Let's create a button that executes our mutation when clicked. -->
    <button
      (disabled)="mutation.isPending()"
      (click)="executeMutation()"
    >
      {{ mutation.isPending() ? 'Pending...' : 'Mutate!' }}
    </button>
  `,
})
export class MyComponent {
  // Call the Mutation injector function to get a `CreateDataConnectMutationResult` object which holds the state of your Mutation.
  mutation = injectMarkUnderReviewNotificationSent();

  // You can also pass in a `MarkUnderReviewNotificationSentOptions` function (not object) to the Mutation injector function.
  options: MarkUnderReviewNotificationSentOptions = () => {
    return {
      onSuccess: () => { console.log('Mutation succeeded!'); }
    };
  };
  mutation = injectMarkUnderReviewNotificationSent(this.options);

  // After calling the Mutation injector function, you must call `CreateDataConnectMutationResult.mutate()` to execute the Mutation.
  executeMutation() {
    // The `MarkUnderReviewNotificationSent` Mutation requires an argument of type `MarkUnderReviewNotificationSentVariables`:
    const markUnderReviewNotificationSentVars: MarkUnderReviewNotificationSentVariables = {
      petId: ..., 
    };
    this.mutation.mutate(markUnderReviewNotificationSentVars);
    // Variables can be defined inline as well.
    this.mutation.mutate({ petId: ..., });

    // You can call `CreateDataConnectMutationResult.mutateAsync()` to execute the Mutation and return a promise with the data returned from the Mutation.
    this.mutation.mutateAsync(markUnderReviewNotificationSentVars);

    // You can also pass in a `MarkUnderReviewNotificationSentOptions` object (not function) to `CreateDataConnectMutationResult.mutate()`.
    this.mutation.mutate(markUnderReviewNotificationSentVars, this.options());
  }
}
```

## MarkArchivedNotificationSent
You can execute the `MarkArchivedNotificationSent` Mutation using the `CreateDataConnectMutationResult` object returned by the following Mutation injector (which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts)):
```javascript
injectMarkArchivedNotificationSent(options?: MarkArchivedNotificationSentOptions, injector?: Injector): CreateDataConnectMutationResult<MarkArchivedNotificationSentData, MarkArchivedNotificationSentVariables, MarkArchivedNotificationSentVariables>;
```

### Variables
The `MarkArchivedNotificationSent` Mutation requires an argument of type `MarkArchivedNotificationSentVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface MarkArchivedNotificationSentVariables {
  petId: UUIDString;
}
```
### Return Type
Recall that calling the `MarkArchivedNotificationSent` Mutation injector returns a `CreateDataConnectMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `CreateDataConnectMutationResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectMutationResult.isPending()`, `CreateDataConnectMutationResult.isSuccess()`, and `CreateDataConnectMutationResult.isError()` functions.

To execute the Mutation, call `CreateDataConnectMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation. 

To access the data returned by a Mutation, use the `CreateDataConnectMutationResult.data()` function. The data for the `MarkArchivedNotificationSent` Mutation is of type `MarkArchivedNotificationSentData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface MarkArchivedNotificationSentData {
  pet_update?: Pet_Key | null;
}
```

You can also call `CreateDataConnectMutationResult.mutateAsync()`, which executes the Mutation and returns a promise with the data returned from the Mutation. To learn more, see the [TanStack Angular Query documentation](https://tanstack.com/query/latest/docs/framework/angular/guides/mutations#promises).

To learn more about the `CreateDataConnectMutationResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectMutation) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectmutation).

### Using `MarkArchivedNotificationSent`'s Mutation injector

```javascript
... // other imports
import { connectorConfig, MarkArchivedNotificationSentVariables } from '@dataconnect/generated';
import { injectMarkArchivedNotificationSent, MarkArchivedNotificationSentOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Mutation. -->
    @if (mutation.isPending()) {
      Loading...
    }
    @if (mutation.error()) {
      An error has occurred: {{ mutation.error() }}
    }
    <!-- If the Mutation is successful, you can access the data returned using
      the CreateDataConnectMutationResult.data() function. -->
    @if (mutation.data(); as data) {
      <!-- Use your data to display something -->
      <div>Mutation successful!</div>
    }
    <!-- Let's create a button that executes our mutation when clicked. -->
    <button
      (disabled)="mutation.isPending()"
      (click)="executeMutation()"
    >
      {{ mutation.isPending() ? 'Pending...' : 'Mutate!' }}
    </button>
  `,
})
export class MyComponent {
  // Call the Mutation injector function to get a `CreateDataConnectMutationResult` object which holds the state of your Mutation.
  mutation = injectMarkArchivedNotificationSent();

  // You can also pass in a `MarkArchivedNotificationSentOptions` function (not object) to the Mutation injector function.
  options: MarkArchivedNotificationSentOptions = () => {
    return {
      onSuccess: () => { console.log('Mutation succeeded!'); }
    };
  };
  mutation = injectMarkArchivedNotificationSent(this.options);

  // After calling the Mutation injector function, you must call `CreateDataConnectMutationResult.mutate()` to execute the Mutation.
  executeMutation() {
    // The `MarkArchivedNotificationSent` Mutation requires an argument of type `MarkArchivedNotificationSentVariables`:
    const markArchivedNotificationSentVars: MarkArchivedNotificationSentVariables = {
      petId: ..., 
    };
    this.mutation.mutate(markArchivedNotificationSentVars);
    // Variables can be defined inline as well.
    this.mutation.mutate({ petId: ..., });

    // You can call `CreateDataConnectMutationResult.mutateAsync()` to execute the Mutation and return a promise with the data returned from the Mutation.
    this.mutation.mutateAsync(markArchivedNotificationSentVars);

    // You can also pass in a `MarkArchivedNotificationSentOptions` object (not function) to `CreateDataConnectMutationResult.mutate()`.
    this.mutation.mutate(markArchivedNotificationSentVars, this.options());
  }
}
```

## MarkRestoredNotificationSent
You can execute the `MarkRestoredNotificationSent` Mutation using the `CreateDataConnectMutationResult` object returned by the following Mutation injector (which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts)):
```javascript
injectMarkRestoredNotificationSent(options?: MarkRestoredNotificationSentOptions, injector?: Injector): CreateDataConnectMutationResult<MarkRestoredNotificationSentData, MarkRestoredNotificationSentVariables, MarkRestoredNotificationSentVariables>;
```

### Variables
The `MarkRestoredNotificationSent` Mutation requires an argument of type `MarkRestoredNotificationSentVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface MarkRestoredNotificationSentVariables {
  petId: UUIDString;
}
```
### Return Type
Recall that calling the `MarkRestoredNotificationSent` Mutation injector returns a `CreateDataConnectMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `CreateDataConnectMutationResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectMutationResult.isPending()`, `CreateDataConnectMutationResult.isSuccess()`, and `CreateDataConnectMutationResult.isError()` functions.

To execute the Mutation, call `CreateDataConnectMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation. 

To access the data returned by a Mutation, use the `CreateDataConnectMutationResult.data()` function. The data for the `MarkRestoredNotificationSent` Mutation is of type `MarkRestoredNotificationSentData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface MarkRestoredNotificationSentData {
  pet_update?: Pet_Key | null;
}
```

You can also call `CreateDataConnectMutationResult.mutateAsync()`, which executes the Mutation and returns a promise with the data returned from the Mutation. To learn more, see the [TanStack Angular Query documentation](https://tanstack.com/query/latest/docs/framework/angular/guides/mutations#promises).

To learn more about the `CreateDataConnectMutationResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectMutation) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectmutation).

### Using `MarkRestoredNotificationSent`'s Mutation injector

```javascript
... // other imports
import { connectorConfig, MarkRestoredNotificationSentVariables } from '@dataconnect/generated';
import { injectMarkRestoredNotificationSent, MarkRestoredNotificationSentOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Mutation. -->
    @if (mutation.isPending()) {
      Loading...
    }
    @if (mutation.error()) {
      An error has occurred: {{ mutation.error() }}
    }
    <!-- If the Mutation is successful, you can access the data returned using
      the CreateDataConnectMutationResult.data() function. -->
    @if (mutation.data(); as data) {
      <!-- Use your data to display something -->
      <div>Mutation successful!</div>
    }
    <!-- Let's create a button that executes our mutation when clicked. -->
    <button
      (disabled)="mutation.isPending()"
      (click)="executeMutation()"
    >
      {{ mutation.isPending() ? 'Pending...' : 'Mutate!' }}
    </button>
  `,
})
export class MyComponent {
  // Call the Mutation injector function to get a `CreateDataConnectMutationResult` object which holds the state of your Mutation.
  mutation = injectMarkRestoredNotificationSent();

  // You can also pass in a `MarkRestoredNotificationSentOptions` function (not object) to the Mutation injector function.
  options: MarkRestoredNotificationSentOptions = () => {
    return {
      onSuccess: () => { console.log('Mutation succeeded!'); }
    };
  };
  mutation = injectMarkRestoredNotificationSent(this.options);

  // After calling the Mutation injector function, you must call `CreateDataConnectMutationResult.mutate()` to execute the Mutation.
  executeMutation() {
    // The `MarkRestoredNotificationSent` Mutation requires an argument of type `MarkRestoredNotificationSentVariables`:
    const markRestoredNotificationSentVars: MarkRestoredNotificationSentVariables = {
      petId: ..., 
    };
    this.mutation.mutate(markRestoredNotificationSentVars);
    // Variables can be defined inline as well.
    this.mutation.mutate({ petId: ..., });

    // You can call `CreateDataConnectMutationResult.mutateAsync()` to execute the Mutation and return a promise with the data returned from the Mutation.
    this.mutation.mutateAsync(markRestoredNotificationSentVars);

    // You can also pass in a `MarkRestoredNotificationSentOptions` object (not function) to `CreateDataConnectMutationResult.mutate()`.
    this.mutation.mutate(markRestoredNotificationSentVars, this.options());
  }
}
```

## DeleteOldNotifications
You can execute the `DeleteOldNotifications` Mutation using the `CreateDataConnectMutationResult` object returned by the following Mutation injector (which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts)):
```javascript
injectDeleteOldNotifications(options?: DeleteOldNotificationsOptions, injector?: Injector): CreateDataConnectMutationResult<DeleteOldNotificationsData, DeleteOldNotificationsVariables, DeleteOldNotificationsVariables>;
```

### Variables
The `DeleteOldNotifications` Mutation requires an argument of type `DeleteOldNotificationsVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface DeleteOldNotificationsVariables {
  olderThan: TimestampString;
}
```
### Return Type
Recall that calling the `DeleteOldNotifications` Mutation injector returns a `CreateDataConnectMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `CreateDataConnectMutationResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectMutationResult.isPending()`, `CreateDataConnectMutationResult.isSuccess()`, and `CreateDataConnectMutationResult.isError()` functions.

To execute the Mutation, call `CreateDataConnectMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation. 

To access the data returned by a Mutation, use the `CreateDataConnectMutationResult.data()` function. The data for the `DeleteOldNotifications` Mutation is of type `DeleteOldNotificationsData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface DeleteOldNotificationsData {
  notification_deleteMany: number;
}
```

You can also call `CreateDataConnectMutationResult.mutateAsync()`, which executes the Mutation and returns a promise with the data returned from the Mutation. To learn more, see the [TanStack Angular Query documentation](https://tanstack.com/query/latest/docs/framework/angular/guides/mutations#promises).

To learn more about the `CreateDataConnectMutationResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectMutation) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectmutation).

### Using `DeleteOldNotifications`'s Mutation injector

```javascript
... // other imports
import { connectorConfig, DeleteOldNotificationsVariables } from '@dataconnect/generated';
import { injectDeleteOldNotifications, DeleteOldNotificationsOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Mutation. -->
    @if (mutation.isPending()) {
      Loading...
    }
    @if (mutation.error()) {
      An error has occurred: {{ mutation.error() }}
    }
    <!-- If the Mutation is successful, you can access the data returned using
      the CreateDataConnectMutationResult.data() function. -->
    @if (mutation.data(); as data) {
      <!-- Use your data to display something -->
      <div>Mutation successful!</div>
    }
    <!-- Let's create a button that executes our mutation when clicked. -->
    <button
      (disabled)="mutation.isPending()"
      (click)="executeMutation()"
    >
      {{ mutation.isPending() ? 'Pending...' : 'Mutate!' }}
    </button>
  `,
})
export class MyComponent {
  // Call the Mutation injector function to get a `CreateDataConnectMutationResult` object which holds the state of your Mutation.
  mutation = injectDeleteOldNotifications();

  // You can also pass in a `DeleteOldNotificationsOptions` function (not object) to the Mutation injector function.
  options: DeleteOldNotificationsOptions = () => {
    return {
      onSuccess: () => { console.log('Mutation succeeded!'); }
    };
  };
  mutation = injectDeleteOldNotifications(this.options);

  // After calling the Mutation injector function, you must call `CreateDataConnectMutationResult.mutate()` to execute the Mutation.
  executeMutation() {
    // The `DeleteOldNotifications` Mutation requires an argument of type `DeleteOldNotificationsVariables`:
    const deleteOldNotificationsVars: DeleteOldNotificationsVariables = {
      olderThan: ..., 
    };
    this.mutation.mutate(deleteOldNotificationsVars);
    // Variables can be defined inline as well.
    this.mutation.mutate({ olderThan: ..., });

    // You can call `CreateDataConnectMutationResult.mutateAsync()` to execute the Mutation and return a promise with the data returned from the Mutation.
    this.mutation.mutateAsync(deleteOldNotificationsVars);

    // You can also pass in a `DeleteOldNotificationsOptions` object (not function) to `CreateDataConnectMutationResult.mutate()`.
    this.mutation.mutate(deleteOldNotificationsVars, this.options());
  }
}
```

## SoftDeletePet
You can execute the `SoftDeletePet` Mutation using the `CreateDataConnectMutationResult` object returned by the following Mutation injector (which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts)):
```javascript
injectSoftDeletePet(options?: SoftDeletePetOptions, injector?: Injector): CreateDataConnectMutationResult<SoftDeletePetData, SoftDeletePetVariables, SoftDeletePetVariables>;
```

### Variables
The `SoftDeletePet` Mutation requires an argument of type `SoftDeletePetVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface SoftDeletePetVariables {
  petId: UUIDString;
}
```
### Return Type
Recall that calling the `SoftDeletePet` Mutation injector returns a `CreateDataConnectMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `CreateDataConnectMutationResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectMutationResult.isPending()`, `CreateDataConnectMutationResult.isSuccess()`, and `CreateDataConnectMutationResult.isError()` functions.

To execute the Mutation, call `CreateDataConnectMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation. 

To access the data returned by a Mutation, use the `CreateDataConnectMutationResult.data()` function. The data for the `SoftDeletePet` Mutation is of type `SoftDeletePetData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface SoftDeletePetData {
  pet_update?: Pet_Key | null;
}
```

You can also call `CreateDataConnectMutationResult.mutateAsync()`, which executes the Mutation and returns a promise with the data returned from the Mutation. To learn more, see the [TanStack Angular Query documentation](https://tanstack.com/query/latest/docs/framework/angular/guides/mutations#promises).

To learn more about the `CreateDataConnectMutationResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectMutation) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectmutation).

### Using `SoftDeletePet`'s Mutation injector

```javascript
... // other imports
import { connectorConfig, SoftDeletePetVariables } from '@dataconnect/generated';
import { injectSoftDeletePet, SoftDeletePetOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Mutation. -->
    @if (mutation.isPending()) {
      Loading...
    }
    @if (mutation.error()) {
      An error has occurred: {{ mutation.error() }}
    }
    <!-- If the Mutation is successful, you can access the data returned using
      the CreateDataConnectMutationResult.data() function. -->
    @if (mutation.data(); as data) {
      <!-- Use your data to display something -->
      <div>Mutation successful!</div>
    }
    <!-- Let's create a button that executes our mutation when clicked. -->
    <button
      (disabled)="mutation.isPending()"
      (click)="executeMutation()"
    >
      {{ mutation.isPending() ? 'Pending...' : 'Mutate!' }}
    </button>
  `,
})
export class MyComponent {
  // Call the Mutation injector function to get a `CreateDataConnectMutationResult` object which holds the state of your Mutation.
  mutation = injectSoftDeletePet();

  // You can also pass in a `SoftDeletePetOptions` function (not object) to the Mutation injector function.
  options: SoftDeletePetOptions = () => {
    return {
      onSuccess: () => { console.log('Mutation succeeded!'); }
    };
  };
  mutation = injectSoftDeletePet(this.options);

  // After calling the Mutation injector function, you must call `CreateDataConnectMutationResult.mutate()` to execute the Mutation.
  executeMutation() {
    // The `SoftDeletePet` Mutation requires an argument of type `SoftDeletePetVariables`:
    const softDeletePetVars: SoftDeletePetVariables = {
      petId: ..., 
    };
    this.mutation.mutate(softDeletePetVars);
    // Variables can be defined inline as well.
    this.mutation.mutate({ petId: ..., });

    // You can call `CreateDataConnectMutationResult.mutateAsync()` to execute the Mutation and return a promise with the data returned from the Mutation.
    this.mutation.mutateAsync(softDeletePetVars);

    // You can also pass in a `SoftDeletePetOptions` object (not function) to `CreateDataConnectMutationResult.mutate()`.
    this.mutation.mutate(softDeletePetVars, this.options());
  }
}
```

## ResolveReportAsRemoved
You can execute the `ResolveReportAsRemoved` Mutation using the `CreateDataConnectMutationResult` object returned by the following Mutation injector (which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts)):
```javascript
injectResolveReportAsRemoved(options?: ResolveReportAsRemovedOptions, injector?: Injector): CreateDataConnectMutationResult<ResolveReportAsRemovedData, ResolveReportAsRemovedVariables, ResolveReportAsRemovedVariables>;
```

### Variables
The `ResolveReportAsRemoved` Mutation requires an argument of type `ResolveReportAsRemovedVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface ResolveReportAsRemovedVariables {
  reportId: UUIDString;
  note?: string | null;
}
```
### Return Type
Recall that calling the `ResolveReportAsRemoved` Mutation injector returns a `CreateDataConnectMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `CreateDataConnectMutationResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectMutationResult.isPending()`, `CreateDataConnectMutationResult.isSuccess()`, and `CreateDataConnectMutationResult.isError()` functions.

To execute the Mutation, call `CreateDataConnectMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation. 

To access the data returned by a Mutation, use the `CreateDataConnectMutationResult.data()` function. The data for the `ResolveReportAsRemoved` Mutation is of type `ResolveReportAsRemovedData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface ResolveReportAsRemovedData {
  report_update?: Report_Key | null;
}
```

You can also call `CreateDataConnectMutationResult.mutateAsync()`, which executes the Mutation and returns a promise with the data returned from the Mutation. To learn more, see the [TanStack Angular Query documentation](https://tanstack.com/query/latest/docs/framework/angular/guides/mutations#promises).

To learn more about the `CreateDataConnectMutationResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectMutation) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectmutation).

### Using `ResolveReportAsRemoved`'s Mutation injector

```javascript
... // other imports
import { connectorConfig, ResolveReportAsRemovedVariables } from '@dataconnect/generated';
import { injectResolveReportAsRemoved, ResolveReportAsRemovedOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Mutation. -->
    @if (mutation.isPending()) {
      Loading...
    }
    @if (mutation.error()) {
      An error has occurred: {{ mutation.error() }}
    }
    <!-- If the Mutation is successful, you can access the data returned using
      the CreateDataConnectMutationResult.data() function. -->
    @if (mutation.data(); as data) {
      <!-- Use your data to display something -->
      <div>Mutation successful!</div>
    }
    <!-- Let's create a button that executes our mutation when clicked. -->
    <button
      (disabled)="mutation.isPending()"
      (click)="executeMutation()"
    >
      {{ mutation.isPending() ? 'Pending...' : 'Mutate!' }}
    </button>
  `,
})
export class MyComponent {
  // Call the Mutation injector function to get a `CreateDataConnectMutationResult` object which holds the state of your Mutation.
  mutation = injectResolveReportAsRemoved();

  // You can also pass in a `ResolveReportAsRemovedOptions` function (not object) to the Mutation injector function.
  options: ResolveReportAsRemovedOptions = () => {
    return {
      onSuccess: () => { console.log('Mutation succeeded!'); }
    };
  };
  mutation = injectResolveReportAsRemoved(this.options);

  // After calling the Mutation injector function, you must call `CreateDataConnectMutationResult.mutate()` to execute the Mutation.
  executeMutation() {
    // The `ResolveReportAsRemoved` Mutation requires an argument of type `ResolveReportAsRemovedVariables`:
    const resolveReportAsRemovedVars: ResolveReportAsRemovedVariables = {
      reportId: ..., 
      note: ..., // optional
    };
    this.mutation.mutate(resolveReportAsRemovedVars);
    // Variables can be defined inline as well.
    this.mutation.mutate({ reportId: ..., note: ..., });

    // You can call `CreateDataConnectMutationResult.mutateAsync()` to execute the Mutation and return a promise with the data returned from the Mutation.
    this.mutation.mutateAsync(resolveReportAsRemovedVars);

    // You can also pass in a `ResolveReportAsRemovedOptions` object (not function) to `CreateDataConnectMutationResult.mutate()`.
    this.mutation.mutate(resolveReportAsRemovedVars, this.options());
  }
}
```

## DismissReport
You can execute the `DismissReport` Mutation using the `CreateDataConnectMutationResult` object returned by the following Mutation injector (which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts)):
```javascript
injectDismissReport(options?: DismissReportOptions, injector?: Injector): CreateDataConnectMutationResult<DismissReportData, DismissReportVariables, DismissReportVariables>;
```

### Variables
The `DismissReport` Mutation requires an argument of type `DismissReportVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface DismissReportVariables {
  reportId: UUIDString;
}
```
### Return Type
Recall that calling the `DismissReport` Mutation injector returns a `CreateDataConnectMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `CreateDataConnectMutationResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectMutationResult.isPending()`, `CreateDataConnectMutationResult.isSuccess()`, and `CreateDataConnectMutationResult.isError()` functions.

To execute the Mutation, call `CreateDataConnectMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation. 

To access the data returned by a Mutation, use the `CreateDataConnectMutationResult.data()` function. The data for the `DismissReport` Mutation is of type `DismissReportData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface DismissReportData {
  report_update?: Report_Key | null;
}
```

You can also call `CreateDataConnectMutationResult.mutateAsync()`, which executes the Mutation and returns a promise with the data returned from the Mutation. To learn more, see the [TanStack Angular Query documentation](https://tanstack.com/query/latest/docs/framework/angular/guides/mutations#promises).

To learn more about the `CreateDataConnectMutationResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectMutation) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectmutation).

### Using `DismissReport`'s Mutation injector

```javascript
... // other imports
import { connectorConfig, DismissReportVariables } from '@dataconnect/generated';
import { injectDismissReport, DismissReportOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Mutation. -->
    @if (mutation.isPending()) {
      Loading...
    }
    @if (mutation.error()) {
      An error has occurred: {{ mutation.error() }}
    }
    <!-- If the Mutation is successful, you can access the data returned using
      the CreateDataConnectMutationResult.data() function. -->
    @if (mutation.data(); as data) {
      <!-- Use your data to display something -->
      <div>Mutation successful!</div>
    }
    <!-- Let's create a button that executes our mutation when clicked. -->
    <button
      (disabled)="mutation.isPending()"
      (click)="executeMutation()"
    >
      {{ mutation.isPending() ? 'Pending...' : 'Mutate!' }}
    </button>
  `,
})
export class MyComponent {
  // Call the Mutation injector function to get a `CreateDataConnectMutationResult` object which holds the state of your Mutation.
  mutation = injectDismissReport();

  // You can also pass in a `DismissReportOptions` function (not object) to the Mutation injector function.
  options: DismissReportOptions = () => {
    return {
      onSuccess: () => { console.log('Mutation succeeded!'); }
    };
  };
  mutation = injectDismissReport(this.options);

  // After calling the Mutation injector function, you must call `CreateDataConnectMutationResult.mutate()` to execute the Mutation.
  executeMutation() {
    // The `DismissReport` Mutation requires an argument of type `DismissReportVariables`:
    const dismissReportVars: DismissReportVariables = {
      reportId: ..., 
    };
    this.mutation.mutate(dismissReportVars);
    // Variables can be defined inline as well.
    this.mutation.mutate({ reportId: ..., });

    // You can call `CreateDataConnectMutationResult.mutateAsync()` to execute the Mutation and return a promise with the data returned from the Mutation.
    this.mutation.mutateAsync(dismissReportVars);

    // You can also pass in a `DismissReportOptions` object (not function) to `CreateDataConnectMutationResult.mutate()`.
    this.mutation.mutate(dismissReportVars, this.options());
  }
}
```

## RestorePet
You can execute the `RestorePet` Mutation using the `CreateDataConnectMutationResult` object returned by the following Mutation injector (which is defined in [dataconnect-generated/angular/index.d.ts](./index.d.ts)):
```javascript
injectRestorePet(options?: RestorePetOptions, injector?: Injector): CreateDataConnectMutationResult<RestorePetData, RestorePetVariables, RestorePetVariables>;
```

### Variables
The `RestorePet` Mutation requires an argument of type `RestorePetVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface RestorePetVariables {
  petId: UUIDString;
}
```
### Return Type
Recall that calling the `RestorePet` Mutation injector returns a `CreateDataConnectMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `CreateDataConnectMutationResult.status()` function. You can also check for pending / success / error status using the `CreateDataConnectMutationResult.isPending()`, `CreateDataConnectMutationResult.isSuccess()`, and `CreateDataConnectMutationResult.isError()` functions.

To execute the Mutation, call `CreateDataConnectMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation. 

To access the data returned by a Mutation, use the `CreateDataConnectMutationResult.data()` function. The data for the `RestorePet` Mutation is of type `RestorePetData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface RestorePetData {
  pet_update?: Pet_Key | null;
}
```

You can also call `CreateDataConnectMutationResult.mutateAsync()`, which executes the Mutation and returns a promise with the data returned from the Mutation. To learn more, see the [TanStack Angular Query documentation](https://tanstack.com/query/latest/docs/framework/angular/guides/mutations#promises).

To learn more about the `CreateDataConnectMutationResult` object, see the [TanStack Query Firebase documentation](https://docs.page/invertase/tanstack-query-firebase/angular/data-connect/functions/injectDataConnectMutation) and the [TanStack Angular Query documentation](https://tanstack.com/query/v5/docs/framework/angular/reference/functions/injectmutation).

### Using `RestorePet`'s Mutation injector

```javascript
... // other imports
import { connectorConfig, RestorePetVariables } from '@dataconnect/generated';
import { injectRestorePet, RestorePetOptions } from '@dataconnect/generated/angular'
import { DataConnect } from '@angular/fire/data-connect';
import { initializeApp } from '@angular/fire/app';

@Component({
  ... // other component fields
  template: `
    <!-- You can render your component dynamically based on the status of the Mutation. -->
    @if (mutation.isPending()) {
      Loading...
    }
    @if (mutation.error()) {
      An error has occurred: {{ mutation.error() }}
    }
    <!-- If the Mutation is successful, you can access the data returned using
      the CreateDataConnectMutationResult.data() function. -->
    @if (mutation.data(); as data) {
      <!-- Use your data to display something -->
      <div>Mutation successful!</div>
    }
    <!-- Let's create a button that executes our mutation when clicked. -->
    <button
      (disabled)="mutation.isPending()"
      (click)="executeMutation()"
    >
      {{ mutation.isPending() ? 'Pending...' : 'Mutate!' }}
    </button>
  `,
})
export class MyComponent {
  // Call the Mutation injector function to get a `CreateDataConnectMutationResult` object which holds the state of your Mutation.
  mutation = injectRestorePet();

  // You can also pass in a `RestorePetOptions` function (not object) to the Mutation injector function.
  options: RestorePetOptions = () => {
    return {
      onSuccess: () => { console.log('Mutation succeeded!'); }
    };
  };
  mutation = injectRestorePet(this.options);

  // After calling the Mutation injector function, you must call `CreateDataConnectMutationResult.mutate()` to execute the Mutation.
  executeMutation() {
    // The `RestorePet` Mutation requires an argument of type `RestorePetVariables`:
    const restorePetVars: RestorePetVariables = {
      petId: ..., 
    };
    this.mutation.mutate(restorePetVars);
    // Variables can be defined inline as well.
    this.mutation.mutate({ petId: ..., });

    // You can call `CreateDataConnectMutationResult.mutateAsync()` to execute the Mutation and return a promise with the data returned from the Mutation.
    this.mutation.mutateAsync(restorePetVars);

    // You can also pass in a `RestorePetOptions` object (not function) to `CreateDataConnectMutationResult.mutate()`.
    this.mutation.mutate(restorePetVars, this.options());
  }
}
```

