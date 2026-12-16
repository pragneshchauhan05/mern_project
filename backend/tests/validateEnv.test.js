
import { describe, it, expect } from "vitest";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const validateEnv = require("../src/utils/validateEnv");

describe("Environment Validation Tests", () => {
  it("should pass when all required variables are present", () => {
    const originalMongoURI = process.env.MONGO_URI;
    const originalClientURL = process.env.CLIENT_URL;

    process.env.MONGO_URI = "mongodb://localhost:27017/test";
    process.env.CLIENT_URL = "http://localhost:5173";

    expect(validateEnv()).toBeUndefined();

    process.env.MONGO_URI = originalMongoURI;
    process.env.CLIENT_URL = originalClientURL;
  });

  it("should throw error when MONGO_URI is missing", () => {
    const originalMongoURI = process.env.MONGO_URI;

    delete process.env.MONGO_URI;

    expect(() => validateEnv()).toThrow(
      "Missing environment variables: MONGO_URI"
    );

    if (originalMongoURI === undefined) {
      delete process.env.MONGO_URI;
    } else {
      process.env.MONGO_URI = originalMongoURI;
    }
  });
});
