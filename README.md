# Hexagonal Architecture Backend Template

This repository provides a template for building backend applications using **Hexagonal Architecture**, offering a structured and flexible starting point for TypeScript-based development.

---

## Included Features

- **Core**: Central implementation with decoupled business logic.
- **Ports and Adapters**:
    - **Input Ports**:
        - HTTP for REST using Fastify.
        - HTTP for GraphQL using Apollo Server.
    - **Output Ports**:
        - Database persistence (example using in-memory storage).
- **Functional Example**:
    - Complete flow to demonstrate communication between layers.
- **Testing**:
    - Unit test examples for the core using Jest.

---

## Project Structure

```text
src/
├── core/                # Business logic and main interfaces
├── adapters/            # Adapter implementations
│   ├── http/            # Input adapters (REST and GraphQL)
│   └── db/              # Output adapters (e.g., database)
├── ports/               # Input and output port interfaces
├── config/              # General project configuration
└── tests/               # Automated tests (unit and integration)
```

---

## Technologies Used

- **Node.js**: Runtime environment.
- **Fastify**: Fast and efficient framework for REST APIs.
- **Apollo Server**: Flexible and powerful framework for GraphQL APIs.
- **TypeScript**: Static typing for enhanced safety and productivity.
- **Jest**: For unit and integration testing.
- **pnpm**: Dependency manager optimized for speed and performance.

---

## Getting Started

1. **Clone the Repository**

   ```bash
   git clone https://github.com/interest-protocol/node-backend-template
   ```

2. **Install Dependencies**

   ```bash
   pnpm install
   ```

3. **Build the Project**

   To compile the TypeScript code, run:

   ```bash
   pnpm run build
   ```

4. **Run the Server**

   After building, start the server with:

   ```bash
   pnpm start
   ```

5. **Run Tests**

   Run the tests to verify the template's functionality:

   ```bash
   pnpm test
   ```

---

## Included Examples

- **REST**:
    - Endpoints for creating and listing entities using Fastify.
- **GraphQL**:
    - Example Queries and Mutations using Apollo Server.
- **Persistence**:
    - Example in-memory database implementation for easy testing and prototyping.
- **Testing**:
    - Unit tests for the core using Jest.

---

## Contributing

Feel free to open issues or submit pull requests to improve this template.

