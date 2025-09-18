# Todo List API

A simple REST API for managing a todo list built with Express.js and TypeScript.

## Features

- Create, read, update, and delete todo items
- RESTful API endpoints
- TypeScript support
- CORS enabled
- JSON request/response format

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd todo-list-api
```

2. Install dependencies using pnpm:
```bash
pnpm install
```

## Usage

### Development
To start the development server with auto-reload:
```bash
pnpm run dev
```

### Production
To start the production server:
```bash
pnpm run start
```

The server will run on `http://localhost:3000`

## Architecture

This API follows a modular architecture pattern with clear separation of concerns:

- **Routes**: Handle HTTP requests and responses
- **Services**: Contain business logic and data operations
- **Types**: Define TypeScript interfaces and types
- **Middleware**: Configure Express middleware (CORS, body parsing, etc.)

## API Endpoints

The API provides the following endpoints:

- `GET /` - Welcome message
- `GET /api/todos` - Get all todos
- `GET /api/todos/:id` - Get todo by ID
- `POST /api/todos` - Create new todo
- `PUT /api/todos/:id` - Update todo
- `DELETE /api/todos/:id` - Delete todo

For detailed API documentation with request/response examples, see [docs/API.md](./docs/API.md)

## Development

### Prerequisites
- Node.js
- pnpm

### Project Structure
```
src/
├── index.ts              # Main entry point
├── types/
│   └── index.ts          # Type definitions and interfaces
├── services/
│   └── todoService.ts    # Business logic and data operations
├── routes/
│   └── todos.ts          # API route handlers
└── middleware/
    └── index.ts          # Application middleware setup
docs/
└── API.md               # Detailed API documentation
```

### Scripts
- `pnpm run dev`: Start development server with nodemon
- `pnpm run start`: Start production server

## Contributing

1. Follow the existing code structure and modular pattern
2. Use TypeScript for type safety
3. Add proper error handling and validation
4. Update documentation when adding new features
5. Test your changes before submitting
