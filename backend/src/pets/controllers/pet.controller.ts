import { ZodValidationPipe } from '@/core';
import { Controller, Get, Query, UsePipes } from '@nestjs/common';
import { PetService } from '../services/pet.service';

@Controller('pets')
export class PetController {
  constructor(private readonly petService: PetService) {}

  @Get('nearby')
  @UsePipes(new ZodValidationPipe(GetNearbyPetsSchema)) // Valida ?lat= y ?lng=
  findNearbyPets(@Query() query: GetNearbyPetsDto) {
    return this.petService.getNearby(query.lat, query.lng, query.radius);
  }
}
