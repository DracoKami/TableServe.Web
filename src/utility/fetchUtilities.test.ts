import { describe, it, expect } from "vitest";
import {
  translateStatusToErrorMessage,
  checkStatus,
  parseJSON,
} from "./fetchUtilities";

describe("translateStatusToErrorMessage", () => {
  it("asks the user to sign in again on 401", () => {
    expect(translateStatusToErrorMessage(401)).toBe("Please sign in again.");
  });

  it("reports a permissions problem on 403", () => {
    expect(translateStatusToErrorMessage(403)).toBe(
      "You do not have permission to view the data requested.",
    );
  });

  it("falls back to the generic message on 500", () => {
    expect(translateStatusToErrorMessage(500)).toBe(
      "There was an error saving or retrieving data.",
    );
  });

  it("falls back to the generic message on 404", () => {
    expect(translateStatusToErrorMessage(404)).toBe(
      "There was an error saving or retrieving data.",
    );
  });
});

describe("checkStatus", () => {
  it("returns the response unchanged when it's ok", async () => {
    const response = new Response("{}", { status: 200 });
    await expect(checkStatus(response)).resolves.toBe(response);
  });

  it("throws the generic message on 404", async () => {
    await expect(
      checkStatus(new Response("", { status: 404 })),
    ).rejects.toThrow("There was an error saving or retrieving data.");
  });

  it("throws the sign-in message on 401", async () => {
    await expect(
      checkStatus(new Response("", { status: 401 })),
    ).rejects.toThrow("Please sign in again.");
  });
});

describe("fetchUtilities parseJSON", () => {
  it("parses a JSON body into an object", async () => {
    const response = new Response('{"id": 1, "name": "Fries"}');
    await expect(parseJSON(response)).resolves.toEqual({
      id: 1,
      name: "Fries",
    });
  });

  it("rejects when the body is not valid JSON", async () => {
    await expect(parseJSON(new Response(""))).rejects.toThrow();
  });

  it("rejects when the body is HTML rather than JSON", async () => {
    await expect(
      parseJSON(new Response("<!DOCTYPE html><h1>502 Bad Gateway</h1>")),
    ).rejects.toThrow();
  });
});
