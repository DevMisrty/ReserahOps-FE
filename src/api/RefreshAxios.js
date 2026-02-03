import axios from "axios";
import {clearAuthStorage, getAuthFromStorage, setAuthToStorage} from "../utils/AuthHelper.js";

export const RefreshAxios = axios.create({
    baseURL : "http://localhost:8080/api/",
    headers : {
        "Content-Type":"application/json"
    }
})

RefreshAxios.interceptors.request.use((config) => {
    const { accesstoken } = getAuthFromStorage();
    if (accesstoken) {
        config.headers.Authorization = `Bearer ${accesstoken}`;
    }
    return config;
})

RefreshAxios.interceptors.response.use((response) => response,
    async (error) => {
        const originalRequest = error.config;

        if (
            error.response?.status === 401 &&
            !originalRequest._retry
        ) {
            originalRequest._retry = true;

            try {
                const res = await axios.post("/api/auth/refresh", {
                    token: getAuthFromStorage().refreshtoken,
                });

                setAuthToStorage({
                    accesstoken: res.data.accesstoken,
                    refreshtoken: res.data.refreshtoken,
                });

                originalRequest.headers.Authorization =
                    `Bearer ${res.data.accesstoken}`;

                return RefreshAxios(originalRequest);
            } catch (err) {
                clearAuthStorage();

                window.location.href = `/logout`;

                return Promise.reject(err);
            }
        }

        return Promise.reject(error);
    })