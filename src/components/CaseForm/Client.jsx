import "./CaseForm.css"
import {useForm} from "react-hook-form";
import {PracticeArea} from "../../utils/constants/Enums.js";
import {useEffect, useState} from "react";

const Client = ({ data ,handleClientSubmit, next}) => {

    const {
        register,
        handleSubmit,
        formState : {errors},
        setValue,
        watch,
        reset
    } = useForm();

    useEffect(() => {
        reset({
            clientName: data?.clientName,
            practiceArea: data?.practiceArea,
        })
    }, [data, reset]);

    const practiceAreaItems = Object.values(PracticeArea).map(p => ({
        key: p,
        label: p,
    }));
    const selectedPractice = watch("practiceArea");

    const [isOpen, setIsOpen] = useState(false);
    const [isPracticeArea, setIsPracticeArea] = useState(false);
    const selectedLabel =
        practiceAreaItems.find(p => p.key === selectedPractice)?.label ||
        "Select Practice Area";

    return <>
        <div style={{ maxWidth: '600px' }}>
            <div className="input-group">
                <label className="label-text">
                    <span className="required-star">*</span>Client Name:
                </label>
                <input
                    type="text"
                    {...register('clientName', {
                        required:"Client Name must be provided"
                    })}
                    className="form-input"
                    placeholder="Enter client name"
                />
                {errors.clientName && (
                    <p className="error-message">{errors.clientName.message}</p>
                )}
            </div>

            <div className="input-group" style={{ maxWidth: '400px' }}>
                <label className="label-text">
                    <span className="required-star">*</span>Practice :
                </label>
                <div className="custom-dropdown">
                    <button
                        type="button"
                        className="dropdown-trigger"
                        onClick={() => {
                                setIsOpen(o => !o)
                                setIsPracticeArea(false)
                            }
                        }
                    >
                        <span>{selectedLabel}</span>
                        <span className={`arrow ${isOpen ? "open" : ""}`} />
                    </button>

                    {isOpen && (
                        <div className="dropdown-menu scrollable">
                            {Object.values(practiceAreaItems).map(p => (
                                <div
                                    key={p.value}
                                    className={`dropdown-item ${
                                        selectedPractice === p.key ? "selected" : ""
                                    }`}
                                    onClick={() => {
                                        setValue("practiceArea", p.key, {
                                            shouldValidate: true
                                        });
                                        setIsOpen(false);
                                    }}
                                >
                                    {p.label}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                {isPracticeArea && (
                    <p className="error-message">{ " Practice area must be provided. " }</p>
                )}
            </div>

            <div style={{ marginTop: '48px', display: 'flex', justifyContent: 'center' }}>
                <button
                    onClick={handleSubmit((data) => {
                        if(selectedLabel === "Select Practice Area"){
                            setIsPracticeArea(true);
                            return;
                        }
                        handleClientSubmit(data);
                        next();
                    })}
                    className="btn-primary"
                >
                    Next
                </button>
            </div>
        </div>
    </>
}

export default Client;