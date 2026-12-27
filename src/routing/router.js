import { createElement } from "react";
import { createBrowserRouter } from "react-router-dom";

import Layout from "../components/Layout";
import PrivateRoute from "../components/PrivateRoute";

import Home from "../pages/Home";
import Posts from "../pages/Posts";
import Detail from "../pages/Detail";
import Login from "../pages/Login";
import Register from "../pages/Register";

const router = createBrowserRouter([
  {
    path: "/",
    element: createElement(Layout),
    children: [
      {
        index: true,
        element: createElement(Home),
      },
      {
        element: createElement(PrivateRoute),
        children: [
          {
            path: "posts",
            element: createElement(Posts),
          },
          {
            path: "posts/:id",
            element: createElement(Detail),
          },
        ],
      },
      {
        path: "login",
        element: createElement(Login),
      },
      {
        path: "register",
        element: createElement(Register),
      },
    ],
  },
]);

export default router;