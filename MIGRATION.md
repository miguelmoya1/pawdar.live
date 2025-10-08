# Migration: Pet age -> birthDate

Date: 2025-09-21
Status: Applied (no legacy coexistence)

## Summary

We replaced the numeric `age` field in Pet documents with a `birthDate` (`Firestore Timestamp`). Age is now always derived on the client (and can be derived on the server if needed) via the difference in calendar years.

## Rationale

- Persisting `age` leads to stale data as time passes.
- A `birthDate` enables consistent age computation and future features (birthday badges, age ranges, filtering).
- Only one production pet needed manual update, so no dual-write or backfill logic was required.

## Scope of Changes

- Web (Angular):
  - `PetEntity` now exposes `birthDate`, `ageYears` (computed), and `ageLabel` (string for UI).
  - Form switched from numeric input to Material datepicker using `birthDate`.
  - All references to legacy `age` removed.
  - Translation keys `PET_FORM.AGE`, `PET_FORM.AGE_REQUIRED` removed; `PET_FORM.BIRTHDATE`, `PET_FORM.BIRTHDATE_REQUIRED` added.
- Functions (Firebase backend):
  - Domain `Pet` entity now requires `birthDate: firestore.Timestamp`.
  - Mapper and repository types updated (`CreatePetParams` / `UpdatePetParams`).
  - Runtime validation ensures `birthDate` is a `firestore.Timestamp`.

## Manual Data Update

Because there was only one pet document, update executed manually in Firestore console:

1. Open `pets/{petId}`.
2. Remove `age` field if present.
3. Add `birthDate` as a `Timestamp` (UTC midnight if exact time unknown). For an approximate age N years, choose a date like `YYYY-01-01` subtracting N years.

No script or Cloud Function created per product decision to avoid unnecessary complexity.

## Rollback Plan (If Ever Needed)

1. Add optional `age: number` back to the entity & mapper (do NOT remove `birthDate`).
2. Adjust UI to display `age ?? deriveFromBirthDate()`.
3. (Optional) Write a backfill to populate `age` from `birthDate` where missing.
4. Remove once resolved.

## Testing / Verification

- Open pet detail: age displays based on `birthDate` (or '-' if missing).
- Create/Edit pet: datepicker required validation works; submission persists `birthDate`.
- Firestore new docs contain `birthDate` (verify in console) and no `age` field.

## Developer Notes

- All `as any` casts removed in new logic.
- Age calculation must remain centralized in `PetEntity`; do not replicate in components/services.
- If adding server-side processes that rely on age, prefer computing on-the-fly using `birthDate` to avoid divergence.

## Follow Ups (Optional)

- Add filtering by age range (compute from `birthDate` in query or client post-filtering).
- Add birthday notifications (compare month/day with today).

---

This document should remain as historical context; no further action required unless we extend age-related features.
