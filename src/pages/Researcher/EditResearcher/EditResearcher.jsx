import "../../CaseManager/RegisterCaseManager.css"
import {ChevronDown, Save, XCircle} from "lucide-react";
import {useForm} from "react-hook-form";
import {useNavigate, useParams} from "react-router-dom";
import {useEffect, useState} from "react";
import {toast} from "react-toastify";
import useEditResearcher from "../../../hooks/Researcher/useEditResearcher.js";
import useGetResearcher from "../../../hooks/Researcher/useGetResearcher.js";
import InActiveUser from "../../../components/Popup box/InActiveUser.jsx";

const EditResearcher = () => {

    const {id} = useParams();
    console.log(id, "id inside Edit Researcher")
    const navigate = useNavigate();

    const [showPopup, setShowPopUp] = useState(false);

    const onSuccess = () =>{
        toast.success("Profile Editted. ")
        console.log(data);
        navigate(`/admin/rs/${id}`)
    }

    const onError = (error) => {
        toast.error("Some error has occured, ", error);
    }

    const {mutate} = useEditResearcher(id, onSuccess, onError)

    const {
        register,
        handleSubmit,
        reset,
        watch,
        setValue,
        formState: {errors}
    } = useForm();

    const statusWatch = watch("isActive");

    const {data, isLoading, isError, error} = useGetResearcher(id);
    useEffect(() => {
        if (data) {
            reset({
                name: data.name,
                email: data.email,
                address: data.address,
                state: data.state,
                city: data.city,
                zip: data.zip,
                isActive: data.isActive,
                experience: data.experience,
                assignCases: data.assignCases
            });
        }
    }, [data, reset]);

    useEffect(() => {
        if(statusWatch === 'false' && data.assignCases > 0 ){
            setValue("isActive", "true")
            setShowPopUp(true);
        }
    }, [statusWatch]);

    if(isLoading)return <h1> Loading.... </h1>
    if(isError) return <h1> {error.message} </h1>

    function onSubmit(data){
        event.preventDefault();

        const requestDto = {
            name: data.name,
            email: data.email,
            address: data.address,
            state: data.state,
            city: data.city,
            zip: data.zip,
            isActive: data.isActive,
            experience: data.experience,
            assignCases: data.assignCases
        }
        mutate(requestDto);
    }

    return (<>
444
        { showPopup && <InActiveUser handleAcknowledge={() => setShowPopUp(false)} /> }

        <div className="profile-app-root">
            <div className="container">
                {/* Top Header & Action Buttons */}
                {/* Top Header & Action Buttons */}
                <div className="header">
                    <h1 className="header-title">
                        Edit Researcher Details
                    </h1>
                    <div className="header-actions">
                        <button type="button" className="btn btn-outline" onClick={() => navigate(`/admin/rs/${id}`)}>
                            <XCircle size={18} />
                            Cancel
                        </button>
                        <button type="submit" onClick={handleSubmit(onSubmit)} className="btn btn-primary">
                            <Save size={18} />
                            Save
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
                                {...register("name", {
                                    required: "Name is required. ",
                                    minLength: {
                                        value: 3,
                                        message: "Name cant be less than 3 characters"
                                    }})}
                                className="form-input"
                            />
                            {errors.name && <p className="error-message">{errors.name.message}</p>}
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
                                {...register("email")}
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
                                {...register("address", {
                                    required: "Address is required. "
                                })}
                                className="form-input"
                            />
                            {errors.address && <p className="error-message">{errors.address.message}</p>}
                        </div>

                        {/* State - Dropdown */}
                        <div className="form-group">
                            <label className="form-label">State</label>
                            <div className="select-wrapper">
                                <select
                                    name="state"
                                    {...register("state", {
                                        required: "State is required. "
                                    })}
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
                                <input
                                    type="text"
                                    name="city"
                                    {...register("city", {
                                        required: "City is required. "
                                    })}
                                    className={`form-input select-input`}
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
                                {...register("zip", {
                                    required: "Zip is required. ",
                                    pattern:{
                                        value:/\d{5,10}/,
                                        message:"Zip code must be a valid 5-digit or 9-digit number"
                                    }
                                })}
                                className="form-input"
                            />
                            {errors.zip && <p className="error-message">{errors.zip.message}</p>}
                        </div>

                        <div className="form-group">
                            <label className="form-label">Experience</label>
                            <input
                                type="text"
                                name="experience"
                                placeholder="Enter experience"
                                {...register("experience", {
                                    required: "experience is required. "
                                })}
                                className="form-input"
                            />
                            {errors.experience && <p className="error-message">{errors.experience.message}</p>}
                        </div>

                        <div className="form-group">
                            <label className="form-label">Current Profile Status</label>
                            <select
                                name="isActive"
                                {...register("isActive", {
                                    required: "IsActive is required. "
                                })}
                                className={`form-input select-input`}
                            >
                                <option value="" disabled hidden>Select Status</option>
                                <option value="true">ACTIVE</option>
                                <option value="false">IN-ACTIVE</option>
                            </select>
                            <div className="select-icon">
                                <ChevronDown size={20} />
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Assigned Cases</label>
                            <input
                                style ={{color: "blue"} }
                                type="text"
                                readOnly={true}
                                {...register("assignCases")}
                                className="form-input"
                            />
                            {errors.assignCases && <p className="error-message">{errors.assignCases.message}</p>}
                        </div>

                        {/* Profile Picture Upload */}
                        <div className="form-group full-width">
                            <label className="form-label">Profile Picture</label>
                            <img src={`http://localhost:8080/uploads/${data.file}`}
                                 style={{width: "50px", height: "50px", borderRadius: "50%"}} alt="Profile Picture" />
                        </div>
                    </form>

                    {/* Spacer for bottom layout */}
                    <div className="form-bottom-spacer"></div>
                </main>

            </div>
        </div>

    </>)
}

export default EditResearcher;