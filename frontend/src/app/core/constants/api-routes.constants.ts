export const API_ROUTES = {
  HOME: () => ['/'] as const,
  PROFILE: {
    ME: () => ['/profile'] as const,
  },
  PETS: {
    LIST: () => ['/pets'] as const,
  },
} as const;
