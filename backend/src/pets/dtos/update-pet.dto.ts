import { PetSex, PetSize, PetType, UpdatePetDto } from '@pawdar/shared';
import { Type } from 'class-transformer';
import { IsArray, IsDate, IsEnum, IsOptional, IsString } from 'class-validator';

export class UpdatePetDtoImpl implements UpdatePetDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  imagesUrl?: string[];

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  birthDate?: Date;

  @IsOptional()
  @IsEnum(['DOG', 'CAT', 'BIRD', 'RODENT', 'OTHER']) // Hardcoded to match type, or use object if I kept it?
  // I removed the runtime object PetType from shared.
  // So I must use the array of strings.
  type?: PetType;

  @IsOptional()
  @IsString()
  description?: string | null;

  @IsOptional()
  @IsString()
  breed?: string | null;

  @IsOptional()
  @IsString()
  color?: string | null;

  @IsOptional()
  @IsEnum(['MALE', 'FEMALE'])
  sex?: PetSex | null;

  @IsOptional()
  @IsEnum(['SMALL', 'MEDIUM', 'LARGE'])
  size?: PetSize | null;
}
