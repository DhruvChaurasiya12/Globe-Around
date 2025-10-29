import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./routes/App.jsx";
import { Provider } from "react-redux";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./routes/Home.jsx";
import myntraStore from "./store/store.js";
import LoginPage from "./components/LoginPage.jsx";
import SearchCategory from "./components/SearchCategory.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/login", element: <LoginPage /> },
      { path: "/search/:query", element: <SearchCategory /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
    <Provider store={myntraStore}>
      <RouterProvider router={router} />
    </Provider>
);