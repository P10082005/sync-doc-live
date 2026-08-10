const request = require("supertest");

describe("Document API", () => {
  beforeEach(() => {
    jest.resetModules();
    process.env.API_KEY = "test-key";
  });

  afterEach(() => {
    delete process.env.API_KEY;
    jest.dontMock("../models/Document");
  });

  it("returns 404 when deleting a missing document", async () => {
    const mockedDelete = jest.fn().mockResolvedValue(null);

    jest.doMock("../models/Document", () => ({
      findByIdAndDelete: mockedDelete,
      findById: jest.fn(),
      find: jest.fn(),
    }));

    const { app } = require("../server");

    const res = await request(app)
      .delete("/api/documents/missing-id")
      .set("x-api-key", "test-key");

    expect(mockedDelete).toHaveBeenCalledWith("missing-id");
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: "Document not found" });
  });
});
