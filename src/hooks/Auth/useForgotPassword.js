import {PrivateAxios} from "../../api/PrivateAxios.js";
import {toast} from "react-toastify";
import {useMutation} from "@tanstack/react-query";
import {AuthAxios} from "../../api/AuthAxios.js";

const useForgotPassword = (onSuccess, onError) => {

    const resetPassword = async (data) => {
        const response = await AuthAxios.post("/forgotpassword", data);
        if(response.status !== 200) {
            toast.error(response.data.data.message);
            return;
        }
        console.log(response.data.data.message);
        toast.success(response.data.data.message);
        return response.data.data;
    }

    return useMutation({
        mutationFn: resetPassword,
        onSuccess,
        onError
    })

}

export default useForgotPassword;