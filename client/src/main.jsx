import "./index.css";
import React, { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Root from "./components/Root/Root";
import Route1 from "./Routes/Route1/Route1";
import Route2 from "./Routes/Route2/Route2";
import Route3 from "./Routes/Route3/Route3";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        path: "/", // (/route1) is in default
        element: <Route1 />,
      },
      {
        path: "/route2",
        element: <Route2 />,
      },
      {
        path: "/route3",
        element: <Route3 />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <div className="mx-10">
    <React.StrictMode>
      <RouterProvider router={router} />
    </React.StrictMode>
  </div>
);
