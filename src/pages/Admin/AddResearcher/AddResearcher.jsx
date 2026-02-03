import "../AddCaseManager.css"
import {CheckCircle2, ChevronDown, Save, Upload, XCircle} from "lucide-react";
import {useState} from "react";
import {toast} from "react-toastify";
import useAddResearcher from "../../../hooks/Researcher/useAddResearcher.js";
import {useNavigate} from "react-router-dom";

const AddResearcher = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name : "",
        email : "",
        address : "",
        state : "",
        city : "",
        zip : "",
        experience:"",
        file: null
    })

    const onSuccess = () => {
        console.log("onSuccess called"); // Check if this logs
        toast.success("Researcher profile created successfully. ");
        toast.success("pls check the mail. to activate the account. ");
        setFormData({
            name : "",
            email : "",
            address : "",
            state : "",
            city : "",
            zip : "",
            file: null
        })
        navigate("/admin/rs")
    }

    const onError = (error) => {
        console.log("Couldn't create the profile, ", error);
        toast.error("Couldn't create the profile, ", error);
    }

    const  {mutate} = useAddResearcher(onSuccess, onError);

    const handleFileChange = (e) => {
        const file = e.target.files?.[0] || null;
        setFormData(prev => ({ ...prev, file: file }));
    };


    function handleInputChange(event) {
        const {name, value } = event.target
        setFormData(prev => ({
            ...prev,
            [name] : value
        }))
    }

    function handleSubmit(){
        
        if (!formData.name.trim()) {
            toast.error("Name is required");
            return;
        }
        if (!formData.email.trim()) {
            toast.error("Email is required");
            return;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            toast.error("Please enter a valid email address");
            return;
        }
        if (!formData.address.trim()) {
            toast.error("Address is required");
            return;
        }
        if (!formData.state.trim()) {
            toast.error("Please select a state");
            return;
        }
        if (!formData.city.trim()) {
            toast.error("City is required");
            return;
        }
        if (!formData.experience.trim()) {
            toast.error("Experience is required");
            return;
        }
        if (!/^\d+$/.test(formData.experience)) {
            toast.error("Experience must be a number");
            return;
        }
        if (!formData.zip.trim()) {
            toast.error("Zip code is required");
            return;
        }
        if (!/^\d+$/.test(formData.zip)) {
            toast.error("Zip code must contain only numbers");
            return;
        }
        if (!formData.file) {
            toast.error("Profile picture is required");
            return;
        }
        if (!formData.file.type.startsWith("image/")) {
            toast.error("Only image files are allowed");
            return;
        }

        const data = new FormData();
        const requestDto = {
            name : formData.name,
            email : formData.email,
            address : formData.address,
            state : formData.state,
            city : formData.city,
            zip : formData.zip,
            experience : formData.experience
        }

        data.append('requestDto',
            new Blob([JSON.stringify(requestDto)], { type: 'application/json' })
        );
        data.append('file',formData.file);

        mutate(data);

    }


    return (<>
        <div className="profile-app-root">
            <div className="container">

                {/* Top Header & Action Buttons */}
                <div className="header">
                    <h1 className="header-title">
                        Create New Researcher Profile
                    </h1>
                    <div className="header-actions">
                        <button type="button" className="btn btn-outline">
                            <XCircle size={18} />
                            Cancel
                        </button>
                        <button type="submit" onClick={handleSubmit} className="btn btn-primary">
                            <Save size={18} />
                            Create
                        </button>
                    </div>
                </div>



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
                                value={formData.name}
                                onChange={handleInputChange}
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
                                value={formData.email}
                                onChange={handleInputChange}
                                className="form-input"
                            />
                        </div>

                        {/* Address */}
                        <div className="form-group">
                            <label className="form-label"><span className="required">*</span>Address</label>
                            <input
                                type="text"
                                name="address"
                                placeholder="Enter Address"
                                value={formData.address}
                                onChange={handleInputChange}
                                className="form-input"
                            />
                        </div>

                        {/* State - Dropdown */}
                        <div className="form-group">
                            <label className="form-label"><span className="required">*</span>State</label>
                            <div className="select-wrapper">
                                <select
                                    name="state"
                                    value={formData.state}
                                    onChange={handleInputChange}
                                    className={`form-input select-input ${!formData.state ? 'placeholder' : ''}`}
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
                            <label className="form-label"><span className="required">*</span>City</label>
                            <div className="select-wrapper">
                                <input
                                    type="text"
                                    name="city"
                                    value={formData.city}
                                    placeholder="Enter City"
                                    onChange={handleInputChange}
                                    className={`form-input select-input ${!formData.city ? 'placeholder' : ''}`}
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label"><span className="required">*</span>Experience</label>
                            <div className="select-wrapper">
                                <input
                                    type="text"
                                    name="experience"
                                    value={formData.experience}
                                    onChange={handleInputChange}
                                    placeholder="Enter Experience"
                                    className={`form-input select-input ${!formData.experience ? 'placeholder' : ''}`}
                                />
                            </div>
                        </div>

                        {/* Zip */}
                        <div className="form-group">
                            <label className="form-label"><span className="required">*</span>Zip</label>
                            <input
                                type="text"
                                name="zip"
                                placeholder="Enter Zip"
                                value={formData.zip}
                                onChange={handleInputChange}
                                className="form-input"
                            />
                        </div>

                        {/* Profile Picture Upload */}
                        <div className="form-group full-width">
                            <label className="upload-btn"><span className="required">*</span>
                                <Upload size={18} className="upload-icon-style" />
                                Upload Profile Picture
                                <input
                                    type="file"
                                    className="hidden-file-input"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                />
                            </label>
                            {formData.file && (
                                <div className="file-info">
                                    <CheckCircle2 size={16} className="success-icon" />
                                    <span className="file-name">{formData.file.name}</span>
                                </div>
                            )}
                        </div>
                    </form>

                    {/* Spacer for bottom layout */}
                    <div className="form-bottom-spacer"></div>
                </main>

            </div>
        </div>
        </>)
}

export default AddResearcher;