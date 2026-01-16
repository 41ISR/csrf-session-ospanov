import { createBrowserRouter } from "react-router-dom"
import Index from "../pages/index"
import SignIn from "../pages/signin"
import SignUp from "../pages/signup"
// import Logout from "../pages/Logout"
// import AuthProvider from "../components/AuthProvider"

export const router = createBrowserRouter([
    {
        path: "/",
        // element: <AuthProvider />,
        children: [{
            index: true,
            element: <Index />
        }]
    },
    //     {
    //     path: "/logout",
    //     element: <Logout />
    // }, 
    {
        path: "/signin",
        element: <SignIn />
    }, 
    {
        path: "/signup",
        element: <SignUp />
    },
])