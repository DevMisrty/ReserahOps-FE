import {Link, useNavigate} from "react-router-dom";
import {useForm} from "react-hook-form";
import {useContext, useEffect} from "react";
import AuthContext from "../../context/AuthProvider.jsx";
import useForgotPassword from "../../hooks/Auth/useForgotPassword.js";
import {toast, ToastContainer} from "react-toastify";
import {Messages} from "../../utils/constants/Messages.js";
import "./LoginPage.css"
import {ArrowLeft, Eye} from 'lucide-react';

const ForgotPassword = () => {

    const navigate = useNavigate();
    const {auth } = useContext(AuthContext);

    const onSuccess = () => {
        toast.success(Messages.ResetPasswordMailSend);
    }

    const onError = (error) => {
        toast.error(error.message);
    }

    const {mutate: resetPassword} = useForgotPassword(onSuccess, onError);

    const { register,
        handleSubmit,
        formState: {errors}
    }  =useForm();

    useEffect(() => {
        if(auth.refreshtoken){
            navigate("/login")
        }
    }, []);

    function handleResetPasswordSubmit(data){
        resetPassword(data);
    }

    return <>
        <div className="layout-wrapper">
            <div className="layout-content">
                <div className="header-container">
                    <h1 className="header-title">Reset Password</h1>
                    <p className="header-subtitle">Please enter your registered email id. </p>
                </div>
                <form onSubmit={handleSubmit(handleResetPasswordSubmit)} className="form">
                    <div className="form-group">
                        <label className="label">
                            <span className="required-star">*</span> Enter Email
                        </label>
                        <div className="input-container">
                            <input
                                type="email"
                                required
                                placeholder="Enter your registered email"
                                {
                                    ...register("email", {
                                        required:"Email must be provided",
                                        pattern: {
                                            value: /\S+@\S+\.\S+/,
                                            message: "Enter email in correct format"
                                        }
                                    })
                                }
                                className="input"
                            />
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => navigate("/login")}
                        className=" auth-link-button secondary"
                    >
                        <ArrowLeft size={14} style={{ marginRight: '4px' }} /> Back To Login
                    </button>

                    <button
                        type="submit"
                        className="submit-btn"
                    >
                        {"send link"}
                    </button>
                </form>
            </div>
            <ToastContainer position={"top-center"} />
        </div>
    </>
}

export default ForgotPassword;