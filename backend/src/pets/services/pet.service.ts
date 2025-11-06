import { Injectable } from '@nestjs/common';
import { PetRepository } from '../repositories/pet.repository';

@Injectable()
export class PetService {
  constructor(private _petRepository: PetRepository) {}

  public async getNearby(latitude: number, longitude: number, radiusKm = 5) {
    const radiusInMeters = radiusKm * 1000;

    return await this._petRepository.findNearby(
      latitude,
      longitude,
      radiusInMeters,
    );
  }
}
