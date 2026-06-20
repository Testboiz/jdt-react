import { createBrowserRouter } from "react-router";
import App from './App.tsx'
import { CVPage } from "./pages/CV/cv.tsx";
import { MoviePage } from "./pages/movies/movie.tsx";
import { LoginPage } from "./pages/login/login.tsx";
import { ProtectedRoute } from "./components/auth/ProtectedRoute.tsx";
import MoviesDetail from "./pages/movies/:id/moviesDetail.tsx";
import { TodoPage } from "./pages/Todo/todo.tsx";
import { SearchPage } from "./pages/movies/search.tsx";

export const router = createBrowserRouter([
    {
      path: "/",
      element: <App/>
    },
    {
      path: "/login",
      element: <LoginPage/>
    },
    {
      element: <ProtectedRoute />,
      children: [
        {
          path: "/cv",
          element: <CVPage/>
        },
        {
          path: "/todo",
          element: <TodoPage/>
        },
        {
          path: "/movies",
          element: <MoviePage/>
        },
        {
          path: "/movies/:id",
          element: <MoviesDetail />,
        },
        {
          path: "/movies/search",
          element: <SearchPage />,
        },
      ]
    }
  ])