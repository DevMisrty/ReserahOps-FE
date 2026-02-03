import {PrivateAxios} from "../../api/PrivateAxios.js";
import {useQuery} from "@tanstack/react-query";

const useGetResearcher = (id) => {

    const getResearcher = async () => {
        const response = await PrivateAxios.get(`general/researcher/${id}`);
        if( response.status !== 200) throw new Error(response.data.message );
        console.log(response.data.data);
        return response.data.data;
    }

    return useQuery({
        queryKey: ["researcher", id],
        queryFn: getResearcher,
        enabled: !!id,
        retry: false
    })

}
export default useGetResearcher;