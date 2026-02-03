import {CheckCircle2, ChevronDown, Edit3Icon, Save, XCircle} from "lucide-react";
import useGetMyCasManProfile from "../../../hooks/CaseManager/useGetMyCasManProfile.js";
import {useNavigate} from "react-router-dom";
import {useState} from "react";
import ChangePassword from "../../../components/Popup box/ChangePassword.jsx";
import useChangePassword from "../../../hooks/CaseManager/useChangePassword.js";
import {toast} from "react-toastify";
import {Messages} from "../../../utils/constants/Messages.js";

const MyCaseManProfile = () => {

    const {data, isLoading, isError, error} = useGetMyCasManProfile();
    const navigate = useNavigate();
    const [visible , setVisible] = useState(false);
    const {mutate} = useChangePassword();

    if(isLoading)return <h1> Loading.... </h1>
    if(isError) return <h1> {error.message} </h1>

    const handlePasswordChange = (password, confirmPassword) => {
        if(password !== confirmPassword){
            toast.error(Messages.passwordEdited);
            return;
        }

        const data = {
            password,
            confirmPassword
        }

        mutate(data);
    }

    return <>
        <div className="profile-app-root">
            <div className="container">

                {/* Top Header & Action Buttons */}
                <div className="header">
                    <h1 className="header-title">
                        My Profile
                    </h1>
                    <div className="header-actions">
                        <button type="submit" onClick={()=> setVisible(true)} className="btn btn-primary">
                            <Edit3Icon size={18} />
                            Change Password
                        </button>
                        <button type="submit" onClick={() => navigate(`/cm/edit`)} className="btn btn-primary">
                            <Edit3Icon size={18} />
                            Edit Profile
                        </button>
                    </div>
                </div>

                {visible && <ChangePassword setVisible={setVisible} /> }

                {/* Main Form Box */}
                <main className="form-card">
                    <form className="profile-form">

                        {/* Name - Required */}
                        <div className="form-group">
                            <label className="form-label">
                                <span className="required">*</span> Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                placeholder="Enter Name"
                                value={data.name}
                                readOnly={true}
                                className="form-input"
                            />
                        </div>

                        {/* Email - Required */}
                        <div className="form-group">
                            <label className="form-label">
                                <span className="required">*</span> Email Address
                            </label>
                            <input
                                type="email"
                                name="email"
                                placeholder="Enter Email Address"
                                value={data.email}
                                readOnly={true}
                                className="form-input"
                            />
                        </div>

                        {/* Address */}
                        <div className="form-group">
                            <label className="form-label">Address</label>
                            <input
                                type="text"
                                name="address"
                                placeholder="Enter Address"
                                value={data.address}
                                readOnly={true}
                                className="form-input"
                            />
                        </div>

                        {/* State - Dropdown */}
                        <div className="form-group">
                            <label className="form-label">State</label>
                            <div className="select-wrapper">
                                <select
                                    name="state"
                                    value={data.state}
                                    disabled={true}
                                    className={`form-input select-input`}
                                >
                                    <option value="" disabled hidden>Select State</option>
                                    <option value="California">California</option>
                                    <option value="Texas">Texas</option>
                                    <option value="New York">New York</option>
                                    <option value="Florida">Florida</option>
                                    <option value="Illinois">Illinois</option>
                                    <option value="Pennsylvania">Pennsylvania</option>
                                    <option value="Ohio">Ohio</option>
                                    <option value="Georgia">Georgia</option>
                                    <option value="North Carolina">North Carolina</option>
                                    <option value="Michigan">Michigan</option>
                                </select>
                                <div className="select-icon">
                                    <ChevronDown size={20} />
                                </div>
                            </div>
                        </div>

                        {/* City - Dropdown */}
                        <div className="form-group">
                            <label className="form-label">City</label>
                            <div className="select-wrapper">
                                <select
                                    name="city"
                                    value={data.city}
                                    disabled={true}
                                    className={`form-input select-input`}
                                >
                                    <option value="" disabled hidden>Select City</option>
                                    <option value="LA">Los Angeles</option>
                                    <option value="NYC">New York City</option>
                                    <option value="HOU">Houston</option>
                                </select>
                                <div className="select-icon">
                                    <ChevronDown size={20} />
                                </div>
                            </div>
                        </div>

                        {/* Zip */}
                        <div className="form-group">
                            <label className="form-label">Zip</label>
                            <input
                                type="text"
                                name="zip"
                                placeholder="Enter Zip"
                                value={data.zip}
                                readOnly={true}
                                className="form-input"
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Current Profile Status</label>
                            <input
                                type="text"
                                value={data.isActive ? "Active" : "Inactive"}
                                readOnly={true}
                                className="form-input"
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Assigned Cases / Created Cases</label>
                            <input
                                style ={{color: "blue"} }
                                type="text"
                                value={data.assignCases}
                                readOnly={true}
                                className="form-input"
                            />
                        </div>

                        {/* Profile Picture Upload */}
                        {/*<div className="form-group full-width">*/}
                        {/*    <label className="upload-btn">*/}
                        {/*        Profile Picture*/}
                        {/*    </label>*/}
                        {/*    {data.file && (*/}
                        {/*        <div className="file-info">*/}
                        {/*            <CheckCircle2 size={16} className="success-icon" />*/}
                        {/*            <span className="file-name">{data.file}</span>*/}
                        {/*            <img*/}
                        {/*                src={`http://localhost:8080/uploads/${data.file}`}*/}
                        {/*                style={{*/}
                        {/*                    maxWidth: '50px',*/}
                        {/*                    maxHeight: '50px',*/}
                        {/*                    marginTop: '10px',*/}
                        {/*                    display: 'block',*/}
                        {/*                    borderRadius: '50%',*/}
                        {/*                }}*/}
                        {/*                alt="Profile Picture" />*/}
                        {/*        </div>*/}
                        {/*    )}*/}
                        {/*</div>*/}
                    </form>

                    {/* Spacer for bottom layout */}
                    <div className="form-bottom-spacer"></div>
                </main>

            </div>
        </div>
    </>
}

export default MyCaseManProfile;