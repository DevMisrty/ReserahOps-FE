import {Eye, EyeOff, Save, XCircle} from "lucide-react";
import {useState} from "react";
import {useForm} from "react-hook-form";
import useGetToken from "../../../hooks/useGetToken.js";
import {useNavigate, useParams} from "react-router-dom";
import TokenUsed from "../../../components/TokenUsed.jsx";
import useResSetPassword from "../../../hooks/Researcher/useResSetPassword.js";
import {toast, ToastContainer} from "react-toastify";
import "../../CaseManager/RegisterCaseManager.css"
import {Messages} from "../../../utils/constants/Messages.js";

const RegisterResearcher = () => {

    const {token } = useParams();
    const navigate = useNavigate();

    const onSuccess = () => {
        console.log("onSuccess called"); // Check if this logs
        toast.success("Password Set Successfully");
        reset();
        navigate("/");
    }

    const onError = () => {
        toast.error("Password Set Failed");
        reset();
    }

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);


    const {
        register,
        handleSubmit,
        reset,
        formState: {errors}
    } = useForm();

    const {mutate} = useResSetPassword(token, onSuccess, onError);

    const {data, isPending, isError, error} = useGetToken(token);
    if (isPending) return <p>Loading...</p>;
    if (isError) return <p>{error.message}</p>;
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
            toast.error(Messages.passwordNotMatch);
            return;
        }

        const password = {
            password: data.password,
            confirmPassword: data.confirmPassword
        }

        mutate(password);
    }

    return <>
        <div className="profile-app-root">
            <div className="container">

                {/* Dynamic Header */}
                <div className="header">
                    <h1 className="header-title">
                        SET Account Password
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

export default RegisterResearcher;