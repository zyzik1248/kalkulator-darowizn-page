import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import MainPage from "./pages/MainPage";
import EditorPage from "./pages/EditorPage";
import { navs } from "./constants.tsx/navs";
import Layout from "./components/layout/Layout";
import Regulations2026 from "./pages/Regulations2026";

function App() {
  const router = createBrowserRouter([
    {
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <MainPage />,
        },
        {
          path: navs.regulations2026.url,
          element: <Regulations2026 />,
        },
      ],
    },
    {
      path: navs.editor.url,
      element: <EditorPage />,
    },
  ])

  return (
    <RouterProvider router={router} />
  )
}

export default App
