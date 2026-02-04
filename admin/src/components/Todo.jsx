import { useEffect, useState } from 'react';
import axios from 'axios';
import { FiCheck, FiTrash } from 'react-icons/fi';

const StickyNoteTodo = () => {
  const [todos, setTodos] = useState([]);
  const [newTask, setNewTask] = useState('');

  const fetchTodos = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/todos');
      setTodos(data);
    } catch (err) {
      console.error('Failed to fetch todos:', err);
    }
  };

  const toggleStatus = async (id, done) => {
    try {
      await axios.put(`http://localhost:5000/api/todos/${id}`, { done: !done });
      fetchTodos();
    } catch (err) {
      console.error('Failed to update todo status:', err);
    }
  };

  const addTodo = async (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    try {
      await axios.post('http://localhost:5000/api/todos', { task: newTask });
      setNewTask('');
      fetchTodos();
    } catch (err) {
      console.error('Failed to add todo:', err);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/todos/${id}`);
      fetchTodos();
    } catch (err) {
      console.error('Failed to delete todo:', err);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className="h-auto bg-gradient-to-br from-green-100 to-yellow-100 py-10 px-4 flex flex-col items-center rounded-lg mt-8">
      <h1 className="text-4xl font-bold mb-8 text-gray-800"> To-Do's</h1>

      <div className="flex flex-col md:flex-row gap-24">
        

        {/* Task List Sticky */}
        <div className="w-[340px] bg-yellow-200 rounded-[12px] p-6 shadow-[6px_6px_0px_rgba(0,0,0,0.2)] rotate-[1.5deg] border border-yellow-300 relative">
          <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 w-10 h-2 bg-gray-400 rounded-full"></div>
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Task List</h2>
          <ul className="space-y-3 max-h-[280px] overflow-y-auto scrollbar-thin scrollbar-thumb-yellow-400 scrollbar-track-transparent pr-1">
            {todos.length === 0 ? (
              <li className="text-gray-600 italic">No tasks added yet...</li>
            ) : (
              todos.map((todo) => (
                <li
                  key={todo._id}
                  className="flex items-start justify-between text-sm text-gray-800 font-medium"
                >
                  <div className="flex items-start gap-2">
                    <input
                      type="checkbox"
                      checked={todo.done}
                      onChange={() => toggleStatus(todo._id, todo.done)}
                      className="mt-1"
                    />
                    <span className={todo.done ? 'line-through text-gray-400' : ''}>
                      {todo.task}
                    </span>
                  </div>
                  {todo.done && (
                    <button onClick={() => deleteTodo(todo._id)} className="text-red-400 hover:text-red-600">
                      <FiTrash size={14} />
                    </button>
                  )}
                </li>
              ))
            )}
          </ul>
        </div>

        {/* Add Task Sticky */}
        <div className="w-[300px] bg-yellow-100 rounded-[12px] p-6 shadow-[6px_6px_0px_rgba(0,0,0,0.15)] rotate-[-2deg] border border-yellow-300 relative">
          <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 w-10 h-2 bg-gray-400 rounded-full"></div>
          <h2 className="text-xl font-semibold mb-4 text-gray-800"> Add New Task</h2>
          <form onSubmit={addTodo} className="flex flex-col gap-3">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Write a task.."
              className="p-2 border border-yellow-400 rounded focus:outline-none focus:ring-1 focus:ring-yellow-500 text-sm"
            />
            <button
              type="submit"
              className="bg-yellow-400 text-white py-2 rounded shadow hover:bg-yellow-500 text-sm"
            >
              <FiCheck className="inline mr-1" /> Add Task
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default StickyNoteTodo;
