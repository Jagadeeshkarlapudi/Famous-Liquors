import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import "bootstrap/dist/css/bootstrap.min.css";
// import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Home from './Website/pages/Home';
import LatestProductsPage from './Website/pages/LatestProductsPage';
import ProductDetails from './Website/components/ProductDetails';
import CategoryPage from './Website/pages/CategoryPage';
const router = createBrowserRouter([
  {
    path: "/",
    element: <Home/>,
  },
  {
    path:"latest-products",
    element:<LatestProductsPage/>
  },
  {
    path:"product/:slug",
element:<ProductDetails/>
  },
  {
    path:"category/:id",
    element:<CategoryPage/>
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <RouterProvider router={router} />
  </StrictMode>,
)
