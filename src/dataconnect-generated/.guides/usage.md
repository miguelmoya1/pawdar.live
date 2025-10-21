# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.


### Angular

The generated SDK creates injectable wrapper functions.

Here's an example:
```
import { injectGetCurrentUser, injectGetMyPets, injectGetPetById, injectGetPetByIdForOwner, injectGetAllPetsNearby, injectGetMissingPetsNearby, injectGetSightingsByPet, injectGetMyNotifications, injectGetUnreadNotificationsCount, injectGetOldNotifications } from '@dataconnect/generated/angular';

@Component({
  selector: 'my-component',
  ...
})
class MyComponent {
  // The types of these injectors are available in angular/index.d.ts
  private readonly GetCurrentUserOperation = injectGetCurrentUser();
  private readonly GetMyPetsOperation = injectGetMyPets(getMyPetsVars);
  private readonly GetPetByIdOperation = injectGetPetById(getPetByIdVars);
  private readonly GetPetByIdForOwnerOperation = injectGetPetByIdForOwner(getPetByIdForOwnerVars);
  private readonly GetAllPetsNearbyOperation = injectGetAllPetsNearby(getAllPetsNearbyVars);
  private readonly GetMissingPetsNearbyOperation = injectGetMissingPetsNearby(getMissingPetsNearbyVars);
  private readonly GetSightingsByPetOperation = injectGetSightingsByPet(getSightingsByPetVars);
  private readonly GetMyNotificationsOperation = injectGetMyNotifications(getMyNotificationsVars);
  private readonly GetUnreadNotificationsCountOperation = injectGetUnreadNotificationsCount(getUnreadNotificationsCountVars);
  private readonly GetOldNotificationsOperation = injectGetOldNotifications(getOldNotificationsVars);
  }
```

Each operation is a wrapper function around Tanstack Query Angular.

Here's an example:
```ts
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'simple-example',
  template: `
    @if (movies.isPending()) {
      Loading...
    }
    @if (movies.error()) {
      An error has occurred: {{ movies.error().message }}
    }
    @if (movies.data(); as data) {
      @for (movie of data.movies ; track
        movie.id) {
      <h1>{{ movie.title }}</h1>
      <p>{{ movie.synopsis }}</p>
      }
    }
  `
})
export class SimpleExampleComponent {
  http = inject(HttpClient)

  movies = injectListMovies();
}
```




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