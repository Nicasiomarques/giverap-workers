import swaggerJSDoc from "swagger-jsdoc";

const swaggerDefinition = {
  openapi: "3.0.0",
  info: {
    title: "WW Server API Documentation",
    version: "1.0.0",
    description: "API documentation for the WW Server",
  },
  servers: [
    {
      url: `http://localhost:${process.env.PORT || 3000}`,
      description: "Development server",
    },
  ],
  components: {
    schemas: {
      Error: {
        type: "object",
        properties: {
          message: {
            type: "string",
            description: "Error message",
          },
          code: {
            type: "string",
            description: "Error code",
          },
        },
      },
    },
  },
};

const options = {
  swaggerDefinition,
  apis: ["./src/adapters/http/express/*.ts"], // Path to the API routes
};

export const swaggerSpec = swaggerJSDoc(options);
