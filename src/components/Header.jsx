import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { exportTasks, importTasks } from "../utils/storage";
import { useTodos } from "../context/TodoContext";
import { FaMoon, FaSun, FaDownload, FaUpload } from "react-icons/fa";

const Header = () => {
  const { todos, dispatch } = useTodos();
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  const handleImport = (e) => {
    importTasks(e, (importedTasks) => {
      dispatch({ type: "SET_TODOS", payload: importedTasks });
    });
  };

  return (
    <header className="bg-blue-600 dark:bg-gray-800 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center max-w-3xl">
        <Link to="/" className="text-2xl font-bold">
          ToDo Application
        </Link>

        <div className="flex gap-4 items-center">
          <Link
            to="/add"
            className="bg-white text-blue-600 px-3 py-1 rounded font-semibold hover:bg-gray-200"
          >
            + Add Task
          </Link>

          {/* Bonus Features */}
          <button onClick={() => exportTasks(todos)} title="Export JSON">
            <FaDownload />
          </button>
          <label className="cursor-pointer" title="Import JSON">
            <FaUpload />
            <input
              type="file"
              accept=".json"
              className="hidden"
              onChange={handleImport}
            />
          </label>
          <button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
