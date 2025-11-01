// Re-export from shared models
export { Sighting, SightingEntity } from '@/shared/models';
export type { CreateSightingDto } from '@pawdar/shared';

// Data access services
export { CREATE_SIGHTING_SERVICE } from './data-access/create-sighting/create-sighting.service.contract';
export { SIGHTINGS_SERVICE } from './data-access/sightings/sightings.service.contract';
