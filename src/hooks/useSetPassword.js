import {useMutation} from "@tanstack/react-query";
import {PrivateAxios} from "../api/PrivateAxios.js";
import axios from "axios";

const useSetPassword = (onSuccessCallBack, onErrorCallBack, token) => {

    const setPassword = async (password) => {
        const response = await axios.post(`http://127.0.0.1:8080/api/cm/register/${token}`, password)
        if(response.status !== 201)throw new Error(response.data.message);
        return response.data.data;
    }

    return useMutation({
        mutationFn: setPassword,
        onSuccess: onSuccessCallBack,
        onError: onErrorCallBack
    })
}

export default useSetPassword;