import {PrivateAxios} from "../../api/PrivateAxios.js";
import {toast} from "react-toastify";
import {useQuery} from "@tanstack/react-query";

const useGetMyCasManProfile = () => {

    const getMyCasManProfile = async () => {
        const response = await PrivateAxios.get("cm/");
        if(response.status!== 200)toast.error(response.data.data.message);
        console.log("My profile details, CM has been fetched successfully. ", response);
        return response.data.data;
    }

    return useQuery({
        queryKey: ["casemanager"],
        queryFn: getMyCasManProfile
    })
}

export default useGetMyCasManProfile;