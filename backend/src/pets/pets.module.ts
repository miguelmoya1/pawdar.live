import { Module } from '@nestjs/common';
import { PetController } from './controllers/pet.controller';
import { PetMapper } from './mappers/pet.mapper';
import { PetRepository } from './repositories/pet.repository';
import { PetService } from './services/pet.service';

@Module({
  controllers: [PetController],
  providers: [PetService, PetRepository, PetMapper],
  exports: [PetService],
})
export class PetsModule {}
