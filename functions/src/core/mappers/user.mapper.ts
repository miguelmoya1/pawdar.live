import { User, UserEntity } from "../models/user.model";

const isUser = (user: unknown): user is User => {
  if (typeof user !== "object" || user === null) {
    return false;
  }

  const requiredFields = ["id", "email"];

  for (const field of requiredFields) {
    if (!(field in user)) {
      return false;
    }
  }

  return true;
};

export const mapDataToUser = (data: unknown) => {
  if (!isUser(data)) {
    return undefined;
  }

  return UserEntity.create(data);
};
