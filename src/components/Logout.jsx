import React, { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";
import axios from "axios";

const Logout = () => {
  const { backendUrl, setUser } = useContext(UserContext);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogout = async () => {
    setLoading(true);
    setError("");

    try {
      await axios.get(`${backendUrl}/api/auth/logout`, { withCredentials: true });
      setUser(null);
    } catch (err) {
      console.error(err);
      setError("Failed to logout. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button
        onClick={handleLogout}
        disabled={loading}
        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 disabled:opacity-50"
      >
        {loading ? "Logging out..." : "Logout"}
      </button>

      {error && <p className="text-red-500 mt-2">{error}</p>}
    </div>
  );
};

export default Logout;

