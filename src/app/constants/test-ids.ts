/**
 * Test IDs for E2E and component testing.
 * Use these constants to ensure consistency across tests.
 *
 * Convention:
 * - Use kebab-case for IDs
 * - Group by feature/page
 * - Prefix with page/feature name for clarity
 *
 * Usage in templates:
 * ```html
 * <button [attr.data-testid]="TEST_IDS.auth.loginButton">Login</button>
 * ```
 *
 * Usage in tests:
 * ```typescript
 * await page.getByTestId(TEST_IDS.auth.loginButton).click();
 * ```
 */
export const TEST_IDS = {
  // Auth
  auth: {
    loginButton: 'auth-login-button',
    logoutButton: 'auth-logout-button',
    googleLoginButton: 'auth-google-login-button',
    emailInput: 'auth-email-input',
    passwordInput: 'auth-password-input',
    userAvatar: 'auth-user-avatar',
    userMenu: 'auth-user-menu',
  },

  // Navigation
  nav: {
    toolbar: 'nav-toolbar',
    homeLink: 'nav-home-link',
    petsLink: 'nav-pets-link',
    profileLink: 'nav-profile-link',
    backButton: 'nav-back-button',
    notificationsButton: 'nav-notifications-button',
    adminButton: 'nav-admin-button',
    settingsButton: 'nav-settings-button',
  },

  // Pet List / Map
  pets: {
    map: 'pets-map',
    listContainer: 'pets-list-container',
    petCard: 'pets-pet-card',
    petCardTitle: 'pets-pet-card-title',
    petCardImage: 'pets-pet-card-image',
    petMarker: 'pets-map-marker',
    createButton: 'pets-create-button',
    filterButton: 'pets-filter-button',
  },

  // Pet Detail
  petDetail: {
    container: 'pet-detail-container',
    name: 'pet-detail-name',
    description: 'pet-detail-description',
    image: 'pet-detail-image',
    status: 'pet-detail-status',

    // Action buttons
    editButton: 'pet-detail-edit-button',
    deleteButton: 'pet-detail-delete-button',
    reportSightingButton: 'pet-detail-report-sighting-button',
    createReportButton: 'pet-detail-create-report-button',
    markAsMissingButton: 'pet-detail-mark-missing-button',
    markAsFoundButton: 'pet-detail-mark-found-button',

    // Tabs/Sections
    infoTab: 'pet-detail-info-tab',
    sightingsTab: 'pet-detail-sightings-tab',
    reportsTab: 'pet-detail-reports-tab',

    // Sightings
    sightingsList: 'pet-detail-sightings-list',
    sightingCard: 'pet-detail-sighting-card',

    // Last seen map
    lastSeenMap: 'pet-detail-last-seen-map',
  },

  // Pet Form (Create/Edit)
  petForm: {
    container: 'pet-form-container',
    nameInput: 'pet-form-name-input',
    descriptionInput: 'pet-form-description-input',
    speciesSelect: 'pet-form-species-select',
    breedInput: 'pet-form-breed-input',
    colorInput: 'pet-form-color-input',
    sexSelect: 'pet-form-sex-select',
    sizeSelect: 'pet-form-size-select',
    birthDateInput: 'pet-form-birth-date-input',
    imageUpload: 'pet-form-image-upload',
    imagePreview: 'pet-form-image-preview',
    submitButton: 'pet-form-submit-button',
    cancelButton: 'pet-form-cancel-button',

    // Validation errors
    nameError: 'pet-form-name-error',
    descriptionError: 'pet-form-description-error',
    imageError: 'pet-form-image-error',
  },

  // Mark as Missing Popup
  markMissing: {
    popup: 'mark-missing-popup',
    mapForm: 'mark-missing-map-form',
    locationInput: 'mark-missing-location-input',
    dateInput: 'mark-missing-date-input',
    notesInput: 'mark-missing-notes-input',
    confirmButton: 'mark-missing-confirm-button',
    cancelButton: 'mark-missing-cancel-button',
  },

  // Report Sighting Popup
  reportSighting: {
    popup: 'report-sighting-popup',
    mapForm: 'report-sighting-map-form',
    locationInput: 'report-sighting-location-input',
    dateInput: 'report-sighting-date-input',
    notesInput: 'report-sighting-notes-input',
    imageUpload: 'report-sighting-image-upload',
    submitButton: 'report-sighting-submit-button',
    cancelButton: 'report-sighting-cancel-button',
  },

  // Create Report Popup
  createReport: {
    popup: 'create-report-popup',
    typeSelect: 'create-report-type-select',
    locationInput: 'create-report-location-input',
    descriptionInput: 'create-report-description-input',
    imageUpload: 'create-report-image-upload',
    submitButton: 'create-report-submit-button',
    cancelButton: 'create-report-cancel-button',
  },

  // Profile
  profile: {
    container: 'profile-container',
    userInfo: 'profile-user-info',
    userName: 'profile-user-name',
    userEmail: 'profile-user-email',
    ownedPetsList: 'profile-owned-pets-list',
    ownedPetsContainer: 'profile-owned-pets-container',
    ownedPetCard: 'profile-owned-pet-card',
    petCard: 'profile-pet-card', // For individual pet cards
    editProfileButton: 'profile-edit-button',
  },

  // Common UI Elements
  common: {
    loading: 'common-loading',
    error: 'common-error',
    successMessage: 'common-success-message',
    errorMessage: 'common-error-message',
    confirmDialog: 'common-confirm-dialog',
    confirmYes: 'common-confirm-yes',
    confirmNo: 'common-confirm-no',
    closeButton: 'common-close-button',
    backButton: 'common-back-button',

    // Map Components
    mapContainer: 'common-map-container',
    mapForm: 'common-map-form',
    mapFormContainer: 'common-map-form-container',
    mapFormInput: 'common-map-form-input',
    mapMarker: 'common-map-marker',
    mapFormMarker: 'common-map-form-marker',

    // Image Form (reusable)
    imageForm: 'common-image-form',
    imageFormContainer: 'common-image-form-container',
    imageFormInput: 'common-image-form-input',
    imageFormPreview: 'common-image-form-preview',
    imageFormClear: 'common-image-form-clear',
    imageUploadButton: 'common-image-upload-button',
    imageUploadInput: 'common-image-upload-input',

    // Cooldown Button
    cooldownButton: 'common-cooldown-button',
    cooldownTimer: 'common-cooldown-timer',
  },
} as const;

/**
 * Helper type to extract all test IDs as a union type.
 * Useful for type-safe test ID validation.
 */
export type TestId =
  (typeof TEST_IDS)[keyof typeof TEST_IDS][keyof (typeof TEST_IDS)[keyof typeof TEST_IDS]];

/**
 * Helper function to generate dynamic test IDs with parameters.
 *
 * @example
 * ```typescript
 * // In template:
 * <div [attr.data-testid]="testId('pet-card', pet.id)">
 *
 * // In test:
 * await page.getByTestId(testId('pet-card', '123')).click();
 * ```
 */
export function testId(base: string, ...args: (string | number)[]): string {
  return args.length > 0 ? `${base}-${args.join('-')}` : base;
}
