import axios from "axios";
import { getAuthFromStorage} from "../utils/AuthHelper.js";

export const PrivateAxios = axios.create({
    baseURL : "http://localhost:8080/api/",
    headers : {
        "Content-Type":"application/json"
    }
})

PrivateAxios.interceptors.response.use(
    response => response,
    error => {
        if(error.response.status === 401){
            localStorage.clear();
            window.location.href = "/login";
        }
        return Promise.reject(error);
    }
)


PrivateAxios.interceptors.request.use((config) => {
    const { accesstoken } = getAuthFromStorage();
    if (accesstoken) {
        config.headers.Authorization = `Bearer ${accesstoken}`;
    }
    return config;
})
