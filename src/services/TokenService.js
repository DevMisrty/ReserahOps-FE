import useAuthContext from "../hooks/useAuthContext.jsx";

export default function TokenService(){

    const {auth} = useAuthContext();

    return auth;
}