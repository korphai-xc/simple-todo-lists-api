import express from 'express';
import { setupMiddleware } from './middleware/index.js';
import { todosRouter } from './routes/todos.js';

const app = express();
const port = 3000;

// Setup middleware
setupMiddleware(app);

// Routes
app.get('/', (req, res) => {
  res.send('Hello World!, This is a todo list API');
});

// API routes
app.use('/api/todos', todosRouter);

// Start server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
