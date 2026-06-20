import { createBrowserRouter } from "react-router";
import App from './App.tsx'
import { CVPage } from "./pages/CV/cv.tsx";
import { MoviePage } from "./pages/movies/movie.tsx";
import { LoginPage } from "./pages/login/login.tsx";
import { ProtectedRoute } from "./components/auth/ProtectedRoute.tsx";
import MoviesDetail from "./pages/movies/:id/moviesDetail.tsx";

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
          path: "/movies",
          element: <MoviePage/>
        },
        {
          path: "/movies/:id",
          element: <MoviesDetail />,
        },
      ]
    }
  ])