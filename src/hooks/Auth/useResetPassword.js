import {AuthAxios} from "../../api/AuthAxios.js";
import {toast} from "react-toastify";
import {useMutation} from "@tanstack/react-query";

const useResetPassword = (onSuccess, onError) => {

    const resetPassword = async (data) => {
        const response = await AuthAxios.post("/resetpassword", data);
        if(response.status !== 200) {
            toast.error(response.data.data.message);
            return;
        }
        console.log("/resetPassword" , response.data.data);
        return response.data.data;
    }

    return useMutation({
        mutationFn: resetPassword,
        onSuccess,
        onError
    })
}

export default useResetPassword;