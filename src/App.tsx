import { createBrowserRouter, createHashRouter, RouterProvider } from "react-router";
import EditorPage from "./pages/EditorPage";
import { navs } from "./constants.tsx/navs";
import { Layout } from "lucide-react";
import MainPage from "./pages/MainPage";
import Regulations2026 from "./pages/Regulations2026";

function App() {
  const routes = [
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
  ];

  const router = import.meta.env.VITE_GITHUB_PAGES
    ? createHashRouter(routes)
    : createBrowserRouter(routes);

  return <RouterProvider router={router} />;
}

export default App;