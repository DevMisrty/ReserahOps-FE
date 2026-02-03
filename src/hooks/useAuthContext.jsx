import {useContext} from "react";
import AuthContext from "../context/AuthProvider.jsx";

const useAuthContext = () => {
    return useContext(AuthContext)
}

export default useAuthContext;