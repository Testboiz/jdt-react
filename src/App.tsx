import { useNavigate } from "react-router"
import { Button } from "./components/ui/button";

function App() {
  const navigate = useNavigate();
  const isAuthenticated = !!localStorage.getItem("accessToken");

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    // Refresh page state
    navigate("/");
  };

  // TODO: 
  // make todo list
  // details with youtube video -> plus endpoint for video trailer
  // upcoming top rated
  // search movie
  // make it pretty (ai allowed)

  return (
    <>
      <div className="max-w-xl mx-auto flex flex-col justify-center h-screen gap-5 px-4">

        {!isAuthenticated ? (
          <Button onClick={() => navigate("/login")} className="h-12 text-base font-semibold shadow-md bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white cursor-pointer">
            Login Page
          </Button>
        ): (
          <>
            <button onClick={() => navigate("/cv")} className="px-6 py-3 bg-gray-100 text-gray-800 font-semibold rounded-lg shadow-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-all duration-200 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600 cursor-pointer">
              CV
            </button>
            <button onClick={() => navigate("/todo")} className="px-6 py-3 bg-gray-100 text-gray-800 font-semibold rounded-lg shadow-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-all duration-200 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600 cursor-pointer">
              Todo
            </button>
            <button onClick={() => navigate("/movies")} className="px-6 py-3 bg-gray-100 text-gray-800 font-semibold rounded-lg shadow-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-all duration-200 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600 cursor-pointer">
              Movies
            </button>
          </>
        )}
      </div>
    </>
  )
}

export default App
