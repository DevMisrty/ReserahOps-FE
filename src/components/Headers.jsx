import {useContext} from "react";
import AuthContext from "../context/AuthProvider.jsx";
import './Headers.css';
import {useNavigate} from "react-router-dom";
import {LogOut } from 'lucide-react';

function Headers(){

    const { auth } = useContext(AuthContext);
    const navigate = useNavigate();

    const imageUrl = auth.image ?  auth.image : "https://picsum.photos/seed/user123/100/100";

    function onLogout() {
        navigate("/logout");
    }

    let isAdmin = true
    if(auth.role !== 'ADMIN'){
        isAdmin = false;
    }

    return <>
        <header className="header-root">
            <div className="header-right">
                <button onClick={onLogout} className="logout-button">
                    <LogOut size={18} />
                    <span>Logout</span>
                </button>

                <div className="avatar-container"
                     title={"My Profile"}
                     onClick={() => {
                    if(!isAdmin)navigate('profile');
                }} >
                    <img
                        src={imageUrl}
                        alt="User Avatar"
                        className="avatar-image"
                    />
                </div>
            </div>
        </header>
    </>
}

export default Headers;