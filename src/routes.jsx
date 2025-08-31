import {createBrowserRouter,RouterProvider,} from "react-router";
import MainLayout from "./layout/MainLayout.jsx"
import React from "react";
import ReactDOM from "react-dom/client";
import ErrorElement from "./pages/error/ErrorPages.jsx";
import Home from "./pages/home/Home.jsx";
import Register from "./pages/register/Register.jsx";
const routes= createBrowserRouter([
  {
    path: "/",
    element: <MainLayout/>,
    errorElement:<ErrorElement/>,
    children : [
        {
            path: '/',
            element :<Home/>
        },

 
         {
            path: '/register',
            element :<Register/>
        },
    ]
  },
]);
export default routes;