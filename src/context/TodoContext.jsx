import { createContext, useReducer, useEffect, useContext } from "react";
import { getTasks, saveTasks } from "../utils/storage";

const TodoContext = createContext();

const todoReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TODO":
      return [...state, action.payload];
    case "EDIT_TODO":
      return state.map((todo) =>
        todo.id === action.payload.id ? action.payload : todo,
      );
    case "DELETE_TODO":
      return state.filter((todo) => todo.id !== action.payload);
    case "TOGGLE_TODO":
      return state.map((todo) =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo,
      );
    case "REORDER_TODOS":
      return action.payload;
    case "SET_TODOS":
      return action.payload;
    default:
      return state;
  }
};

export const TodoProvider = ({ children }) => {
  const [todos, dispatch] = useReducer(todoReducer, [], getTasks);

  // Data Persistence: Auto-save to localStorage whenever 'todos' changes
  useEffect(() => {
    saveTasks(todos);
  }, [todos]);

  return (
    <TodoContext.Provider value={{ todos, dispatch }}>
      {children}
    </TodoContext.Provider>
  );
};

// Custom hook for easier imports
export const useTodos = () => useContext(TodoContext);
