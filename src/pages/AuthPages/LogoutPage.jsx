import {useContext, useEffect} from "react";
import {useNavigate} from "react-router-dom";
import AuthContext from "../../context/AuthProvider.jsx";

function Logout(){

    const { setAuth } = useContext(AuthContext);
    const navigation = useNavigate();

    useEffect(()=> {
        setAuth({});
        localStorage.clear();
        navigation('/login')
    }, [])

    return <>

    </>
}

export default Logout;