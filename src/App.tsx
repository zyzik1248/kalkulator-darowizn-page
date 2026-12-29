import { createBrowserRouter, createHashRouter, RouterProvider } from "react-router";
import EditorPage from "./pages/EditorPage";
import { navs } from "./constants/navs";
import MainPage from "./pages/MainPage";
import Regulations2026 from "./pages/Regulations2026";
import Layout from "./components/layout/Layout";
import { HelmetProvider } from "react-helmet-async";

function App() {
  const routes = [
    {
      element: <Layout />,
      handle: {
        breadcrumb: navs.home.label,
        title: navs.home.title,
        description: navs.home.description,
      },
      children: [
        {
          path: "/",
          element: <MainPage />,
        },
        {
          path: navs.regulations2026.url,
          element: <Regulations2026 />,
          handle: {
            breadcrumb: navs.regulations2026.label,
            title: navs.regulations2026.title,
            description: navs.regulations2026.description,
          },
        },
      ],
    },
    {
      path: navs.editor.url,
      element: <EditorPage />,
    },
  ]

  const router = import.meta.env.VITE_GITHUB_PAGES
    ? createHashRouter(routes)
    : createBrowserRouter(routes);

  return (
    <HelmetProvider>
      <RouterProvider router={router} />
    </HelmetProvider>
  );
}

export default App;