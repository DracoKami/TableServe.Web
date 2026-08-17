import { describe, it, expect } from "vitest";
import {
  getTextBackgroundByStatus,
  formatPhoneNumber,
  money,
} from "./formatUtilities";

describe("formatUtilities", () => {
  describe("getTextBackgroundByStatus", () => {
    it("returns secondary for PLACED", () => {
      expect(getTextBackgroundByStatus("PLACED")).toBe("text-bg-secondary");
    });

    it("returns warning for PREPARING", () => {
      expect(getTextBackgroundByStatus("PREPARING")).toBe("text-bg-warning");
    });

    it("returns info for READY", () => {
      expect(getTextBackgroundByStatus("READY")).toBe("text-bg-info");
    });

    it("returns success for SERVED", () => {
      expect(getTextBackgroundByStatus("SERVED")).toBe("text-bg-success");
    });

    it("returns danger for CANCELLED", () => {
      expect(getTextBackgroundByStatus("CANCELLED")).toBe("text-bg-danger");
    });

    it("returns empty string for unknown status", () => {
      expect(getTextBackgroundByStatus("UNKNOWN")).toBe("");
    });
  });

  describe("formatPhoneNumber", () => {
    it("formats a 10-digit phone number", () => {
      expect(formatPhoneNumber("1234567890")).toBe("(123) 456-7890");
    });

    it("returns undefined for empty input", () => {
      expect(formatPhoneNumber("")).toBeUndefined();
    });
  });

  describe("money", () => {
    it("formats a number as USD currency", () => {
      expect(money(1234.5)).toBe("$1,234.50");
    });
  });
});
