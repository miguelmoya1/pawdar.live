import { Timestamp } from "firebase-admin/firestore";
import { describe, expect, it } from "vitest";
import { UserEntity } from "../index";

describe("UserEntity", () => {
  it("creates and exposes fields", () => {
    const now = Timestamp.fromMillis(1000);
    const user = UserEntity.create({
      email: "a@b.com",
      username: "usr",
      role: "user",
      createdAt: now,
      lastLogin: now,
    });
    expect(user.email).toBe("a@b.com");
    expect(user.username).toBe("usr");
    expect(user.role).toBe("user");
  });

  it("isAdmin returns true only for admin", () => {
    const now = Timestamp.fromMillis(1000);
    const admin = UserEntity.create({
      email: "a@b.com",
      username: "admin",
      role: "admin",
      createdAt: now,
    });
    const regular = UserEntity.create({
      email: "b@c.com",
      username: "user",
      role: "user",
      createdAt: now,
    });
    expect(admin.isAdmin()).toBe(true);
    expect(regular.isAdmin()).toBe(false);
  });
});
