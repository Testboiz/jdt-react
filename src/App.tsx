import { useNavigate } from "react-router"

function App() {
  const navigate = useNavigate();
  return (
    <>
      <div className="max-w-xl mx-auto flex flex-col justify-center h-screen gap-5">
        <button onClick={() => navigate("/cv")} className="px-6 py-3 bg-gray-100 text-gray-800 font-semibold rounded-lg shadow-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-all duration-200 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600">
          CV
        </button>
        <button onClick={() => navigate("/todo")} className="px-6 py-3 bg-gray-100 text-gray-800 font-semibold rounded-lg shadow-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-all duration-200 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600">
          Todo
        </button>
        <button onClick={() => navigate("/movies")} className="px-6 py-3 bg-gray-100 text-gray-800 font-semibold rounded-lg shadow-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-all duration-200 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600">
          Movies
        </button>
      </div>
    </>
  )
}

export default App
