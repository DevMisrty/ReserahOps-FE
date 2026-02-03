import {PrivateAxios} from "../../api/PrivateAxios.js";
import {toast} from "react-toastify";
import {useInfiniteQuery} from "@tanstack/react-query";

const useGetActiveResearcher = (isEnable) => {

    const getActiveResearcher = async ({pageParam = 0}) => {
        const response = await PrivateAxios.get(`cm/get/rs`, {
            params: {
                page: pageParam,
                limit: 10
            }
        });
        if(response.status !== 200)toast.error(response.data.data.message)
        console.log(response.data);
        const pageData = response.data.data;
        return {
            researchers: pageData.content,        // Array of researchers
            currentPage: pageData.number,         // Current page (0, 1, 2...)
            totalPages: pageData.totalPages,      // Total pages available
            totalElements: pageData.totalElements, // Total number of researchers
            isLastPage: pageData.last,            // Is this the last page?
            isFirstPage: pageData.first,          // Is this the first page?
            nextPage: pageData.last ? undefined : pageParam + 1,
        };
    }

    return useInfiniteQuery({
        queryFn:getActiveResearcher,
        enabled: isEnable,
        initialPageParam: 0,
        getNextPageParam: (lastPage) => {
            if (lastPage.isLastPage) return undefined;
            return lastPage.currentPage + 1;
        } ,

    })
}

export default useGetActiveResearcher;