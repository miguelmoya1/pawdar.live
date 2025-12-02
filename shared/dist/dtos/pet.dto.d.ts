import { PetSex, PetSize, PetStatus, PetType } from '../constants/pet.constants';
import { SightingDto } from './sighting.dto';
export type PetDto = {
    id: string;
    name: string;
    imagesUrl: string[];
    birthDate: Date;
    type: PetType;
    aiDescription: string | null;
    aiTags: string[];
    description: string | null;
    breed: string | null;
    color: string | null;
    sex: PetSex | null;
    size: PetSize | null;
    status: PetStatus;
    latitude: number | null;
    longitude: number | null;
    reportCount: number;
    ownerId: string;
    owner: {
        id: string;
        name: string;
        image: string | null;
    };
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    distance?: number;
    sightings?: SightingDto[];
};
export type CreatePetDto = {
    name: string;
    birthDate: string;
    imageUrl: string;
};
export type UpdatePetDto = Partial<Pick<PetDto, 'name' | 'imagesUrl' | 'birthDate' | 'type' | 'description' | 'breed' | 'color' | 'sex' | 'size'>>;
export type GetNearbyPetsDto = {
    latitude?: number | null;
    longitude?: number | null;
    radiusKm?: number;
};
export type UpdateStatusPetDto = Pick<PetDto, 'status'> & Partial<Pick<PetDto, 'latitude' | 'longitude'>>;
//# sourceMappingURL=pet.dto.d.ts.map