import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { type UserDto } from '@pawdar/shared';
import { AuthGuard, OptionalAuthGuard, User } from '../../users';
import {
  CreatePetDtoImpl,
  GetNearbyPetsDtoImpl,
  UpdatePetDtoImpl,
  UpdateStatusPetDtoImpl,
} from '../dtos';
import { PetService } from '../services/pet.service';

@Controller('pets')
export class PetController {
  constructor(private readonly petService: PetService) {}

  @Get('nearby')
  public async findNearbyPets(@Query() query: GetNearbyPetsDtoImpl) {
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
    @Query('latitude') latitude?: number,
    @Query('longitude') longitude?: number,
  ) {
    return this.petService.getDetails(petId, user, latitude, longitude);
  }

  @Post()
  @UseGuards(AuthGuard)
  public async createPet(
    @Body() createPetDto: CreatePetDtoImpl,
    @User() user: UserDto,
  ) {
    return this.petService.create(createPetDto, user);
  }

  @Patch(':petId')
  @UseGuards(AuthGuard)
  public async updatePet(
    @Param('petId') petId: string,
    @Body() updatePetDto: UpdatePetDtoImpl,
    @User() user: UserDto,
  ) {
    return this.petService.update(petId, updatePetDto, user);
  }

  @Put(':petId/status')
  @UseGuards(AuthGuard)
  public async updatePetStatus(
    @Param('petId') petId: string,
    @Body() updatePetStatusDto: UpdateStatusPetDtoImpl,
    @User() user: UserDto,
  ) {
    return this.petService.updateStatus(petId, updatePetStatusDto, user);
  }

  @Delete(':petId')
  @UseGuards(AuthGuard)
  public async deletePet(@Param('petId') petId: string, @User() user: UserDto) {
    return this.petService.delete(petId, user);
  }
}
