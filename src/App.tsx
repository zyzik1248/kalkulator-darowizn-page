import { createBrowserRouter, createHashRouter, RouterProvider } from "react-router";
import EditorPage from "./pages/EditorPage";
import { navs } from "./constants/navs";
import MainPage from "./pages/MainPage";
import Regulations2026 from "./pages/Regulations2026";
import Layout from "./components/layout/Layout";

function App() {
const routes = [
    {
        element: <Layout />,
        handle: {
            breadcrumb: navs.home.label,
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

  return <RouterProvider router={router} />;
}

export default App;