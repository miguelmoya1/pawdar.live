import { GEOLOCATION_SERVICE, PetEntity } from '@/shared';
import { inject, Injectable, resource } from '@angular/core';
import { AllPetsService } from './all-pets.service.contract';

interface BoundingBox {
  minLat: number;
  maxLat: number;
  minLng: number;
  maxLng: number;
}

@Injectable()
export class AllPetsServiceImpl implements AllPetsService {
  readonly #geolocation = inject(GEOLOCATION_SERVICE);

  readonly #petsResource = resource<PetEntity[], BoundingBox | null>({
    params: () => this.#calculateBoundingBox(),
    loader: async ({ params }) => {
      if (!params) {
        return [];
      }

      // TODO: fix this with API
      // const petsRaw = await executeQuery(
      // getAllPetsNearbyRef({
      //   maxLat: params.maxLat,
      //   minLat: params.minLat,
      //   maxLng: params.maxLng,
      //   minLng: params.minLng,
      // }),
      // );

      // return petsRaw.data.pets.map((doc) => mapPetToEntity(doc, doc.id));
      return [];
    },
  });

  public readonly petsResource = this.#petsResource.asReadonly();

  public async reload() {
    this.#petsResource.reload();
  }

  /**
   * Calculate a bounding box around current position (~50km radius)
   * 1 degree latitude ≈ 111km
   * 1 degree longitude ≈ 111km * cos(latitude)
   */
  #calculateBoundingBox(): BoundingBox | null {
    const position = this.#geolocation.position;
    if (!position.hasValue() || !position.value()) {
      return null;
    }

    const coords = position.value().coords;
    const lat = coords.latitude;
    const lng = coords.longitude;

    // Approximately 50km radius
    const radiusInDegrees = 0.45; // ~50km

    return {
      minLat: lat - radiusInDegrees,
      maxLat: lat + radiusInDegrees,
      minLng: lng - radiusInDegrees / Math.cos((lat * Math.PI) / 180),
      maxLng: lng + radiusInDegrees / Math.cos((lat * Math.PI) / 180),
    };
  }
}
