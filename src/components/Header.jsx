import { useContext } from "react";
import { UserContext } from "../context/UserContext";

const Header = () => {
  const { user } = useContext(UserContext);

  return (
    <header className="flex items-center justify-center bg-gradient-to-r from-emerald-200 via-green-100 to-emerald-50 px-6 py-16 rounded-2xl shadow-md border border-green-100">
      <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-md rounded-2xl shadow-lg p-8 sm:p-12 w-full max-w-3xl text-center">
        {user ? (
          <>
            <h2 className="text-3xl sm:text-4xl font-bold text-emerald-700 dark:text-emerald-400 mb-3">
              Welcome back, {user.name} 👋
            </h2>
            <p className="text-gray-700 dark:text-gray-300 text-base sm:text-lg">
              Let’s add some ToDo items and make today productive!
            </p>
          </>
        ) : (
          <>
            <h2 className="text-3xl sm:text-4xl font-bold text-emerald-700 dark:text-emerald-400 mb-3">
              Welcome to <span className="text-emerald-600 dark:text-emerald-300">ToDo Manager</span> 📝
            </h2>
            <p className="text-gray-700 dark:text-gray-300 text-base sm:text-lg">
              Sign up or log in to start organizing your tasks.
            </p>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
