import { Link } from "react-router-dom";
import { useTodos } from "../context/TodoContext";
import { Draggable } from "@hello-pangea/dnd";
import { FaEdit, FaTrash, FaGripVertical } from "react-icons/fa";

const TodoItem = ({ todo, index }) => {
  const { dispatch } = useTodos();

  const priorityColors = {
    High: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
    Medium:
      "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
    Low: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  };

  return (
    <Draggable draggableId={todo.id} index={index}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          className={`flex items-center justify-between p-4 mb-3 bg-white dark:bg-gray-800 rounded shadow ${todo.completed ? "opacity-60" : ""}`}
        >
          <div className="flex items-center gap-3">
            <div
              {...provided.dragHandleProps}
              className="text-gray-400 cursor-grab"
            >
              <FaGripVertical />
            </div>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() =>
                dispatch({ type: "TOGGLE_TODO", payload: todo.id })
              }
              className="w-5 h-5 cursor-pointer"
            />
            <div>
              <h3
                className={`font-bold text-lg ${todo.completed ? "line-through text-gray-500" : ""}`}
              >
                {todo.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {todo.description}
              </p>
              {/* Bonus: Priority Indicator */}
              <span
                className={`text-xs px-2 py-1 rounded mt-1 inline-block ${priorityColors[todo.priority]}`}
              >
                {todo.priority} Priority
              </span>
            </div>
          </div>

          <div className="flex gap-3">
            <Link
              to={`/edit/${todo.id}`}
              className="text-blue-500 hover:text-blue-700"
            >
              <FaEdit size={20} />
            </Link>
            <button
              onClick={() =>
                dispatch({ type: "DELETE_TODO", payload: todo.id })
              }
              className="text-red-500 hover:text-red-700"
            >
              <FaTrash size={20} />
            </button>
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default TodoItem;
