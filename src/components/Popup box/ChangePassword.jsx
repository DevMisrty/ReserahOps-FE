import {useState} from "react";
import {Messages} from "../../utils/constants/Messages.js";
import {toast} from "react-toastify";
import "./ChanegPassword.css";
import {Eye, EyeOff} from "lucide-react";
import useChangePassword from "../../hooks/CaseManager/useChangePassword.js";

const ChangePassword = ({setVisible}) => {

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword , setShowPassword] = useState(false);
    const [showConfirmPassword , setShowConfirmPassword] = useState(false);
    const {mutate} = useChangePassword();

    const handleSubmit = (event) => {
        event.preventDefault();

        if(password !== confirmPassword){
            toast.error(Messages.passwordNotMatch);
            return;
        }
        const data = {
            password,
            confirmPassword
        }

        mutate(data);
        setVisible(false);
    }

    return <>
        <div className="profile-app-root">
            <div className="modal-overlay">
                <div className="modal-container">
                    <div className="modal-header">
                        <h2 className="header-title" style={{ fontSize: '20px' }}>Change Password</h2>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="modal-body">

                            <div className="form-group" style={{ marginBottom: '20px' }}>
                                <label className="form-label">
                                    New Password <span className="required">*</span>
                                </label>
                                <div className="password-input-wrapper">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••••••"
                                        className="form-input"
                                        required
                                    />
                                    <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>

                            <div className="form-group">
                                <label className="form-label">
                                    Confirm Password <span className="required">*</span>
                                </label>
                                <div className="password-input-wrapper">
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        placeholder="••••••••"
                                        className="form-input"
                                        required
                                    />
                                    <button type="button" className="password-toggle" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                                        {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="modal-footer">
                            <button
                                type="button"
                                onClick={() => setVisible(false)}
                                className="btn btn-outline"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"

                                className="btn btn-primary"
                                style={{ minWidth: '100px' }}
                            >
                                { 'Save'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </>
}

export default ChangePassword;