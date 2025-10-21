# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.





## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { getCurrentUser, getMyPets, getPetById, getPetByIdForOwner, getAllPetsNearby, getMissingPetsNearby, getSightingsByPet, getMyNotifications, getUnreadNotificationsCount, getOldNotifications } from '@dataconnect/generated';


// Operation GetCurrentUser: 
const { data } = await GetCurrentUser(dataConnect);

// Operation GetMyPets:  For variables, look at type GetMyPetsVars in ../index.d.ts
const { data } = await GetMyPets(dataConnect, getMyPetsVars);

// Operation GetPetById:  For variables, look at type GetPetByIdVars in ../index.d.ts
const { data } = await GetPetById(dataConnect, getPetByIdVars);

// Operation GetPetByIdForOwner:  For variables, look at type GetPetByIdForOwnerVars in ../index.d.ts
const { data } = await GetPetByIdForOwner(dataConnect, getPetByIdForOwnerVars);

// Operation GetAllPetsNearby:  For variables, look at type GetAllPetsNearbyVars in ../index.d.ts
const { data } = await GetAllPetsNearby(dataConnect, getAllPetsNearbyVars);

// Operation GetMissingPetsNearby:  For variables, look at type GetMissingPetsNearbyVars in ../index.d.ts
const { data } = await GetMissingPetsNearby(dataConnect, getMissingPetsNearbyVars);

// Operation GetSightingsByPet:  For variables, look at type GetSightingsByPetVars in ../index.d.ts
const { data } = await GetSightingsByPet(dataConnect, getSightingsByPetVars);

// Operation GetMyNotifications:  For variables, look at type GetMyNotificationsVars in ../index.d.ts
const { data } = await GetMyNotifications(dataConnect, getMyNotificationsVars);

// Operation GetUnreadNotificationsCount:  For variables, look at type GetUnreadNotificationsCountVars in ../index.d.ts
const { data } = await GetUnreadNotificationsCount(dataConnect, getUnreadNotificationsCountVars);

// Operation GetOldNotifications:  For variables, look at type GetOldNotificationsVars in ../index.d.ts
const { data } = await GetOldNotifications(dataConnect, getOldNotificationsVars);


```