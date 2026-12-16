import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Create from "./pages/Create";
import MyVacancies from "./pages/MyVacancies";
import Vacancies from "./pages/Vacancies";
import Workers from "./pages/Workers";
import About from "./pages/About";
import DetailPage from "./pages/DetailPage";
const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "profile",
        element: <Profile />,
      },
      {
        path: "create-vacancy",
        element: <Create />,
      },
      {
        path: "my-vacancies",
        element: <MyVacancies />,
      },
      {
        path: "vacancies",
        element: <Vacancies />,
      },
      {
        path: "workers",
        element: <Workers />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "/vacancy/:id",
        element: <DetailPage />,
      },
    ],
  },
  {
    path: "login",
    element: <Login />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
