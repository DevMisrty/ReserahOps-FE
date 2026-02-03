import {useMutation} from "@tanstack/react-query";
import {PrivateAxios} from "./PrivateAxios.js";

const useEditCaseManager = (id, onSuccess, onError) => {

    const editCaseManager = async (data) => {
        const response = await PrivateAxios.put(`admin/edit/casemanager/${id}`,data);
        if(response.status!== 202)throw new Error("Bad request");
        console.log("Response for, /admin/edit/casemanager, ", response.data);
        return response.data.data;
    }

    return useMutation({
        mutationFn : editCaseManager,
        onSuccess: onSuccess,
        onError : onError
    })
}

export default useEditCaseManager;