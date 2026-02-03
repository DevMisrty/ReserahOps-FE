import {Navigate, Outlet} from "react-router-dom";
import useAuthContext from "../hooks/useAuthContext.jsx";
import UnAuthorizedPage from "../pages/AuthPages/UnAuthorizedPage.jsx";

// Allowed role is of Type Enum UsersRole.
const AuthGuard = ({allowedRole}) => {

    const { auth } = useAuthContext();

    const isAuthZ = allowedRole.includes(auth.role);
    if(isAuthZ){
        return <Outlet />
    }else if(auth.role){
        return <UnAuthorizedPage />
    }
    // replace attr updates the history stack of the browser, so that when user clicks back doesn't
    // redirect to the main page, which should be restricted with the Auth Guard.
    return <Navigate to={"/login"} replace />


    // if(auth.role === allowedRole){
    //     return <Outlet />
    // } else if (auth.role !== allowedRole){
    //     return <UnAuthorizedPage />
    // }
    // // replace attr updates the history stack of the browser, so that when user clicks back doesn't
    // // redirect to the main page, which should be restricted with the Auth Guard.
    // return <Navigate to={"/login"} replace />

}

export default AuthGuard;