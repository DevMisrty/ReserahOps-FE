import { useEffect, useState} from "react";

export const useDebounce = (value, delay= 500) => {

    const [debounce, setDebounce] = useState("");

    useEffect(() => {
        const timeout = setTimeout(() => {
            setDebounce(value);
        }, delay)

        return ()=> clearTimeout(timeout);
    }, [value, delay]);

    return debounce;
}