import { createBrowserRouter } from "react-router";
import App from './App.tsx'
import { CVPage } from "./pages/CV/cv.tsx";
import { MoviePage } from "./pages/movies/movie.tsx";

export const router = createBrowserRouter([
    {
      path: "/",
      element: <App/>
    },
    {
      path: "/cv",
      element: <CVPage/>
    },
    {
      path: "/movies",
      element: <MoviePage/>
    }
  ])