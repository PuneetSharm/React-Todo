import { useState } from "react";

const TodoForm = ({ onAdd }) => {
  const [todo, setTodo] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(todo);
    setTodo("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex justify-center space-x-2 mb-6"
    >
      <input
        type="text"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
        placeholder="Enter new todo"
        className="border px-4 py-2 rounded w-64"
      />
      <button
        type="submit"
        className="bg-indigo-400 text-white px-4 py-2 rounded hover:bg-indigo-600"
      >
        Add
      </button>
    </form>
  );
};

export default TodoForm;
