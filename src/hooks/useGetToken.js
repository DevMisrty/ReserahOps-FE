import {useQuery} from "@tanstack/react-query";
import {PrivateAxios} from "../api/PrivateAxios.js";
import axios from "axios";

const useGetToken = (token) => {

    const getToken = async () => {
        const response = await axios.get(`http://127.0.0.1:8080/api/general/token/${token}`);
        if(response.status !== 200)throw new Error(response.data.message);
        console.log(response.data.data);
        return response.data.data;
    }

    return useQuery({
        queryKey: ["token"],
        queryFn: getToken,
        enabled: !!token,
        retry: false
    })
}
export default useGetToken;