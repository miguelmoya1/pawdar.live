import { Module } from '@nestjs/common';
import { SightingsModule } from '../sightings/sightings.module';
import { UsersModule } from '../users';
import { PetController } from './controllers/pet.controller';
import { PetMapper } from './mappers/pet.mapper';
import { PetRepository } from './repositories/pet.repository';
import { PetService } from './services/pet.service';

@Module({
  imports: [UsersModule, SightingsModule],
  controllers: [PetController],
  providers: [PetService, PetRepository, PetMapper],
})
export class PetsModule {}
