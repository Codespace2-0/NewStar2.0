import express from 'express';
import { getTodos, addTodo, updateTodoStatus, deleteTodo } from '../controllers/todoController.js';

const router = express.Router();

router.get('/', getTodos);
router.post('/', addTodo);
router.put('/:id', updateTodoStatus);
router.delete('/:id',deleteTodo);

export default router;
