
import { describe, it, expect } from "vitest";
import request from "supertest";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const app = require("../src/app");

describe("Health API Tests", () => {
  it("should return 200 when API is running", async () => {
    const response = await request(app).get("/api/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      success: true,
      message: "API is running successfully",
    });
  });
});
