import type { UpdateUserDto } from '@pawdar/shared';
import { IsArray, IsOptional, IsString } from 'class-validator';

export class UpdateUserDtoImpl implements UpdateUserDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  fcmTokens?: string[];
}
