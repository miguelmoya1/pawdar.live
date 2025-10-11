import { GeoPoint, Timestamp } from "firebase-admin/firestore";
import { describe, expect, it } from "vitest";
import { PetType } from "../../constants/pet.constants";
import { Pet, PetEntity } from "./pet.model";

describe("PetEntity", () => {
  it("creates with provided fields", () => {
    const now = Timestamp.fromMillis(1000);
    const payload: Pet = {
      ownerId: "uid",
      name: "Buddy",
      imagesUrl: ["http://example"],
      description: "desc",
      status: "missing",
      type: PetType.DOG,
      breed: "mix",
      sex: "male",
      color: "brown",
      size: "small",
      location: new GeoPoint(1, 2),
      lastLocationUpdate: now,
      geohash: "u",
      createdAt: now,
      birthDate: now,
    };
    const pet = PetEntity.create(payload);
    expect(pet.name).toBe("Buddy");
    expect(pet.type).toBe(PetType.DOG);
    expect(pet.status).toBe("missing");
  });
});
