import {PrivateAxios} from "../../api/PrivateAxios.js";
import {useMutation} from "@tanstack/react-query";

const useAddResearcher = (onSuccess, onError) => {

    const addResearcher = async (data) => {
        const response = await PrivateAxios.post(`admin/create/researcher`, data, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        });
        if(response.status !== 200)throw new Error("Some thing wrong hapended, ", response.data );
        console.log(response.data);
        return response.data.data;
    }

    return useMutation({
        mutationFn: addResearcher,
        onSuccess: onSuccess ,
        onError: onError
    })
}

export default useAddResearcher;