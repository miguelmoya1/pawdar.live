import { Injectable, InjectionToken } from '@angular/core';

interface PetsApi {}

export const PETS_API = new InjectionToken<PetsApi>('PETS_API', {
  providedIn: 'root',
  factory: () => new PetsApiImpl(),
});

@Injectable()
class PetsApiImpl {}
