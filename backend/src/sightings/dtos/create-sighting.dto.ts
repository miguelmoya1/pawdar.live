import { CreateSightingDto } from '@pawdar/shared';
import { IsNumber, IsString, IsUUID } from 'class-validator';

export class CreateSightingDtoImpl implements CreateSightingDto {
  @IsUUID()
  petId: string;

  @IsString()
  message: string;

  @IsNumber()
  latitude: number;

  @IsNumber()
  longitude: number;
}
