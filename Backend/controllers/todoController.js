import Todo from '../models/Todo.js';

export const getTodos = async (req, res) => {
  const todos = await Todo.find().sort({ createdAt: -1 });
  res.json(todos);
};

export const addTodo = async (req, res) => {
  const { task } = req.body;
  const todo = new Todo({ task });
  await todo.save();
  res.status(201).json(todo);
};

export const updateTodoStatus = async (req, res) => {
  const { id } = req.params;
  const { done } = req.body;
  const todo = await Todo.findByIdAndUpdate(id, { done }, { new: true });
  res.json(todo);
};

// Delete a todo
export const deleteTodo = async (req, res) => {
    try {
      const { id } = req.params;
      await Todo.findByIdAndDelete(id);
      res.status(200).json({ message: 'Todo deleted' });
    } catch (err) {
      res.status(500).json({ message: 'Failed to delete todo', error: err });
    }
  };