import { firestore } from "firebase-admin";
import { UserRoles } from "../constants/user.constants";

export abstract class User {
  readonly email: string;
  readonly username: string;
  readonly role: UserRoles;
  readonly fcmTokens?: string[];
  readonly createdAt: firestore.Timestamp;
  readonly lastLogin?: firestore.Timestamp;

  protected constructor(user: User) {
    this.email = user.email;
    this.username = user.username;
    this.role = user.role;
    this.createdAt = user.createdAt;
    this.lastLogin = user.lastLogin;
    this.fcmTokens = user.fcmTokens;
  }
}

export class UserEntity extends User {
  public static create(user: User) {
    return new UserEntity(user);
  }

  isAdmin() {
    return this.role === UserRoles.ADMIN;
  }

  hasValidFcmTokens(): this is User & { fcmTokens: string[] } {
    return (
      Array.isArray(this.fcmTokens) &&
      this.fcmTokens.length > 0 &&
      this.fcmTokens.every((t) => typeof t === "string" && t.trim().length > 0)
    );
  }
}
