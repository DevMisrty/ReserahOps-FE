import { XCircle, Save, Upload, ChevronDown,CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import "./AddCaseManager.css"
import {toast, ToastContainer} from "react-toastify";
import useCreateCaseManager from "../../hooks/useCreateCaseManager.js";

export default function AddCaseManager(){

    const {mutate, isPending} = useCreateCaseManager(onSuccess, onError);

    const [formData, setFormData] = useState({
        name : "",
        email : "",
        address : "",
        state : "",
        city : "",
        zip : "",
        file: null
    })

    function onSuccess(){
        console.log("onSuccess called"); // Check if this logs
        try {
            toast.success("Case Manager profile has been created successfully.");
            console.log("toast.success called"); // Check if this logs
        } catch (error) {
            console.error("Error showing toast:", error);
        }
        setFormData({
            name : "",
            email : "",
            address : "",
            state : "",
            city : "",
            zip : "",
            file: null
        })
    }

    function onError(error){
        console.log("Message:", error.response?.data?.data?.message);
        toast.error(error.response?.data?.data?.message);

    }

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

    function handleSubmit(event){
        event.preventDefault()
        const data = new FormData();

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

        // Create the requestDto object
        const requestDto = {
            name: formData.name,
            email: formData.email,
            address: formData.address,
            state: formData.state,
            city: formData.city,
            zip: formData.zip
        };

        // Append the requestDto as a JSON string
        data.append('requestDto',
            new Blob([JSON.stringify(requestDto)], { type: 'application/json' })
        );
        data.append('file',formData.file);

        // Send the form data
        mutate(data);
    }

    if (isPending)return <div>Loading...</div>

    return (
        <>
            <div className="profile-app-root">
                <div className="container">

                    {/* Top Header & Action Buttons */}
                    <div className="header">
                        <h1 className="header-title">
                            Create New CaseManager Profile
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
                                <label className="form-label">Address</label>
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
                                <label className="form-label">State</label>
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
                                <label className="form-label">City</label>
                                <div className="select-wrapper">
                                    <input
                                        type="text"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleInputChange}
                                        className={`form-input select-input ${!formData.city ? 'placeholder' : ''}`}
                                    />
                                </div>
                            </div>

                            {/* Zip */}
                            <div className="form-group">
                                <label className="form-label">Zip</label>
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
                                <label className="upload-btn">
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
        </>
    )
}