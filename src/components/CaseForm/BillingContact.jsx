import "./CaseForm.css"
import {useForm} from "react-hook-form";
import {BillingMethod} from "../../utils/constants/Enums.js";
import {useEffect} from "react";

const BillingContact = ({data, handleBillingSubmit, back}) => {

    const billingMethods = Object.values(BillingMethod);

    const {
        register,
        handleSubmit,
        formState: {errors},
        reset,
    }= useForm();

    useEffect(() => {
        reset({
            billingContact: data?.billingContact,
            billingMethod: data?.billingMethod
        })
    }, [data, reset]);

    return <>
        <div className="step-content-wide">
            <div className="grid-2">
                <div className="input-group">
                    <label className="label-text">Billing Contact</label>
                    <input
                        type="text"
                        {...register("billingContact", {
                            required: "Billing Contact must be provided."
                        })}
                        className="form-input"
                        placeholder={"Billing Contact"}
                    />
                    {errors.billingContact && (
                        <p className="error-message">{errors.billingContact.message}</p>
                    )}
                </div>

                <div className="input-group">
                    <label className="label-text">
                        <span className="required-star">*</span>Billing Method
                    </label>
                    <select
                        {...register("billingMethod", {
                            required: "Billing Method must be provided."
                        })}
                        className="form-select"
                    >
                        <option value="">Select Billing Method</option>
                        {billingMethods.map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                    {errors.billingMethod && (
                        <p className="error-message">{errors.billingMethod.message}</p>
                    )}
                </div>
            </div>

            <div className="button-footer" style={{ marginTop: '80px' }}>
                <button type="button" onClick={back} className="btn-secondary">Back</button>
                <button
                    type="button"
                    onClick={handleSubmit(handleBillingSubmit)}
                    className="btn-primary"
                >
                    Create Case
                </button>
            </div>
        </div>
    </>
}

export default BillingContact;