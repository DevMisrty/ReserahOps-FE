import {PrivateAxios} from "../../api/PrivateAxios.js";
import {useMutation} from "@tanstack/react-query";

const useEditResearcher= (id, onSuccess, onError) => {

    const editResearcher = async (data) => {
        const response = await PrivateAxios.put(`admin/edit/researcher/${id}`, data);
        if(response.status !== 202)throw new Error("Bad Request,", response.data.data.message);
        console.log(response.data.data);
        return response.data.data;
    }

    return useMutation({
        mutationFn: editResearcher,
        onSuccess : onSuccess,
        onError: onError
    })

}
export default useEditResearcher;