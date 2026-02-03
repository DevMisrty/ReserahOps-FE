import {PrivateAxios} from "../../api/PrivateAxios.js";
import {toast} from "react-toastify";
import {useMutation} from "@tanstack/react-query";

const useEditMyCasManProfile = ( onSuccess, onError) => {

    const editMyCasManProfile = async (data) => {
        console.log("Data for editing the CasManProfile is ", data)
        const response = await PrivateAxios.put("cm/edit", data);
        if (response.status!== 200){
            toast.error(response.data.data.message);
            return;
        }
        console.log(response.data);
        return response.data.data;
    }

    return useMutation({
        mutationFn: editMyCasManProfile,
        onSuccess: onSuccess,
        onError: onError
    })

}

export default useEditMyCasManProfile;