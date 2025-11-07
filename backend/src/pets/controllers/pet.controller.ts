import { ZodValidationPipe } from '@/core';
import { Controller, Get, Query, UsePipes } from '@nestjs/common';
import { type GetNearbyPetsDto, GetNearbyPetsSchema } from '@pawdar/shared';
import { PetService } from '../services/pet.service';

@Controller('pets')
export class PetController {
  constructor(private readonly petService: PetService) {}

  @Get('nearby')
  @UsePipes(new ZodValidationPipe(GetNearbyPetsSchema))
  findNearbyPets(@Query() query: GetNearbyPetsDto) {
    return this.petService.getNearby(
      query.latitude,
      query.longitude,
      query.radiusKm,
    );
  }
}
