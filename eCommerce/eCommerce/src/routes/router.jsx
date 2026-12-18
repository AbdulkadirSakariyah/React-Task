import {createBrowserRouter} from "react-router"
import SignUp from "../auth/signup/SignUp.jsx"
import Login from "../auth/login/Login.jsx"
import Products from "../products/Products.jsx"

export const router = createBrowserRouter([
    {
        path : "/",
        element : <SignUp />
    },
    {
        path : "/signup",
        element : <SignUp />
    },
    {
        path : "/login",
        element : <Login />
    },
    {
        path : "/products",
        element : <Products />
    }
])