import {useContext, useEffect, useState} from "react";
import useAuth from "../../api/UseAuth.js";
import {Link} from "react-router-dom";
import {EyeOff, Eye} from 'lucide-react';
import './LoginPage.css';
import {toast, ToastContainer} from "react-toastify";
import AuthContext from "../../context/AuthProvider.jsx";
import {useNavigate} from "react-router-dom";
import {UsersRole} from "../../utils/constants/Enums.js";

function LoginPage(){

    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const {setAuth} = useContext(AuthContext);
    const navigate= useNavigate();

    const onError = (error) => {
        toast.error(error.response.data.message);
        console.log(error);
    }

    const {mutate ,isPending : isLoading , isError} = useAuth(onError);

    useEffect(() => {
        const role = localStorage.getItem("role");
        const accesstoken = localStorage.getItem("accesstoken");
        const refreshtoken = localStorage.getItem("refreshtoken");
        const image = localStorage.getItem("image") || "";
        setAuth({
            role, accesstoken, refreshtoken, image
        })
        if(role === UsersRole.admin )navigate("/admin/case")
        else if(role === UsersRole.cm) navigate("/cm/cases")
        else if(role === UsersRole.rs) navigate("/rs/cases")
    }, []);

    async function handleSubmit(e) {
        e.preventDefault();

        mutate({email, password});

        console.log(isLoading, "IsPending");
        console.log(isError, "IsError");
    }

    return (
        <>
            <div className="layout-wrapper">
                <div className="layout-content">
                    <div className="header-container">
                        <h1 className="header-title">Welcome</h1>
                        <p className="header-subtitle">Please enter your log in details to connect.</p>
                    </div>
                    <form onSubmit={handleSubmit} className="form">
                        <div className="form-group">
                            <label className="label">
                                <span className="required-star">*</span> Enter Email
                            </label>
                            <div className="input-container">
                                <input
                                    type="email"
                                    required
                                    placeholder="Enter your registered email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="input"
                                />
                            </div>
                        </div>

                        <div className="form-group" style={{ marginBottom: '0.5rem' }}>
                            <label className="label">
                                <span className="required-star">*</span> Enter Password
                            </label>
                            <div className="input-container">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="input"
                                    style={{ paddingRight: '3.5rem' }}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="password-toggle"
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    <Eye size={22} style={{ opacity: showPassword ? 1 : 0.6 }} />
                                </button>
                            </div>
                        </div>

                        <div style={{ width: '100%' }}>
                            <Link to={"/forgot-password"} className="forgot-link">
                                Forgot Password?
                            </Link>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="submit-btn"
                        >
                            {isLoading ? 'Connecting...' : 'Login'}
                        </button>
                    </form>
                </div>
                <ToastContainer position={"top-center"} />
            </div>
        </>
    )
}

export default LoginPage;