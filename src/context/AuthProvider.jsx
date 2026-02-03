import {createContext, useEffect, useState} from "react";
import {getAuthFromStorage} from "../utils/AuthHelper.js";

const AuthContext = createContext({});

export const AuthContextProvider = ({children}) => {
    const [auth, setAuth] = useState({
        accesstoken : localStorage.getItem("accesstoken") || "",
        refreshtoken : localStorage.getItem("refreshtoken") || "",
        role : localStorage.getItem("role") || "",
        image : localStorage.getItem("image") || ""
    })

    useEffect(() => {
        const syncAuth = () => {
            setAuth(getAuthFromStorage());
        };
        syncAuth()

        window.addEventListener("storage", syncAuth);

        return () => window.removeEventListener("storage", syncAuth);
    }, []);

    return <AuthContext.Provider value={{auth, setAuth}} >
        {children}
    </AuthContext.Provider>
}

export default AuthContext;