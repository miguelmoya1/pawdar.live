import { Module } from '@nestjs/common';
import { PetController } from './controllers/pet.controller';
import { PetRepository } from './repositories/pet.repository';
import { PetService } from './services/pet.service';

@Module({
  controllers: [PetController],
  providers: [PetService, PetRepository],
  exports: [PetService],
})
export class PetsModule {}
