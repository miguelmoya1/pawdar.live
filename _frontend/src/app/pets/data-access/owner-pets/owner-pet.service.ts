import { httpResource } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { mapPetsToEntities } from 'src/app/shared/models/mappers/pet.mapper';
import { OwnerPetService } from './owner-pet.service.contract';

@Injectable()
export class OwnerPetServiceImpl implements OwnerPetService {
  readonly #petsResource = httpResource(
    () => {
      // TODO: Use API
      // const { data } = await executeQuery(getMyPetsRef({ ownerId }));
      // return data.pets.map((doc) => mapPetToEntity(doc, doc.id));
      return undefined;
    },
    {
      parse: mapPetsToEntities,
    },
  );

  public readonly petsResource = this.#petsResource.asReadonly();

  public reload() {
    this.#petsResource.reload();
  }
}
