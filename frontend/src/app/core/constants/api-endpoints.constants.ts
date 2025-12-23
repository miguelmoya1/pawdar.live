import { isDevMode } from '@angular/core';

const BASE_API_PATH = isDevMode() ? 'http://localhost:3000' : 'https://api.pawdar.live';

export const API_ENDPOINTS = {
  USERS: {
    ME: `${BASE_API_PATH}/users/me`,
    UPDATE: `${BASE_API_PATH}/users/me`,
  },
  PETS: {
    LIST: `${BASE_API_PATH}/pets/nearby`,
    OWNED: `${BASE_API_PATH}/pets/owned`,
    DETAILS: {
      BY_ID: (petId: string) => `${BASE_API_PATH}/pets/${petId}` as const,
      UPDATE: {
        BY_ID: (petId: string) => `${BASE_API_PATH}/pets/${petId}` as const,
        STATUS: {
          BY_ID: (petId: string) => `${BASE_API_PATH}/pets/${petId}/status` as const,
        },
      },
      DELETE: {
        BY_ID: (petId: string) => `${BASE_API_PATH}/pets/${petId}` as const,
      },
    },
    CREATE: {
      BASE: `${BASE_API_PATH}/pets`,
    },
  },
} as const;
