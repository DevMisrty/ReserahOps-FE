import {useMutation} from "@tanstack/react-query";
import {AuthAxios} from "./AuthAxios.js";
import {useNavigate} from "react-router-dom";
import {UsersRole} from "../utils/constants/Enums.js";
import useAuthContext from "../hooks/useAuthContext.jsx";

export default function useAuth(onError){

    const navigate = useNavigate();
    const { setAuth } = useAuthContext();

    function storeImageUrl(data){
        const image = `http://localhost:8080/uploads/${data.data.fileName}`;
        console.log(image);
        localStorage.setItem("image", image);
        setAuth( prev => ({...prev, image}));
    }

    // return the useMutation, as this will return the Mutate object, which contains Data, and mutate, and many more functions.
    return useMutation({
            mutationFn: async ({email, password}) => {
                const response = await AuthAxios.post("/login", {email, password});
                if (response.status !== 202) {
                    console.log("Error, as Response.status is ", response.status)
                    throw new Error("Could not Login, pls try correct credentials. ")
                }
                return response.data;
            },
            onSuccess: (data) => {
                console.log(data);

                const accesstoken = data.data.accessToken;
                const refreshtoken = data.data.refreshToken;

                const role = data.data.role;
                console.log("AT, RT, and Role are", accesstoken, refreshtoken, role);

                setAuth({ accesstoken , refreshtoken, role });
                localStorage.setItem("accesstoken", accesstoken);
                localStorage.setItem("refreshtoken", refreshtoken);
                localStorage.setItem("role", role);

                console.log("Auth Context has been updated");

                if (role === UsersRole.admin) {
                    navigate("/admin/case");
                } else if (role === UsersRole.cm) {
                    storeImageUrl(data);
                    navigate("/cm/cases")
                } else if (role === UsersRole.rs) {
                    storeImageUrl(data);
                    navigate("/rs/cases");
                }
            },

            onError : onError
        }
    );
}