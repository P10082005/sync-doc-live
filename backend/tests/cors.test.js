const request = require("supertest");

describe("CORS configuration", () => {
  afterEach(() => {
    delete process.env.CLIENT_ORIGIN;
    delete require.cache[require.resolve("../server")];
  });

  it("allows wildcard Vercel-style origins", async () => {
    process.env.CLIENT_ORIGIN = "*.vercel.app";
    const { app } = require("../server");

    const response = await request(app)
      .get("/health")
      .set("Origin", "https://syncdoc-live.vercel.app");

    expect(response.status).toBe(200);
    expect(response.headers["access-control-allow-origin"]).toBe("https://syncdoc-live.vercel.app");
  });
});
