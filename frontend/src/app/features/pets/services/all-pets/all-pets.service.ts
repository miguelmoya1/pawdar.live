import { inject, Injectable, resource } from '@angular/core';
import {
  collection,
  Firestore,
  getDocs,
  limit,
  orderBy,
  query,
  where,
} from '@angular/fire/firestore';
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
  readonly #geohash = () =>
    this.#geohashOverride?.() ?? this.#geolocation.geohash();

  readonly #petsResource = resource<PetEntity[], { geohash?: string }>({
    params: () => ({ geohash: this.#geohash() }),
    loader: async ({ params }) => {
      const geohash = params.geohash;

      if (geohash && geohash.length > 0) {
        const precision = 4;
        const base32 = '0123456789bcdefghjkmnpqrstuvwxyz';
        const prefix = geohash.slice(0, precision);
        const nextPrefix = (() => {
          const chars = prefix.split('');
          for (let i = chars.length - 1; i >= 0; i--) {
            const idx = base32.indexOf(chars[i]);
            if (idx === -1) return undefined;
            if (idx < base32.length - 1) {
              chars[i] = base32[idx + 1];
              return chars.slice(0, i + 1).join('');
            }
          }
          return undefined;
        })();

        if (!nextPrefix) return [];

        const q = query(
          this.#petCollection,
          limit(50),
          where('deletedAt', '==', null),
          where('status', 'in', ['missing', 'found']),
          orderBy('geohash'),
          where('geohash', '>=', prefix),
          where('geohash', '<', nextPrefix),
        );

        const snap = await getDocs(q);
        return snap.docs.map((doc) => mapPetToEntity(doc.data(), doc.id));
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
