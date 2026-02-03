import {PrivateAxios} from "../../api/PrivateAxios.js";
import {toast} from "react-toastify";
import {useMutation} from "@tanstack/react-query";
import {useNavigate} from "react-router-dom";

const useUpdateCase = ( onSuccess, onError ) => {

    const navigate = useNavigate();

    const updateCase = async (data) => {
        console.log(data)
        const response = await PrivateAxios.post(`cm/case/save`, data);
        if(response.status !== 200)toast.error(response.data.data.message);
        console.log(response.data);
        return response.data;
    }

    return useMutation({
        mutationFn: updateCase,
        onError: ()=> {
            onError();
            navigate("/cm")
        },
        onSuccess: onSuccess
    })
}

export default useUpdateCase;