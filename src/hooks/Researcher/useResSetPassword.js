import {PrivateAxios} from "../../api/PrivateAxios.js";
import {useMutation} from "@tanstack/react-query";
import axios from "axios";

const useResSetPassword = (token, onSuccess, onError) => {

    const setPassword = async (data) => {
        const response = await axios.post(`http://127.0.0.1:8080/api/rs/register/${token}`, data);
        if(response.status !== 201)throw new Error("Something went wrong,", response.data.data.message);
        console.log(response.data);
        return response.data.data;
    }

    return useMutation({
        mutationFn: setPassword,
        onSuccess : onSuccess,
        onError : onError
    })
}

export default useResSetPassword;