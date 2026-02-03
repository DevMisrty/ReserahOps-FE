import {Eye} from "lucide-react";
import {Link, useNavigate, useParams} from "react-router-dom";
import {toast, ToastContainer} from "react-toastify";
import {useState} from "react";
import useResetPassword from "../../hooks/Auth/useResetPassword.js";
import {Messages} from "../../utils/constants/Messages.js";
import {useForm} from "react-hook-form";
import {useQuery} from "@tanstack/react-query";
import {AuthAxios} from "../../api/AuthAxios.js";

const ResetPassword = () => {

    const {id} = useParams();

    const isTokenExpired = (expiresAt) => {
        return new Date(expiresAt).getTime() < Date.now();
    };

    const [isUse, setUse] = useState(false);
    const [isExpire, setExpire] = useState(false);

    const {data, isLoading, isError, error} = useQuery({
        queryKey: ["token", id],
        queryFn: async () => {
            const response = await AuthAxios.get(`/resetpassword/${id}`);
            if(response.status !== 200){
                toast.error(response.data.data.message);
                return;
            }
            console.log(response.data.data);
            setUse(response.data.data.isUsed);
            setExpire(isTokenExpired(response.data.data.expiresAt));
            return response.data.data;
        }
    });

    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: {errors}
    } = useForm()

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const onSuccess = () => {
        toast.success(Messages.passwordEdited);
        navigate("/login")
    }

    const onError = (error) => {
        toast.error(error.message);
    }

    const {mutate} = useResetPassword(onSuccess, onError)

    function handleResetPassword(data) {
        if(data.password !== data.confirmPassword){
            toast.error(Messages.passwordNotMatch);
            return;
        }

        const response = {
            password: data.password,
            confirmPassword: data.confirmPassword,
            token: id
        }

        console.log(response);
        mutate(response);

    }

    if(isLoading)return <p> loading... </p>
    if(isError)return

    return <>
        <div className="layout-wrapper">
            <div className="layout-content">
                <div className="header-container">
                    <h1 className="header-title">Reset Password</h1>
                    <p className="header-subtitle">Please enter your password and confirm password.</p>
                </div>

                { isUse && <p> Password has been reseted </p> }
                { isExpire && <p> Password Reset Link has been expired </p> }
                { !isUse && !isExpire && <form onSubmit={handleSubmit(handleResetPassword)} className="form">
                    <div className="form-group" style={{ marginBottom: '0.5rem' }}>
                        <label className="label">
                            <span className="required-star">*</span> Enter Password
                        </label>
                        <div className="input-container">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                required
                                placeholder="Enter your password"
                                className="input"
                                {...register("password",{
                                        required: "Password must be present"
                                    }
                                )}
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
                    <div className="form-group" style={{ marginBottom: '0.5rem' }}>
                        <label className="label">
                            <span className="required-star">*</span> Enter Confirm Password
                        </label>
                        <div className="input-container">
                            <input
                                type={showConfirmPassword ? 'text' : 'password'}
                                required
                                placeholder="Enter your password"
                                {...register("confirmPassword",{
                                        required: "Confirm Password must be present"
                                    }
                                )}
                                className="input"
                                style={{ paddingRight: '3.5rem' }}
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="password-toggle"
                                aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                            >
                                <Eye size={22} style={{ opacity: showConfirmPassword ? 1 : 0.6 }} />
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="submit-btn"
                    >
                        Reset Password
                    </button>
                </form>
                }
            </div>
            <ToastContainer position={"top-center"} />
        </div>
    </>
}


export default ResetPassword;