import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import axios from "axios";

const UpdateTodo = () => {
  const { id } = useParams();
  const { backendUrl } = useContext(UserContext);
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch single todo
  const fetchTodo = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/todo/get-todo/${id}`, {
        withCredentials: true,
      });
      setTitle(res.data.title || "");
      setDescription(res.data.description || "");
    } catch (error) {
      console.error("Error fetching todo:", error);
      alert("Failed to load todo.");
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `${backendUrl}/api/todo/update-todo/${id}`,
        { title, description },
        { withCredentials: true }
      );
      alert("Todo updated successfully!");
      navigate("/");
    } catch (error) {
      console.error("Error updating todo:", error);
      alert("Failed to update todo.");
    }
  };

  useEffect(() => {
    fetchTodo();
  }, []);

  if (loading) return <p>Loading todo...</p>;

  return (
    <section className="max-w-md mx-auto p-4 border rounded shadow">
      <h2 className="text-xl font-bold mb-4">Update Todo</h2>
      <form onSubmit={handleUpdate} className="space-y-4">
        <div>
          <label className="block font-semibold">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border px-3 py-2 rounded"
            required
          />
        </div>
        <div>
          <label className="block font-semibold">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border px-3 py-2 rounded"
            rows="4"
            required
          ></textarea>
        </div>
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          Save Changes
        </button>
      </form>
    </section>
  );
};

export default UpdateTodo;
