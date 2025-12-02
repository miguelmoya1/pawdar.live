export type SightingDto = {
    id: string;
    petId: string;
    message: string;
    latitude: number;
    longitude: number;
    userId: string;
    user?: {
        id: string;
        name: string;
        image: string | null;
    };
    createdAt: Date;
};
export type CreateSightingDto = Partial<Pick<SightingDto, 'petId' | 'message' | 'latitude' | 'longitude'>>;
//# sourceMappingURL=sighting.dto.d.ts.map