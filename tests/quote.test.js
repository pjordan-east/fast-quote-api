const request = require("supertest");
const app = require("../src/app");

describe("POST /api/quotes", () => {
  it("returns a quote for valid input", async () => {
    const res = await request(app).post("/api/quotes").send({
      arrivalDate: "2025-01-01",
      returnDate: "2025-01-05",
      carParkId: "carpark-1",
    });

    expect(res.status).toBe(201);
    expect(res.body.quote).toBeDefined();
    expect(res.body.quote.amount).toBeGreaterThan(0);
  });

  it("returns 400 for invalid input", async () => {
    const res = await request(app).post("/api/quotes").send({});

    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Validation failed");
  });
});
