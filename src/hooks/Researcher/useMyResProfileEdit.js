import {PrivateAxios} from "../../api/PrivateAxios.js";
import {useMutation} from "@tanstack/react-query";
import {toast} from "react-toastify";

const useMyResProfileEdit = (onSuccess, onError) => {

    const profileEdit = async (data) => {
        const response = await PrivateAxios.put("rs/edit", data);
        if(response.status !== 200){
           toast.error(response.data.data.message)
        }
        console.log(response.data);
        return response.data.data;
    }


    return useMutation({
        mutationFn: profileEdit,
        onSuccess: onSuccess,
        onError: onError
    })

}

export default useMyResProfileEdit;