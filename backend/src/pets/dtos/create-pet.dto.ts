import type { CreatePetDto } from '@pawdar/shared';
import { IsDateString, IsString } from 'class-validator';

export class CreatePetDtoImpl implements CreatePetDto {
  @IsString()
  name: string;

  @IsDateString()
  birthDate: string;

  @IsString()
  imageUrl: string;
}
