import { ZodValidationPipe } from '@/core';
import { AuthGuard, OptionalAuthGuard, User } from '@/users';
import {
  Controller,
  Get,
  Param,
  Query,
  UseGuards,
  UsePipes,
} from '@nestjs/common';
import {
  type GetNearbyPetsDto,
  GetNearbyPetsSchema,
  type UserDto,
} from '@pawdar/shared';
import { PetService } from '../services/pet.service';

@Controller('pets')
export class PetController {
  constructor(private readonly petService: PetService) {}

  @Get('nearby')
  @UsePipes(new ZodValidationPipe(GetNearbyPetsSchema))
  public async findNearbyPets(@Query() query: GetNearbyPetsDto) {
    return this.petService.getNearby(
      query.latitude,
      query.longitude,
      query.radiusKm,
    );
  }

  @Get('owned')
  @UseGuards(AuthGuard)
  public async getOwnedPets(@User() user: UserDto) {
    return this.petService.getOwned(user);
  }

  @Get(':petId')
  @UseGuards(OptionalAuthGuard)
  public async getPetDetails(
    @Param('petId') petId: string,
    @User() user: UserDto,
  ) {
    return this.petService.getDetails(petId, user);
  }
}
