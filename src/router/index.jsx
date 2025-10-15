import { createBrowserRouter } from "react-router-dom";
import Mainlayout from "../layout/Mainlayout";
import Home from "../pages/Home";
import User from "../pages/User";
import Qualification from "../pages/Qualification";
import Experience from "../pages/Experience";
import Skills from "../pages/Skills";

export const router = createBrowserRouter([
  {
    element: <Mainlayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/user",
        element: <User />,
      },
      {
        path: "/skills",
        element: <Skills />,
      },
      {
        path: "/qualification",
        element: <Qualification />,
      },
      {
        path: "/experience",
        element: <Experience />,
      },
    ],
  },
]);
