import {Eye, EyeOff} from "lucide-react";
import {Lock, Save, XCircle} from "lucide-react";
import { useState} from "react";
import "./RegisterCaseManager.css"
import {useForm} from "react-hook-form";
import {toast, ToastContainer} from "react-toastify";
import useSetPassword from "../../hooks/useSetPassword.js";
import {useNavigate, useParams} from "react-router-dom";
import useGetToken from "../../hooks/useGetToken.js";
import TokenUsed from "../../components/TokenUsed.jsx";
import {Messages} from "../../utils/constants/Messages.js";

export default function RegisterCaseManager(){

    const navigate = useNavigate();

    const {token} = useParams();
    const {mutate} = useSetPassword(onSuccess,onError, token);
    const {register,
        handleSubmit,
        reset,
        formState: {errors}} = useForm();

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const {data, isLoading, isError, error} = useGetToken(token);

    if (isLoading) return <div>Loading...</div>;
    if (isError) return <div>Error: {error.message}</div>;
    if (!data) return <div>No data available</div>;
    if(data.status === "EXPIRE"){
        return <TokenUsed message={"You have successfully created the Password."} />
    }

    const givenTime = new Date(data.expiresIn);
    const now = new Date();

    if (givenTime < now) {
        return <TokenUsed message={"Token Duration is Expired, pls ask admin to create an new request. "} />
    }

    function handlePasswordSubmit(data) {
        console.log("password is ", data);

        if(data.password !== data.confirmPassword){
            toast.error(Messages.passwordNotMatch)
            return;
        }

        const password = {
            password: data.password,
            confirmPassword: data.confirmPassword
        }
        mutate(password);
    }

    function onSuccess(){
        toast.success("Password Set Successfully");
        reset();
        navigate("/");
    }

    function onError(){
        toast.error("Password Set Failed");
        reset();
    }

    return <>
        <div className="profile-app-root">
            <div className="container">

                {/* Dynamic Header */}
                <div className="header">
                    <h1 className="header-title">
                         Set Account Password
                    </h1>
                    <div className="header-actions">
                        <button type="button" className="btn btn-outline" onClick={() => reset()}>
                            <XCircle size={18} />
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="btn btn-primary"
                            onClick={ handleSubmit(handlePasswordSubmit)}
                        >
                            <Save size={18} />
                             Save Password
                        </button>
                    </div>
                </div>

                {/* Main Form Card */}
                <main className="form-card">
                        <form className="profile-form single-field-form">
                            <div className="form-group full-width">
                                <label className="form-label"><span className="required">*</span> Password</label>
                                <div className="password-input-wrapper">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        placeholder="Enter Password"
                                        {...register("password", {
                                            required:"Password must be present, and Between 3 to 25 length",
                                            minLength: {value: 3, message: "Password must be at least 3 characters long"},
                                            maxLength: {value: 25, message: "Password must be at most 25 characters long"}
                                        })}
                                        className="form-input"
                                    />
                                    <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                                {errors.password && (
                                    <p style={{ color: 'red', fontSize: '13px', marginTop: '5px' }}>
                                        {errors.password.message}
                                    </p>
                                )}
                            </div>
                            <div className="form-group full-width">
                                <label className="form-label"><span className="required">*</span> Confirm Password</label>
                                <div className="password-input-wrapper">
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        name="password"
                                        placeholder="Enter Password"
                                        {...register("confirmPassword", {
                                            required:"Confirm Password must be present, and Between 3 to 25 length",
                                            minLength: {value: 3, message: "Confirm Password must be at least 3 characters long"},
                                            maxLength: {value: 25, message: "Confirm Password must be at most 25 characters long"}
                                        })}
                                        className="form-input"
                                    />
                                    <button type="button" className="password-toggle" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                                        {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                                {errors.confirmPassword && (
                                    <p style={{ color: 'red', fontSize: '13px', marginTop: '5px' }}>
                                        {errors.confirmPassword.message}
                                    </p>
                                )}
                            </div>
                        </form>
                    <div className="form-bottom-spacer"></div>
                </main>
            </div>
        </div>

        <ToastContainer position={"top-center"} />
        </>
}