import axios from 'axios'
import useAuthContext from "./useAuthContext.jsx";

const useRefreshToken = () => {
    const {auth, setAuth} = useAuthContext();

    const refresh = async () => {
        const refreshtoken = auth.refreshtoken;
        const response = await axios.post("http://localhost:8080/api/auth/refresh", refreshtoken);
        setAuth( prev => {

            return {...prev,
                accesstoken: response.data.data.accesstoken,
                refreshtoken: response.data.data.refreshtoken,
            }
        })
        localStorage.setItem("accesstoken", response.data.data.accesstoken);
        localStorage.setItem("refreshtoken", response.data.data.refreshtoken);
        console.log('auth', auth);
    }
    return refresh;
}

export default useRefreshToken;