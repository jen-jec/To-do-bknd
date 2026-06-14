import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware";
import {
  getTodos,
  getTodo,
  createTodo,
  updateTodo,
  deleteTodo,
} from "../controllers/todo.controller";

const router = Router();

// All routes below require a valid JWT
router.use(authenticate);

router.get("/", getTodos);
router.get("/:id", getTodo);
router.post("/", createTodo);
router.patch("/:id", updateTodo);
router.delete("/:id", deleteTodo);

export default router;