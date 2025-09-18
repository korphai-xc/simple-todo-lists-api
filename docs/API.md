# API Documentation

## Base URL
`http://localhost:3000`

## Endpoints

### GET /
Returns a welcome message.
- **Response**: `Hello World!, This is a todo list API`

### GET /api/todos
Returns all todos.
- **Response**: Array of todo objects

### GET /api/todos/:id
Returns a specific todo by ID.
- **Parameters**: `id` (number)
- **Response**: Todo object or 404 if not found

### POST /api/todos
Creates a new todo.
- **Body**:
```json
{
  "title": "string",
  "completed": "boolean" (optional, defaults to false)
}
```
- **Response**: Created todo object with generated ID

### PUT /api/todos/:id
Updates an existing todo.
- **Parameters**: `id` (number)
- **Body**:
```json
{
  "title": "string" (optional),
  "completed": "boolean" (optional)
}
```
- **Response**: Updated todo object or 404 if not found

### DELETE /api/todos/:id
Deletes a todo by ID.
- **Parameters**: `id` (number)
- **Response**: 204 No Content or 404 if not found

## Todo Object Format
```json
{
  "id": "number",
  "title": "string",
  "completed": "boolean"
}
```

## Error Responses
- `400 Bad Request`: Missing required parameters
- `404 Not Found`: Todo not found
- `204 No Content`: Successful deletion
