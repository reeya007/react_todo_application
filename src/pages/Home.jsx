import TodoList from "../components/TodoList";

const Home = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100">
        My Tasks
      </h1>
      <TodoList />
    </div>
  );
};

export default Home;
