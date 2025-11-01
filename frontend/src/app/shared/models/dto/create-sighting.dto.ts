export type CreateSightingDto = {
  readonly petId: string;
  readonly message: string;
  readonly location: { lat: number; lng: number };
};
