const request = require("supertest");
const { app } = require("../server");

describe("Auth API", () => {
  it("logs in the seeded demo user", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({ email: "demo@syncdoc.com", password: "demo123" });

    expect(response.status).toBe(200);
    expect(response.body.user.email).toBe("demo@syncdoc.com");
    expect(response.body.token).toBeTruthy();
  });

  it("rejects invalid credentials", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({ email: "demo@syncdoc.com", password: "wrong-password" });

    expect(response.status).toBe(401);
    expect(response.body.error).toBe("Invalid credentials");
  });
});
