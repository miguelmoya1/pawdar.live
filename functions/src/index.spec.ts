import { describe, expect, it, vi } from "vitest";

vi.mock("firebase-functions/v2", () => ({
  https: {
    onCall: vi.fn((handler: (data: unknown) => Promise<unknown>) => {
      return async (data: unknown) => handler(data);
    }),
  },
  setGlobalOptions: vi.fn(),
}));

vi.mock("firebase-functions/v2/firestore", () => ({
  onDocumentUpdated: vi.fn(() => vi.fn()),
  onDocumentDeleted: vi.fn(() => vi.fn()),
  onDocumentCreated: vi.fn(() => vi.fn()),
}));

vi.mock("firebase-functions/v2/scheduler", () => ({
  onSchedule: vi.fn(() => vi.fn()),
}));

describe("main index for functions", () => {
  describe("setGlobalOptions", () => {
    it("should set maxInstances to 10", async () => {
      const { setGlobalOptions } = await import("firebase-functions/v2");

      await import("./index");

      expect(setGlobalOptions).toHaveBeenCalledWith({
        maxInstances: 10,
        region: "europe-west1",
      });
    });
  });
});
