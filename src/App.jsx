import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import SignUp from "./authpages/SignUp";
import Login from "./authpages/Login";
import Home from "./pages/Home";
import Nav from "./components/Nav";
import { useContext } from "react";
import { UserContext } from "./context/UserContext";
import UpdateTodo from "./components/UpdateTodo";

const App = () => {
  const { user } = useContext(UserContext);

  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route
          path="/sign-up"
          element={!user ? <SignUp /> : <Navigate to="/" />}
        />
        <Route
          path="/login"
          element={!user ? <Login /> : <Navigate to="/" />}
        />
        <Route
          path="/"
          element={user ? <Home /> : <Navigate to="/login" />}
        />
        <Route
          path="/update-todo/:id"
          element={<UpdateTodo/>}
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;

