import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const UserContext = createContext();
const backendUrl = "http://localhost:5000";

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getUser = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${backendUrl}/api/user/get-user`,{
        withCredentials:true
      });
      setUser(response.data); 
      setError(null);
    } catch (error) {
      console.log(error);
      setError(error.response?.data?.message || "Failed to fetch user");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  const value = {
    backendUrl,
    user,
    setUser,
    getUser,
    loading,
    error
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};