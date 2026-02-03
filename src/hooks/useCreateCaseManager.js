import {useMutation} from "@tanstack/react-query";
import {PrivateAxios} from "../api/PrivateAxios.js";
import createCMAxios from "../api/createCMAxios.js";

const useCreateCaseManager = (onSuccessCallBack, onErrorCallBack) => {

    const createCaseManager = async (formData) => {
        const response = await createCMAxios(formData);
        console.log(response);
        if(response.status !== 200){
            console.log(response.data.message);
            throw new Error(response.data.message);
        }
        return response.data;
    }

    return useMutation({
        mutationFn: createCaseManager,
        onSuccess : () => {
            onSuccessCallBack();
            console.log("Case Manager profile has been created successfully.")
        },
        onError: (error) => {
            console.error("Mutation error:", error);
            onErrorCallBack?.(error); // Make sure to pass the error to the callback
        }
    })
}

export default useCreateCaseManager;