import { Router } from 'express';
import type { Request, Response } from 'express';
import { todoService } from '../services/todoService.js';
import type { CreateTodoRequest, UpdateTodoRequest } from '../types/index.js';

const todosRouter: Router = Router();

// GET /api/todos
todosRouter.get('/', (req: Request, res: Response) => {
  res.json(todoService.getAllTodos());
});

// GET /api/todos/:id
todosRouter.get('/:id', (req: Request, res: Response) => {
  const idParam = req.params.id;
  if (!idParam) {
    return res.status(400).send('ID is required');
  }

  const id = parseInt(idParam);
  const todo = todoService.getTodoById(id);

  if (todo) {
    res.json(todo);
  } else {
    res.status(404).send('Todo not found');
  }
});

// POST /api/todos
todosRouter.post('/', (req: Request, res: Response) => {
  const { title, completed }: CreateTodoRequest = req.body;

  if (!title) {
    return res.status(400).send('Title is required');
  }

  const newTodo = todoService.createTodo({
    title,
    ...(completed !== undefined && { completed })
  });
  res.status(201).json(newTodo);
});

// PUT /api/todos/:id
todosRouter.put('/:id', (req: Request, res: Response) => {
  const idParam = req.params.id;
  if (!idParam) {
    return res.status(400).send('ID is required');
  }

  const id = parseInt(idParam);
  const updateData: UpdateTodoRequest = req.body;

  const updatedTodo = todoService.updateTodo(id, updateData);

  if (updatedTodo) {
    res.json(updatedTodo);
  } else {
    res.status(404).send('Todo not found');
  }
});

// DELETE /api/todos/:id
todosRouter.delete('/:id', (req: Request, res: Response) => {
  const idParam = req.params.id;
  if (!idParam) {
    return res.status(400).send('ID is required');
  }

  const id = parseInt(idParam);
  const deleted = todoService.deleteTodo(id);

  if (deleted) {
    res.status(204).send();
  } else {
    res.status(404).send('Todo not found');
  }
});

export { todosRouter };
