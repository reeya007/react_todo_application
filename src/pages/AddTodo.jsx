import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTodos } from "../context/TodoContext";
import { v4 as uuidv4 } from "uuid";

const AddTodo = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const { dispatch } = useTodos();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return alert("Title is required");

    const newTask = {
      id: uuidv4(),
      title,
      description,
      completed: false,
      priority,
    };

    dispatch({ type: "ADD_TODO", payload: newTask });
    navigate("/"); // Redirect to Home
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded shadow max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4">Add New Task</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Task Title"
          className="p-2 border rounded dark:bg-gray-700"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Description (Optional)"
          className="p-2 border rounded dark:bg-gray-700 h-24"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <select
          className="p-2 border rounded dark:bg-gray-700"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="High">High Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="Low">Low Priority</option>
        </select>
        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Save Task
        </button>
      </form>
    </div>
  );
};

export default AddTodo;
