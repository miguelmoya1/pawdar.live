export const APP_ROUTES = {
  HOME: () => ['/'],
  PROFILE: {
    ME: () => ['/profile'],
  },
  NOTIFICATIONS: {
    LIST: () => ['/notifications'],
  },
  PETS: {
    LIST: () => ['/pets'],
    NEW: () => ['pets', 'new'],
    DETAIL: (petId: string) => ['pets', petId],
    EDIT: (petId: string) => ['pets', petId, 'edit'],
  },
};
