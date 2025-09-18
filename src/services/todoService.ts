import type { Todo, CreateTodoRequest, UpdateTodoRequest } from '../types/index.js';

class TodoService {
  private todos: Todo[] = [
    { id: 1, title: 'Learn Node.js', completed: false },
    { id: 2, title: 'Build a REST API', completed: false },
  ];
  private nextId = 3;

  getAllTodos(): Todo[] {
    return this.todos;
  }

  getTodoById(id: number): Todo | undefined {
    return this.todos.find((t) => t.id === id);
  }

  createTodo(todoData: CreateTodoRequest): Todo {
    const newTodo: Todo = {
      id: this.nextId++,
      title: todoData.title,
      completed: todoData.completed || false,
    };
    this.todos.push(newTodo);
    return newTodo;
  }

  updateTodo(id: number, updateData: UpdateTodoRequest): Todo | null {
    const todoIndex = this.todos.findIndex((t) => t.id === id);
    if (todoIndex === -1) {
      return null;
    }

    const originalTodo = this.todos[todoIndex]!;
    const updatedTodo = {
      ...originalTodo,
      title: updateData.title !== undefined ? updateData.title : originalTodo.title,
      completed: updateData.completed !== undefined ? updateData.completed : originalTodo.completed,
    };

    this.todos[todoIndex] = updatedTodo;
    return updatedTodo;
  }

  deleteTodo(id: number): boolean {
    const todoIndex = this.todos.findIndex((t) => t.id === id);
    if (todoIndex === -1) {
      return false;
    }

    this.todos.splice(todoIndex, 1);
    return true;
  }
}

export const todoService = new TodoService();
