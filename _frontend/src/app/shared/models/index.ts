// Base DTOs
export type { BaseResponseDto } from './base-response.dto';



// Firebase-specific DTOs (not in shared package)
export type { CreatePetDocument, PetDocument as PetDocumentDto } from './dto/pet-document.dto';
export type { UserDocument as UserDocumentDto } from './dto/user-document.dto';

// Entities
export { NotificationEntity } from './entities/notification.entity';
export { Pet, PetEntity } from './entities/pet.entity';
export { ReportEntity } from './entities/report.entity';
export { Sighting, SightingEntity } from './entities/sighting.entity';
export { UserEntity } from './entities/user.entity';

// Mappers
export { mapNotificationToEntity } from './mappers/notification.mapper';
export { mapPetToEntity } from './mappers/pet.mapper';
export {
  mapCreateReportToFirestore,
  mapReportDocToEntity,
  type FirestoreReport,
} from './mappers/report.mapper';
export { mapSightingToEntity } from './mappers/sighting.mapper';
export { mapUserToEntity } from './mappers/user.mapper';
