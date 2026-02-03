import {PrivateAxios} from "../../api/PrivateAxios.js";
import {useQuery} from "@tanstack/react-query";
import {toast} from "react-toastify";

const useGetMyResProfile = () => {

    const getResProfile = async () => {
        const response = await PrivateAxios.get("rs/");
        if(response.status !== 200)toast.error(response.data.data.message);
        console.log(response.data);
        return response.data.data;
    }

    return useQuery({
        queryFn:getResProfile
    })
}

export default useGetMyResProfile;