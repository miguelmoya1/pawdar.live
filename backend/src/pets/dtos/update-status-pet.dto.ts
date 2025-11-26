import type { PetStatus, UpdateStatusPetDto } from '@pawdar/shared';
import { Type } from 'class-transformer';
import { IsEnum, IsNumber, Max, Min, ValidateIf } from 'class-validator';

export class UpdateStatusPetDtoImpl implements UpdateStatusPetDto {
  @IsEnum(['MISSING', 'FOUND', 'SAFE', 'ARCHIVED_BY_MODERATOR'])
  status: PetStatus;

  @ValidateIf((o: UpdateStatusPetDtoImpl) => o.status !== 'SAFE')
  @Type(() => Number)
  @IsNumber()
  @Min(-90)
  @Max(90)
  latitude?: number | null;

  @ValidateIf((o: UpdateStatusPetDtoImpl) => o.status !== 'SAFE')
  @Type(() => Number)
  @IsNumber()
  @Min(-180)
  @Max(180)
  longitude?: number | null;
}
