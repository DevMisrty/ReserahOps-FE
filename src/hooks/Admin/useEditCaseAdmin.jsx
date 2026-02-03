import {PrivateAxios} from "../../api/PrivateAxios.js";
import {toast} from "react-toastify";
import {useMutation} from "@tanstack/react-query";

const useEditCaseAdmin = ( onSuccess, onError ) => {

    const updateCase = async (data) => {
        console.log(data)
        const response = await PrivateAxios.put(`admin/case/${data.caseId}`, data);
        if(response.status !== 200)toast.error(response.data.data.message);
        console.log(response.data);
        return response.data;
    }

    return useMutation({
        mutationFn: updateCase,
        onError: onError,
        onSuccess: onSuccess
    })
}

export default useEditCaseAdmin;