import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { TodoProvider } from "./context/TodoContext";
import Header from "./components/Header";
import Home from "./pages/Home";
import AddTodo from "./pages/AddTodo";
import EditTodo from "./pages/EditTodo";

function App() {
  return (
    <TodoProvider>
      <Router>
        <div className="min-h-screen">
          <Header />
          <main className="container mx-auto p-4 max-w-3xl">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/add" element={<AddTodo />} />
              <Route path="/edit/:id" element={<EditTodo />} />
            </Routes>
          </main>
        </div>
      </Router>
    </TodoProvider>
  );
}

export default App;
