// Base DTOs
export type { BaseResponseDto } from './base-response.dto';

// Entities
export { NotificationEntity } from './entities/notification.entity';
export { PetEntity, Pet } from './entities/pet.entity';
export { ReportEntity } from './entities/report.entity';
export { SightingEntity, Sighting } from './entities/sighting.entity';
export { UserEntity } from './entities/user.entity';

// DTOs
export type { CreatePetDto } from './dto/create-pet.dto';
export type { PetDocument as PetDocumentDto, CreatePetDocument } from './dto/pet-document.dto';
export type { Pet as PetDto } from './dto/pet.dto';
export type { UpdatePetDto } from './dto/update-pet.dto';
export type { CreateReportDto } from './dto/create-report.dto';
export type { CreateSightingDto } from './dto/create-sighting.dto';
export type { UserDocument as UserDocumentDto, CreateUserDto, UserRole } from './dto/user-document.dto';

// Mappers
export { mapNotificationToEntity } from './mappers/notification.mapper';
export { mapPetToEntity } from './mappers/pet.mapper';
export { mapReportDocToEntity, mapCreateReportToFirestore, type FirestoreReport } from './mappers/report.mapper';
export { mapSightingToEntity } from './mappers/sighting.mapper';
export { mapUserToEntity } from './mappers/user.mapper';
