import {PrivateAxios} from "../../api/PrivateAxios.js";
import {toast} from "react-toastify";
import {useMutation} from "@tanstack/react-query";

const useCreateCase = (onSuccess) => {


    const createCase = async () => {
        const response = await PrivateAxios.post("cm/create/case");
        if(response.status !== 200)toast.error(response.data.data.message);
        console.log(response);
        console.log("new Case id is", response.data.data);
        return response.data.data;
    }

    return useMutation({
        mutationFn:createCase,
        onSuccess: onSuccess
    })

}

export default useCreateCase;