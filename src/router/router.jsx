import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layouts/RootLayout";
import { Children } from "react";
import Home from "../routerexample/Home";
import About from "../routerexample/About";
import Users from "../routerexample/Users";

import { usersLoarders } from "../loaders/UserLoader";
import User from "../routerexample/User";


const router = createBrowserRouter([
    {
        path : "/",
        element : <RootLayout/>,
        children : [
        {
            path : "/",
            element : <Home/>
        },
        {
            path : "about",
            element : <About/>
        },
        {
            path : "users",
            element:<Users/>,
            loader: usersLoarders
        },
        {
             path:"user/:id" ,
             element: <User/>,
             loader: usersLoarders

        }

    ]
    }
    
])
export default router;