import {PrivateAxios} from "../../api/PrivateAxios.js";
import {toast} from "react-toastify";
import {useQuery} from "@tanstack/react-query";

const useGetCaseDetails = (id) => {

    const getCaseDetails = async () => {
        const response = await PrivateAxios.get(`general/case/${id}`);
        if(response.status !== 200)toast.error(response.data.data.message);
        console.log(response.data);
        return response.data.data;
    }

    return useQuery({
        queryFn: getCaseDetails,
        queryKey: ["case", id]
    })

}

export default useGetCaseDetails;