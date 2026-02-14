import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTodos } from "../context/TodoContext";

const EditTodo = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { todos, dispatch } = useTodos();

  //Find the task immediately during the first render
  const taskToEdit = todos.find((t) => t.id === id);

  const [title, setTitle] = useState(taskToEdit?.title || "");
  const [description, setDescription] = useState(taskToEdit?.description || "");
  const [priority, setPriority] = useState(taskToEdit?.priority || "Medium");

  useEffect(() => {
    if (!taskToEdit) {
      navigate("/");
    }
  }, [taskToEdit, navigate]);

  const handleUpdate = (e) => {
    e.preventDefault();

    dispatch({
      type: "EDIT_TODO",
      payload: {
        id,
        title,
        description,
        priority,
        completed: taskToEdit.completed,
      },
    });
    navigate("/");
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded shadow max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
        Edit Task
      </h2>
      <form onSubmit={handleUpdate} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold text-gray-600 dark:text-gray-300">
            Title
          </label>
          <input
            type="text"
            className="p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold text-gray-600 dark:text-gray-300">
            Description
          </label>
          <textarea
            className="p-2 border rounded dark:bg-gray-700 dark:border-gray-600 h-24"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold text-gray-600 dark:text-gray-300">
            Priority Level
          </label>
          <select
            className="p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>
        </div>

        <div className="flex gap-2 mt-2">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white p-2 rounded hover:bg-blue-700 font-bold"
          >
            Update Task
          </button>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditTodo;
