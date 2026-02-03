// utils/authStorage.js
export const getAuthFromStorage = () => ({
    accesstoken: localStorage.getItem("accesstoken") || "",
    refreshtoken: localStorage.getItem("refreshtoken") || "",
    role: localStorage.getItem("role") || "",
    image: localStorage.getItem("image") || "",
});

export const setAuthToStorage = (auth) => {
    localStorage.setItem("accesstoken", auth.accesstoken);
    localStorage.setItem("refreshtoken", auth.refreshtoken);
    localStorage.setItem("role", auth.role);
    localStorage.setItem("image", auth.image);
};

export const clearAuthStorage = () => {
    ["accesstoken", "refreshtoken", "role", "image"].forEach((k) =>
        localStorage.removeItem(k)
    );
};
