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
  UsePipes,
} from '@nestjs/common';
import {
  type CreatePetDto,
  CreatePetDtoSchema,
  type GetNearbyPetsDto,
  GetNearbyPetsSchema,
  type UpdatePetDto,
  UpdatePetDtoSchema,
  type UpdateStatusPetDto,
  UpdateStatusPetDtoSchema,
  type UserDto,
} from '@pawdar/shared';
import { ZodValidationPipe } from '../../core/pipes/zod.pipe';
import { AuthGuard, OptionalAuthGuard, User } from '../../users';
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

  @Post()
  @UseGuards(AuthGuard)
  @UsePipes(new ZodValidationPipe(CreatePetDtoSchema))
  public async createPet(
    @Body() createPetDto: CreatePetDto,
    @User() user: UserDto,
  ) {
    return this.petService.create(createPetDto, user);
  }

  @Patch(':petId')
  @UseGuards(AuthGuard)
  @UsePipes(new ZodValidationPipe(UpdatePetDtoSchema))
  public async updatePet(
    @Param('petId') petId: string,
    @Body() updatePetDto: UpdatePetDto,
    @User() user: UserDto,
  ) {
    return this.petService.update(petId, updatePetDto, user);
  }

  @Put(':petId/status')
  @UseGuards(AuthGuard)
  @UsePipes(new ZodValidationPipe(UpdateStatusPetDtoSchema))
  public async updatePetStatus(
    @Param('petId') petId: string,
    @Body() updatePetStatusDto: UpdateStatusPetDto,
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
