export const APP_ROUTES = {
  HOME: () => ['/'],
  PROFILE: {
    ME: () => ['/profile'],
  },
  PETS: {
    LIST: () => ['/pets'],
    NEW: () => ['pets', 'new'],
    DETAIL: (petId: string) => ['pets', petId],
    EDIT: (petId: string) => ['pets', petId, 'edit'],
  },
};
