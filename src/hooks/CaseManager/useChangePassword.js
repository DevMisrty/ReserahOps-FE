import {toast} from "react-toastify";
import {PrivateAxios} from "../../api/PrivateAxios.js";
import {useMutation} from "@tanstack/react-query";
import {Messages} from "../../utils/constants/Messages.js";

const useChangePassword = () => {

    const changePassword = async (data) => {
        const response = await PrivateAxios.post("general/change/password",  data);

        if(response.status !== 200){
            toast.success(response.data.data.message);
        }

        console.log(response.data.data);
        return response.data.data;
    }

    return useMutation({
        mutationFn: changePassword,
        onSuccess: () => toast.success(Messages.passwordEdited),
        onError: (error) => toast.error(error.message),
    })
}

export default useChangePassword;
