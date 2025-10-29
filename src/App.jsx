import { useEffect, useState } from "react";
import {
  getAllTodos,
  addTodo,
  updateTodo,
  deleteTodo,
} from "./services/todoServices";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        setLoading(true);
        const data = await getAllTodos();
        setTodos(data);
      } catch (err) {
        setError(err.message || "Failed to fetch todos");
      } finally {
        setLoading(false);
      }
    };
    fetchTodos();
  }, []);

  const handleAdd = async (title) => {
    try {
      const newTodo = { title, completed: false };
      const added = await addTodo(newTodo);
      setTodos((prev) => [...prev, added]);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleToggle = async (id) => {
    const todo = todos.find((t) => t.id === id);
    const updated = { ...todo, completed: !todo.completed };
    await updateTodo(id, updated);
    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
  };

  const handleDelete = async (id) => {
    await deleteTodo(id);
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-8">
      <h1 className="text-3xl font-bold text-indigo-600 mb-6">
        React Todo App
      </h1>

      <TodoForm onAdd={handleAdd} />

      {loading ? (
        <p className="text-gray-600">Loading...</p>
      ) : error ? (
        <p className="text-red-500 font-bold">{error}</p>
      ) : (
        <TodoList
          todos={todos}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}

export default App;
