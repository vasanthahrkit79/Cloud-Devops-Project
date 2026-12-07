
const request = require("supertest");
const app = require("../app");

describe("Node.js Task Manager API", () => {

    test("Health check should return UP", async () => {
        const response = await request(app).get("/health");

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe("UP");
    });

    test("Should create a new task", async () => {
        const response = await request(app)
            .post("/api/tasks")
            .send({ title: "Learn Jenkins" });

        expect(response.statusCode).toBe(201);
        expect(response.body.title).toBe("Learn Jenkins");
        expect(response.body.completed).toBe(false);
    });

    test("Should reject empty task title", async () => {
        const response = await request(app)
            .post("/api/tasks")
            .send({ title: "" });

        expect(response.statusCode).toBe(400);
    });

    test("Should return all tasks", async () => {
        const response = await request(app).get("/api/tasks");

        expect(response.statusCode).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });

});