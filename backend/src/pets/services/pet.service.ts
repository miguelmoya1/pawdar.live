import { IaService } from '@/core';
import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import type {
  CreatePetDto,
  UpdatePetDto,
  UpdateStatusPetDto,
  UserDto,
} from '@pawdar/shared';
import { SightingsService } from '../../sightings/services/sightings.service';
import { PetMapper } from '../mappers/pet.mapper';
import { PetRepository } from '../repositories/pet.repository';

@Injectable()
export class PetService {
  constructor(
    private _petRepository: PetRepository,
    private _petMapper: PetMapper,
    private _iaService: IaService,
    private sightingsService: SightingsService,
  ) {}

  public async getNearby(
    latitude?: number | null,
    longitude?: number | null,
    radiusKm = 5,
  ) {
    const radiusInMeters = radiusKm * 1000;

    if (latitude == null || longitude == null) {
      const pets = await this._petRepository.findWithoutCoordinates();
      return this._petMapper.toDtoList(pets);
    }

    const pets = await this._petRepository.findNearby(
      latitude,
      longitude,
      radiusInMeters,
    );

    return this._petMapper.toDtoList(pets);
  }

  public async getDetails(
    petId: string,
    user?: UserDto,
    latitude?: number,
    longitude?: number,
  ) {
    const pet = await this._petRepository.findById(petId, latitude, longitude);

    if (!pet) {
      throw new NotFoundException('PET_NOT_FOUND');
    }

    if (pet.status === 'MISSING' || pet.status === 'FOUND') {
      return this._petMapper.toDto(pet);
    }

    if (!user) {
      throw new UnauthorizedException('UNAUTHORIZED_TO_VIEW_PET');
    }

    if (pet.ownerId === user.id) {
      return this._petMapper.toDto(pet);
    }

    if (user.role === 'ADMIN') {
      return this._petMapper.toDto(pet);
    }

    throw new UnauthorizedException('UNAUTHORIZED_TO_VIEW_PET');
  }

  public async getOwned(user: UserDto) {
    const pets = await this._petRepository.findByOwnerId(user.id);

    return this._petMapper.toDtoList(pets);
  }

  public async create(createPetDto: CreatePetDto, user: UserDto) {
    const createPetDtoWithOwner = {
      ...createPetDto,
      ownerId: user.id,
    };

    const petData = await this._iaService.generatePetData(createPetDto);

    if (!petData) {
      throw new InternalServerErrorException('ERROR_GENERATING_PET_DATA');
    }

    try {
      const { imageUrl, ...rest } = createPetDtoWithOwner;

      const pet = await this._petRepository.create({
        ...rest,
        ...petData,
        imagesUrl: [imageUrl],
      });

      return this._petMapper.toDto(pet);
    } catch {
      throw new InternalServerErrorException('ERROR_CREATING_PET');
    }
  }

  public async update(
    petId: string,
    updatePetDto: UpdatePetDto,
    user: UserDto,
  ) {
    const pet = await this._petRepository.findById(petId);

    if (!pet) {
      throw new NotFoundException('PET_NOT_FOUND');
    }

    if (pet.ownerId !== user.id && user.role !== 'ADMIN') {
      throw new UnauthorizedException('UNAUTHORIZED_TO_UPDATE_PET');
    }

    try {
      const updateDto = {
        ...updatePetDto,
        birthDate: updatePetDto.birthDate?.toISOString(),
      };
      const updatedPet = await this._petRepository.update(petId, updateDto);
      return this._petMapper.toDto(updatedPet);
    } catch {
      throw new InternalServerErrorException('ERROR_UPDATING_PET');
    }
  }

  public async updateStatus(
    petId: string,
    updatePetStatusDto: UpdateStatusPetDto,
    user: UserDto,
  ) {
    const pet = await this._petRepository.findById(petId);

    if (!pet) {
      throw new NotFoundException('PET_NOT_FOUND');
    }

    if (pet.ownerId !== user.id && user.role !== 'ADMIN') {
      throw new UnauthorizedException('UNAUTHORIZED_TO_UPDATE_PET_STATUS');
    }

    try {
      const updateData = { ...updatePetStatusDto };

      if (updateData.status === 'SAFE') {
        updateData.latitude = null;
        updateData.longitude = null;
      }

      // Only delete sightings if status CHANGED from MISSING to something else (FOUND, SAFE, etc.)
      const isStatusChanging =
        updateData.status && updateData.status !== pet.status;
      const wasMissing = pet.status === 'MISSING';

      if (isStatusChanging && wasMissing && updateData.status !== 'MISSING') {
        await this.sightingsService.deleteByPetId(petId);
      }

      const updatedPet = await this._petRepository.update(petId, updateData);
      return this._petMapper.toDto(updatedPet);
    } catch {
      throw new InternalServerErrorException('ERROR_UPDATING_PET_STATUS');
    }
  }

  public async delete(petId: string, user: UserDto) {
    const pet = await this._petRepository.findById(petId);

    if (!pet) {
      throw new NotFoundException('PET_NOT_FOUND');
    }

    if (pet.ownerId !== user.id && user.role !== 'ADMIN') {
      throw new UnauthorizedException('UNAUTHORIZED_TO_DELETE_PET');
    }

    try {
      await this._petRepository.delete(petId);
    } catch {
      throw new InternalServerErrorException('ERROR_DELETING_PET');
    }
  }
}
