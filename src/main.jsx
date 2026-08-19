import "./index.css"
import { createRoot } from "react-dom/client"
import { RouterProvider, createBrowserRouter } from "react-router-dom"
import Layout from "./components/Layout"
import { Home } from "./pages/Home"
import { About } from "./pages/About"
import { Products } from "./pages/Products"
import { Quality } from "./pages/Quality"
import { WhyUs } from "./pages/WhyUs"
import { FaqPage } from "./pages/Faq"
import { ContactPage } from "./pages/ContactPage"

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "",
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "products",
        element: <Products />,
      },
      {
        path: "quality",
        element: <Quality />,
      },
      {
        path: "why-us",
        element: <WhyUs />,
      },
      {
        path: "faq",
        element: <FaqPage />,
      },
      {
        path: "contact",
        element: <ContactPage />,
      },
    ],
  },
])

createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
)