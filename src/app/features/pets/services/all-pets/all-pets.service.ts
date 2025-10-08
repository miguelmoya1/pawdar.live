import { inject, Injectable, resource } from '@angular/core';
import { executeQuery } from '@angular/fire/data-connect';
import { collection, Firestore, getDocs, limit, query, where } from '@angular/fire/firestore';
import { getAllPetsNearbyRef } from '@dataconnect/generated';
import { GEOLOCATION_SERVICE } from '../../../../services';
import { PetEntity } from '../../entities/pet.entity';
import { mapPetToEntity } from '../../mappers/pet.mapper';
import { PETS_GEOHASH_OVERRIDE } from '../common/geohash-override.token';
import { AllPetsService } from './all-pets.service.contract';

@Injectable()
export class AllPetsServiceImpl implements AllPetsService {
  readonly #firestore = inject(Firestore);
  readonly #geolocation = inject(GEOLOCATION_SERVICE);
  readonly #geohashOverride = inject(PETS_GEOHASH_OVERRIDE, { optional: true });
  readonly #petCollection = collection(this.#firestore, 'pets');
  readonly #geohash = () => this.#geohashOverride?.() ?? this.#geolocation.geohash();

  readonly #petsResource = resource<PetEntity[], { geohash?: string }>({
    params: () => ({ geohash: this.#geohash() }),
    loader: async ({ params }) => {
      const geohash = params.geohash;

      if (geohash && geohash.length > 0) {
        const precision = 4;
        const base32 = '0123456789bcdefghjkmnpqrstuvwxyz';
        const prefix = geohash.slice(0, precision);

        const petsRaw = await executeQuery(getAllPetsNearbyRef({ geohash: prefix }));

        return petsRaw.data.pets.map((doc) => mapPetToEntity(doc, doc.id));
      }

      const baseQuery = query(
        this.#petCollection,
        where('deletedAt', '==', null),
        where('status', 'in', ['missing', 'found']),
        limit(50),
      );
      const petSnapshot = await getDocs(baseQuery);
      return petSnapshot.docs.map((doc) => mapPetToEntity(doc.data(), doc.id));
    },
  });

  public readonly petsResource = this.#petsResource.asReadonly();

  public async reload() {
    this.#petsResource.reload();
  }
}
