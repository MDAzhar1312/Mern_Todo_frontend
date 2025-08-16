import React, { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";
import axios from "axios";

const AddTodo = () => {
  const { backendUrl } = useContext(UserContext);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  const handleTodo = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErr(null);

    try {
      await axios.post(
        `${backendUrl}/api/todo/add-todo`,
        { title, description },
        { withCredentials: true }
      );

      setTitle("");
      setDescription("");
    } catch (error) {
      console.error(error);
      setErr(error.response?.data?.message || "Error adding todo");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleTodo}
      className="space-y-4 w-full max-w-xl mx-auto"
    >
      <input
        type="text"
        placeholder="Todo title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full rounded-xl border border-gray-300 dark:border-gray-600 px-4 py-3 text-gray-800 dark:text-gray-200 placeholder-gray-400 bg-gray-50 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
      />

      <textarea
        placeholder="Description..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={3}
        className="w-full rounded-xl border border-gray-300 dark:border-gray-600 px-4 py-3 text-gray-800 dark:text-gray-200 placeholder-gray-400 bg-gray-50 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-semibold shadow-md transition"
      >
        {loading ? "Adding..." : "Add Todo"}
      </button>

      {err && (
        <p className="text-red-500 text-sm font-medium">{err}</p>
      )}
    </form>
  );
};

export default AddTodo;
