import axios from "axios";
import {clearAuthStorage, getAuthFromStorage, setAuthToStorage} from "../utils/AuthHelper.js";

export const PrivateAxios = axios.create({
    baseURL : "http://localhost:8080/api/",
    headers : {
        "Content-Type":"application/json"
    }
})

PrivateAxios.interceptors.request.use(
    config => {
        const accesstoken = localStorage.getItem("accesstoken");
        config.headers["Authorization"] = `Bearer ${accesstoken}`;
        return config;
    },
    error => {
        return Promise.reject(error);
    }
)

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


// export const PrivateAxios = axios.create({
//     baseURL : "http://localhost:8080/api/",
//     headers : {
//         "Content-Type":"application/json"
//     }
// })
//
// PrivateAxios.interceptors.request.use((config) => {
//     const { accesstoken } = getAuthFromStorage();
//     if (accesstoken) {
//         config.headers.Authorization = `Bearer ${accesstoken}`;
//     }
//     return config;
// })
//
// PrivateAxios.interceptors.response.use((response) => response,
//     async (error) => {
//         const originalRequest = error.config;
//
//         if (
//             error.response?.status === 401 &&
//             !originalRequest._retry
//         ) {
//             originalRequest._retry = true;
//
//             try {
//                 const res = await axios.post("http://localhost:8080/api/auth/refresh", {
//                     token: getAuthFromStorage().refreshtoken,
//                 });
//
//                 setAuthToStorage({
//                     accesstoken: res.data.accesstoken,
//                     refreshtoken: res.data.refreshtoken,
//                 });
//
//                 originalRequest.headers.Authorization =
//                     `Bearer ${res.data.accesstoken}`;
//
//                 return PrivateAxios(originalRequest);
//             } catch (err) {
//                 clearAuthStorage();
//
//                 window.location.href = `/logout`;
//
//                 return Promise.reject(err);
//             }
//         }
//
//         return Promise.reject(error);
//     })
