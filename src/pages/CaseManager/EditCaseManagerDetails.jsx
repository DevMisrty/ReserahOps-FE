import {CheckCircle2, ChevronDown, Save, Upload, XCircle} from "lucide-react";
import {useNavigate, useParams} from "react-router-dom";
import "./RegisterCaseManager.css"
import {useForm} from "react-hook-form";
import useViewCaseManager from "../../hooks/useViewCaseManager.js";
import {useEffect} from "react";
import useEditCaseManager from "../../api/useEditCaseManager.js";
import {toast} from "react-toastify";

const EditCaseManagerDetails = () => {

    const {id} = useParams();
    const navigate = useNavigate();

    const  onSuccess = () => {
        toast.success("Profile updated successfully. ");
        console.log(data);
    }

    const onError = () => {
        toast.error("Some error has occured, ", error);
    }

    const {data, isPending, isError, error } = useViewCaseManager(id);
    const {mutate} = useEditCaseManager(id, onSuccess, onError);

    const {
        register,
        handleSubmit,
        reset,
        formState: {errors}
    } = useForm();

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
                assignCases: data.assignCases
            });
        }
    }, [data, reset]);

    if(isPending) return <p>Loading...</p>;
    if(isError) return <p>{error.message}</p>;

    function onSubmit(data) {
        event.preventDefault()

        console.log("Put request for CaseManager has Started.")

        // Create the requestDto object
        const requestDto = {
            name: data.name,
            email: data.email,
            address: data.address,
            state: data.state,
            city: data.city,
            zip: data.zip,
            isActive: data.isActive === "true"
        };

        // Send the form data
        mutate(requestDto);
    }

    return (
        <>
            <div className="profile-app-root">
                <div className="container">

                    {/* Top Header & Action Buttons */}
                    {/* Top Header & Action Buttons */}
                    <div className="header">
                        <h1 className="header-title">
                            Edit CaseManager Details
                        </h1>
                        <div className="header-actions">
                            <button type="button" className="btn btn-outline" onClick={() => navigate(-1)}>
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
                                {errors.state && (
                                    <p className="error-message">{errors.state.message}</p>
                                )}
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
                                {errors.city && (
                                    <p className="error-message">{errors.city.message}</p>
                                )}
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
                                <label className="form-label">Assigned Cases / Created Cases</label>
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
        </>
    )
}

export default EditCaseManagerDetails;