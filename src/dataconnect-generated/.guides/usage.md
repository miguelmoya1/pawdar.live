# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.


### Angular

The generated SDK creates injectable wrapper functions.

Here's an example:
```
import { injectUpsertUser, injectUpdateUserFcmTokens, injectCreatePet, injectUpdatePet, injectUpdatePetLocation, injectMarkPetAsMissing, injectMarkPetAsFound, injectMarkPetAsSafe, injectDeletePet, injectCreateSighting } from '@dataconnect/generated/angular';

@Component({
  selector: 'my-component',
  ...
})
class MyComponent {
  // The types of these injectors are available in angular/index.d.ts
  private readonly UpsertUserOperation = injectUpsertUser(upsertUserVars);
  private readonly UpdateUserFcmTokensOperation = injectUpdateUserFcmTokens(updateUserFcmTokensVars);
  private readonly CreatePetOperation = injectCreatePet(createPetVars);
  private readonly UpdatePetOperation = injectUpdatePet(updatePetVars);
  private readonly UpdatePetLocationOperation = injectUpdatePetLocation(updatePetLocationVars);
  private readonly MarkPetAsMissingOperation = injectMarkPetAsMissing(markPetAsMissingVars);
  private readonly MarkPetAsFoundOperation = injectMarkPetAsFound(markPetAsFoundVars);
  private readonly MarkPetAsSafeOperation = injectMarkPetAsSafe(markPetAsSafeVars);
  private readonly DeletePetOperation = injectDeletePet(deletePetVars);
  private readonly CreateSightingOperation = injectCreateSighting(createSightingVars);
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
import { upsertUser, updateUserFcmTokens, createPet, updatePet, updatePetLocation, markPetAsMissing, markPetAsFound, markPetAsSafe, deletePet, createSighting } from '@dataconnect/generated';


// Operation UpsertUser:  For variables, look at type UpsertUserVars in ../index.d.ts
const { data } = await UpsertUser(dataConnect, upsertUserVars);

// Operation UpdateUserFcmTokens:  For variables, look at type UpdateUserFcmTokensVars in ../index.d.ts
const { data } = await UpdateUserFcmTokens(dataConnect, updateUserFcmTokensVars);

// Operation CreatePet:  For variables, look at type CreatePetVars in ../index.d.ts
const { data } = await CreatePet(dataConnect, createPetVars);

// Operation UpdatePet:  For variables, look at type UpdatePetVars in ../index.d.ts
const { data } = await UpdatePet(dataConnect, updatePetVars);

// Operation UpdatePetLocation:  For variables, look at type UpdatePetLocationVars in ../index.d.ts
const { data } = await UpdatePetLocation(dataConnect, updatePetLocationVars);

// Operation MarkPetAsMissing:  For variables, look at type MarkPetAsMissingVars in ../index.d.ts
const { data } = await MarkPetAsMissing(dataConnect, markPetAsMissingVars);

// Operation MarkPetAsFound:  For variables, look at type MarkPetAsFoundVars in ../index.d.ts
const { data } = await MarkPetAsFound(dataConnect, markPetAsFoundVars);

// Operation MarkPetAsSafe:  For variables, look at type MarkPetAsSafeVars in ../index.d.ts
const { data } = await MarkPetAsSafe(dataConnect, markPetAsSafeVars);

// Operation DeletePet:  For variables, look at type DeletePetVars in ../index.d.ts
const { data } = await DeletePet(dataConnect, deletePetVars);

// Operation CreateSighting:  For variables, look at type CreateSightingVars in ../index.d.ts
const { data } = await CreateSighting(dataConnect, createSightingVars);


```