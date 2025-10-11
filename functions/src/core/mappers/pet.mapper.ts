import { Pet, PetEntity } from "../models/pet.model";

const isPet = (pet: unknown): pet is Pet => {
  if (typeof pet !== "object" || pet === null) {
    return false;
  }

  const requiredFields = ["name", "description"];

  for (const field of requiredFields) {
    if (!(field in pet)) {
      return false;
    }
  }

  return true;
};

export const mapDataToPet = (data: unknown) => {
  if (!isPet(data)) {
    return undefined;
  }

  return PetEntity.create(data);
};
