import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { PetStatus, UserDto, UserRole } from '@pawdar/shared';
import { PetMapper } from '../mappers/pet.mapper';
import { PetRepository } from '../repositories/pet.repository';

@Injectable()
export class PetService {
  constructor(
    private _petRepository: PetRepository,
    private _petMapper: PetMapper,
  ) {}

  public async getNearby(latitude: number, longitude: number, radiusKm = 5) {
    const radiusInMeters = radiusKm * 1000;

    const pets = await this._petRepository.findNearby(
      latitude,
      longitude,
      radiusInMeters,
    );

    return this._petMapper.toDtoList(pets);
  }

  public async getDetails(petId: string, user?: UserDto) {
    const pet = await this._petRepository.findById(petId);

    if (!pet) {
      throw new NotFoundException('PET_NOT_FOUND');
    }

    if (pet.status === PetStatus.MISSING || pet.status === PetStatus.FOUND) {
      return this._petMapper.toDto(pet);
    }

    if (!user) {
      throw new UnauthorizedException('UNAUTHORIZED_TO_VIEW_PET');
    }

    if (pet.ownerId === user.id) {
      return this._petMapper.toDto(pet);
    }

    if (user.role === UserRole.ADMIN) {
      return this._petMapper.toDto(pet);
    }

    throw new UnauthorizedException('UNAUTHORIZED_TO_VIEW_PET');
  }

  public async getOwned(user: UserDto) {
    const pets = await this._petRepository.findByOwnerId(user.id);

    return this._petMapper.toDtoList(pets);
  }
}
