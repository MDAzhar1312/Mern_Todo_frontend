import { useContext, useEffect, useState } from "react";
import { UserContext } from "../context/UserContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const TodoList = () => {
  const { backendUrl } = useContext(UserContext);
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const getTodo = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/todo/get-todo`, {
        withCredentials: true,
      });
      setTodos(response.data || []);
    } catch (error) {
      console.error("Error fetching todos:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this todo?")) return;
    try {
      await axios.delete(`${backendUrl}/api/todo/delete-todo/${id}`, {
        withCredentials: true,
      });
      setTodos((prev) => prev.filter((todo) => todo._id !== id));
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };

  useEffect(() => {
    getTodo();
  }, []);

  if (loading) return <p className="text-gray-600 dark:text-gray-300">Loading todos...</p>;

  return (
    <section className="space-y-4">
      {todos.length > 0 ? (
        todos.map((todo) => (
          <div
            key={todo._id}
            className="p-5 rounded-xl shadow-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex justify-between items-start hover:shadow-lg transition"
          >
            <div className="max-w-md">
              <h4 className="font-semibold text-lg text-gray-900 dark:text-gray-100 mb-1">
                {todo.title}
              </h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm">{todo.description}</p>
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                onClick={() => navigate(`/update-todo/${todo._id}`)}
                className="px-4 py-2 rounded-lg bg-yellow-500 hover:bg-yellow-600 text-white text-sm font-medium shadow-sm transition"
              >
                Update
              </button>
              <button
                onClick={() => handleDelete(todo._id)}
                className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white text-sm font-medium shadow-sm transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))
      ) : (
        <p className="text-gray-500 dark:text-gray-400">No todos found.</p>
      )}
    </section>
  );
};

export default TodoList;

