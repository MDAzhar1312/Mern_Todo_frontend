import React, { useContext } from "react";
import { UserContext } from "../context/UserContext";
import Header from "../components/Header";
import AddTodo from "../components/AddTodo";
import TodoList from "../components/TodoList";

const Home = () => {
  const { user } = useContext(UserContext);

  return (
    <section className="min-h-screen flex flex-col items-center bg-gradient-to-br from-slate-50 to-slate-200 dark:from-gray-900 dark:to-gray-800 transition-colors">
      {/* Page container */}
      <div className="w-full max-w-4xl px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        <Header />

        {/* Add todo input box */}
        <div className="bg-white dark:bg-gray-900 shadow-md rounded-2xl p-6 transition-colors">
          <AddTodo />
        </div>

        {/* Todo list section */}
        <div className="bg-white dark:bg-gray-900 shadow-md rounded-2xl p-6 transition-colors">
          <TodoList />
        </div>
      </div>
    </section>
  );
};

export default Home;

