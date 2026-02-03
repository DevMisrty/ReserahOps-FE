import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { setAxiosInterceptors } from '../api/PrivateAxios';
import useAuthContext from '../hooks/useAuthContext';
import useRefreshToken from '../hooks/useRefreshToken';

function AxiosSetup({ children }) {
    const { auth } = useAuthContext();
    const navigate = useNavigate();
    const refreshToken = useRefreshToken();

    useEffect(() => {
        // Set up the interceptors with React hooks
        setAxiosInterceptors(auth, navigate, refreshToken);
    }, [auth, navigate, refreshToken]);

    return children;
}

export default AxiosSetup;