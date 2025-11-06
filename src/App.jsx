import { createBrowserRouter, RouterProvider } from "react-router-dom";
// // import { Mainpage } from "../components/MainPage";
import { AppLayout } from "./Components/Applayout";
import { Mainpage } from "./MainPage";
import { SingleBookInfo } from "./Components/Singlebookinfo";
import "./App.css";
import { Errorpage } from "./Pages/ErrorPage";
const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <Errorpage />,
    children: [
      {
        path: "/",
        element: <Mainpage />,
      },
      {
        path: "/books/:id",
        element: <SingleBookInfo />,
      },
    ],
  },
]);

const App = () => {
  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  );
};

export default App;
