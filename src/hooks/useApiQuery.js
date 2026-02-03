import {PrivateAxios} from "../api/PrivateAxios.js";
import {useQuery} from "@tanstack/react-query";

function useApiQuery(){

    const fetchApi = async () => {
        let response = await PrivateAxios.get("general/getString");
        console.log(response);
        return response.data.data;
    }

    return useQuery({
        queryKey: ['Fetchapi'],
        queryFn : fetchApi
    })
}

export default useApiQuery;