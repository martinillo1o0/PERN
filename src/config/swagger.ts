import swaggerJsdoc from "swagger-jsdoc";

const options: swaggerJsdoc.Options = {
    definition: {
        openapi: "3.0.0",

        info: {
            title: "API REST de Productos",
            version: "1.0.0",
            description: "API REST para la gestión de productos utilizando Express, TypeScript, Sequelize y PostgreSQL."
        },

        servers: [
            {
                url: "http://localhost:4002",
                description: "Servidor de desarrollo"
            }
        ],

        tags: [
            {
                name: "Products",
                description: "Endpoints para la gestión de productos"
            }
        ]
    },

    apis: ["./src/router.ts"]
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;