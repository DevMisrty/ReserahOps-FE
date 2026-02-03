import {useQuery} from "@tanstack/react-query";
import {PrivateAxios} from "../api/PrivateAxios.js";

const useViewCaseManager = (token) => {

    const getCaseManagerDetails = async () => {
        const response = await PrivateAxios(`general/casemanager/${token}`);
        if(response.status !== 200)throw new Error("Something went wrong");
        return response.data.data;
    }

    return useQuery({
        queryKey: ["caseManager", token],
        queryFn: getCaseManagerDetails,
        enabled: !!token,
        retry: false
    })
}

export default useViewCaseManager;