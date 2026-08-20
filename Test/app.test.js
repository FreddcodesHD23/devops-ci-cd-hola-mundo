const request = require("supertest");
const app = require("../app");

describe("Prueba de la aplicación Hola Mundo", () => {
    test("GET / debe devolver Hola Mundo", async () => {
        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);
        expect(response.text).toBe("Hola Mundo - DevOps CI/CD");
    });
});