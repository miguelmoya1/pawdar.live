export type CreateSightingDto = {
  readonly petId: string;
  readonly message: string;
  readonly reporterName?: string;
  readonly location: { lat: number; lng: number };
};
