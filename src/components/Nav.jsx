import { Link } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import Logout from "./Logout";

const Nav = () => {
  const { user } = useContext(UserContext);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-sm border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-6xl mx-auto px-6 py-3 flex justify-between items-center">
        {/* Logo / Brand */}
        <Link
          to="/"
          className="text-xl font-bold text-emerald-600 dark:text-emerald-400 hover:opacity-80 transition"
        >
          ToDo Manager
        </Link>

        {/* Links */}
        <ul className="flex space-x-6 items-center text-gray-700 dark:text-gray-200 font-medium">
          <li>
            <Link
              to="/"
              className="hover:text-emerald-600 dark:hover:text-emerald-400 transition"
            >
              Home
            </Link>
          </li>

          {!user ? (
            <>
              <li>
                <Link
                  to="/login"
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition"
                >
                  Login
                </Link>
              </li>
              <li>
                <Link
                  to="/signup"
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition"
                >
                  Sign Up
                </Link>
              </li>
            </>
          ) : (
            <li>
              <Logout />
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Nav;

