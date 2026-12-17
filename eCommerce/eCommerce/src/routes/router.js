import {createBrowserRouter} from "react-router"
import Signup from "../auth/signup/signup"

export const router = createBrowserRouter([
    {
        path : "/",
        element : <Signup />
    }
])