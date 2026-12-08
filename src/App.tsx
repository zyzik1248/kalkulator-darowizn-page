import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import MainPage from "./pages/MainPage";
import EditorPage from "./pages/EditorPage";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainPage />,
    },
    {
      path: "/edytor",
      element: <EditorPage />,
    },
  ])

  return (
    <RouterProvider router={router} />
  )
}

export default App
