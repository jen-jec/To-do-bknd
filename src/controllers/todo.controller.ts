import { Response } from "express";
import prisma from "../config/prisma";
import { AuthRequest } from "../middleware/auth.middleware";

// GET /api/todos
export const getTodos = async (req: AuthRequest, res: Response) => {
  const todos = await prisma.todo.findMany({
    where: { userId: req.userId },
    orderBy: { createdAt: "desc" },
  });
  return res.json(todos);
};

// GET /api/todos/:id
export const getTodo = async (req: AuthRequest, res: Response) => {
  const { id } = req.params as { id: string };

  const todo = await prisma.todo.findFirst({
    where: { id, userId: req.userId },
  });

  if (!todo) return res.status(404).json({ message: "Todo not found" });
  return res.json(todo);
};

// POST /api/todos
export const createTodo = async (req: AuthRequest, res: Response) => {
  const { title, description } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  const todo = await prisma.todo.create({
    data: {
      title,
      description,
      userId: req.userId as string,
    },
  });

  return res.status(201).json(todo);
};

// PATCH /api/todos/:id
export const updateTodo = async (req: AuthRequest, res: Response) => {
  const { id } = req.params as { id: string };
  const { title, description, completed } = req.body;

  const existing = await prisma.todo.findFirst({
    where: { id, userId: req.userId },
  });

  if (!existing) return res.status(404).json({ message: "Todo not found" });

  const todo = await prisma.todo.update({
    where: { id },
    data: { title, description, completed },
  });

  return res.json(todo);
};

// DELETE /api/todos/:id
export const deleteTodo = async (req: AuthRequest, res: Response) => {
  const { id } = req.params as { id: string };

  const existing = await prisma.todo.findFirst({
    where: { id, userId: req.userId },
  });

  if (!existing) return res.status(404).json({ message: "Todo not found" });

  await prisma.todo.delete({ where: { id } });
  return res.json({ message: "Todo deleted" });
};