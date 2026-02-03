import "./CaseForm.css"
import {useForm} from "react-hook-form";
import {CaseStage, County, District, PracticeArea, Pronounces} from "../../utils/constants/Enums.js";
import {useEffect} from "react";

const CaseDetails = ({ data, handleCaseDetails, next, back}) => {

    const {
        register,
        handleSubmit,
        formState: {errors},
        reset,
        setValue,
        watch
    } = useForm();

    useEffect(()=> {
        reset({
            caseId:data?.caseId,
            clientName : data?.clientName,
            practiceArea : data?.practiceArea,
            caseName: data?.caseName,
            currentStage: data?.currentStage,
            plaintiffName : data?.plaintiffName,
            plaintiffPronounce: data?.plaintiffPronounce,
            work : data?.work,
            titleOfWork : data?.titleOfWork,
            descriptionOfWork: data?.descriptionOfWork,
            copyrightRegistrationNumber: data?.copyrightRegistrationNumber,
            copyrightRegistration: data?.copyrightRegistration,
            dateOfFistPublish: data?.dateOfFistPublish,
            dateOfViolation: data?.dateOfViolation,
            infringementInformation:data?.infringementInformation,
            linkToInfringement: data?.linkToInfringement,

            name: data?.defendantDetails?.name,
            lastName: data?.defendantDetails?.lastName,
            pronounces: data?.defendantDetails?.pronounces,
            email: data?.defendantDetails?.email,
            contactNumber: data?.defendantDetails?.contactNumber,
            addressBox: data?.defendantDetails?.addressBox,
            businessIncorporateDate: data?.defendantDetails?.businessIncorporateDate,
            insuranceCarrier: data?.defendantDetails?.insuranceCarrier,

            counselName: data?.additionalCaseInformation?.counselName,
            numberedDemandAmount: data?.additionalCaseInformation?.numberedDemandAmount,
            numberedSettlementAmount: data?.additionalCaseInformation?.numberedSettlementAmount,
            opposingCounselName: data?.additionalCaseInformation?.opposingCounselName,
            opposingCounselEmail: data?.additionalCaseInformation?.opposingCounselEmail,
            opposingPhoneNumber: data?.additionalCaseInformation?.opposingPhoneNumber,
            wordedDemandAmount: data?.additionalCaseInformation?.wordedDemandAmount,
            wordedSettlementAmount: data?.additionalCaseInformation?.wordedSettlementAmount,

            governingLaw: data?.litigationInformation?.governingLaw,
            jurisdictionDistrict: data?.litigationInformation?.jurisdictionDistrict,
            jurisdictionCounty: data?.litigationInformation?.jurisdictionCounty
        });
        setValue("hasRegisteredDocument", data?.hasRegisteredDocument);
        setValue("CMIRemoved", data?.CMIRemoved);
    }, [data, reset, setValue])

    const hasDocument = watch("hasRegisteredDocument");

    return <>
        <div className="case-details-form">
            {/* SECTION 1: CASE INFORMATION */}
            <h3 className="section-title">Case Information</h3>
            <div className="grid-2">
                <div className="input-group">
                    <label className="label-text">Case ID</label>
                    <input type="text" {...register("caseId")} readOnly className="form-input" />
                </div>
                <div className="input-group">
                    <label className="label-text">Practice Area</label>
                    <input type="text" {...register("practiceArea")} readOnly className="form-input" />
                </div>

                <div className="input-group">
                    <label className="label-text"><span className="required-star">*</span>Case Name</label>
                    <input type={"text"}
                        name="caseName"
                           { ...register("caseName",{
                               required: "Case Name must be provided"
                           }) }
                           className="form-input" placeholder="Case Name" />
                    {errors.caseName && (
                        <p className="error-message">{errors.caseName.message}</p>
                    )}
                </div>

                <div className="input-group">
                    <label className="label-text"><span className="required-star">*</span>Current Stage</label>
                    <select name="currentStage"
                            {...register("currentStage", {
                                required:"Current stage must be provided."
                            })}
                            className="form-select">
                        <option value="">Select Case Stage</option>
                        {Object.values(CaseStage).map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                    {errors.currentStage && (
                        <p className="error-message">{errors.currentStage.message}</p>
                    )}
                </div>

                <div className="input-group">
                    <label className="label-text">Plaintiff's Pronouns</label>
                    <select name="plaintiffPronounce"
                            {...register("plaintiffPronounce")}
                            className="form-select">
                        <option value="">Select Plaintiff's Pronouns</option>
                        {Object.values(Pronounces).map(p => <option key={p} value={p}>{p}</option> )}
                    </select>
                </div>
                <div className="input-group">
                    <label className="label-text">Plaintiff Name</label>
                    <input name="plaintiffName"
                           {...register("plaintiffName")}
                           className="form-input" placeholder="Enter Plaintiff Name" />
                </div>

                <div className="input-group">
                    <label className="label-text">Number of Work(s)</label>
                    <textarea name="numberOfWorks"
                              {...register("work")}
                                placeholder={"Enter number of Work(s)"}
                              className="form-textarea" rows={2} />
                </div>
                <div className="input-group">
                    <label className="label-text">Title of Work(s)</label>
                    <textarea name="titleOfWork"
                              {...register("titleOfWork")}
                                placeholder={"Title of Work(s)"}
                              className="form-textarea" rows={2} />
                </div>

                <div className="input-group">
                    <label className="label-text"><span className="required-star">*</span>Description of Work(s)</label>
                    <textarea name="descriptionOfWork"
                              {...register("descriptionOfWork", {
                                  required: "Description of work must be provided."
                              })}
                              className="form-textarea" placeholder="Description of Work(s)" rows={2} />
                    {errors.descriptionOfWork && (
                        <p className="error-message">{errors.descriptionOfWork.message}</p>
                    )}
                </div>
                <div className="input-group">
                    <label className="label-text">Do we possess proper registration document?</label>
                    <div className="radio-group">
                        <label className="radio-option">
                            <input type="radio" {...register("hasRegisteredDocument", {
                                setValueAs: v => v === "false"
                            })} /> No
                        </label>
                        <label className="radio-option">
                            <input type="radio" {...register("hasRegisteredDocument", {
                                setValueAs: v => v === "true"
                            })} /> Yes
                        </label>
                    </div>
                </div>

                <div className="input-group">
                    <label className="label-text">Copyright Registration Number</label>
                    <input type={"text"}
                        name="copyrightRegistrationNumber"
                           {...register("copyrightRegistrationNumber")}
                           className="form-input" placeholder="ABC12548X" />
                </div>
                <div className="input-group">
                    <label className="label-text">Date of Copyright Registration(s)</label>
                    <input name="copyrightRegistrationDate" type="date"
                           {...register("copyrightRegistration") }
                           className="form-input" />
                </div>

                <div className="input-group">
                    <label className="label-text"><span className="required-star">*</span>Date of First Publication(s)</label>
                    <input name="dateOfFirstPublication" type="date"
                           {...register("dateOfFistPublish", {
                               required: "Date of First Publish must be provided."
                           })}
                            className="form-input" />
                    {errors.dateOfFistPublish && (
                        <p className="error-message">{errors.dateOfFistPublish.message}</p>
                    )}
                </div>
                <div className="input-group">
                    <label className="label-text">Date of Violation(s)</label>
                    <input name="dateOfViolation" type="date"
                           {...register("dateOfViolation")}
                            className="form-input" />
                </div>

                <div className="input-group">
                    <label className="label-text"><span className="required-star">*</span>Infringement Information</label>
                    <textarea name="infringementInformation"
                              {...register("infringementInformation", {
                                  required: "Infringement Information must be provided."
                              })}
                               className="form-textarea" rows={2} />
                    {errors.infringementInformation && (
                        <p className="error-message">{errors.infringementInformation.message}</p>
                    )}
                </div>

                <div className="input-group">
                    <label className="label-text">Link to Infringement(s)</label>
                    <textarea name="linkToInfringement"
                              {...register("linkToInfringement")}
                              className="form-textarea" placeholder="Autosize height based on content lines" rows={2} />
                </div>
                <div className="input-group">
                    <label className="label-text">Is CMI Removed (always yes for Image Professionals)?</label>
                    <div className="radio-group">
                        <label className="radio-option">
                            <input type="radio" {...register("CMIRemoved", {
                                setValueAs: v => v === "false"
                            })} /> No
                        </label>
                        <label className="radio-option">
                            <input type="radio" {...register("CMIRemoved", {
                                setValueAs: v => v === "true"
                            })} /> Yes
                        </label>
                    </div>
                </div>
            </div>

            {/* SECTION 2: DEFENDANT INFORMATION */}
            <h3 className="section-title">Defendant Information</h3>
            <div className="grid-2">
                <div className="input-group">
                    <label className="label-text">Defendant's Name</label>
                    <input name="defendantName"
                           {...register("name")}
                           className="form-input" placeholder="Enter Defendant Name" />
                </div>
                <div className="input-group">
                    <label className="label-text">Correspondence Addressee Last Name</label>
                    <input name="addresseeLastName"
                           {...register("lastName")}
                           className="form-input" placeholder="Enter Correspondence Addressee Last Name" />
                </div>

                <div className="input-group">
                    <label className="label-text">Addressee's Pronouns</label>
                    <select name="addresseePronouns"
                            {...register("pronounces")}
                            className="form-select">
                        <option value="">Select Addressee's Pronouns</option>
                        {Object.values(Pronounces).map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                </div>
                <div className="input-group">
                    <label className="label-text">Defendant's Email</label>
                    <input name="defendantEmail" type="email"
                           {...register("email")}
                           className="form-input" placeholder="Enter Email" />
                </div>

                <div className="input-group">
                    <label className="label-text">Defendant's Contact Number</label>
                    <div className="input-with-prefix">
                        <input name="defendantContactNumber"
                               type={"number"}
                               {...register("contactNumber")}
                               className="form-input" placeholder="Enter Contact Number" />
                    </div>
                </div>
                <div className="input-group">
                    <label className="label-text">Defendant's Address Box for Demands</label>
                    <textarea name="defendantAddressBox"
                              {...register("addressBox")}
                               className="form-textarea" placeholder="Autosize height based on content lines" rows={2} />
                </div>
                <div className="input-group">
                    <label className="label-text">Defendant's Business Incorporated Date</label>
                    <input name="businessIncorporateDate" type="date"
                           {...register("businessIncorporateDate")}
                           className="form-input" />
                </div>

                <div className="input-group">
                    <label className="label-text">Defendants Insurance Carrier</label>
                    <input name="insuranceCarrier"
                            {...register("insuranceCarrier")}
                           className="form-input" placeholder="Enter Defendants Insurance Carrier" />
                </div>
            </div>

            {/* SECTION 3: ADDITIONAL CASE DETAILS */}
            <h3 className="section-title">Additional Case Details</h3>
            <div className="grid-2">

                <div className="input-group">
                    <label className="label-text">Local Counsel</label>
                    <input name="localCounsel"
                           {...register("counselName")}
                           className="form-input" placeholder="Enter Local Counsel" />
                </div>

                <div className="input-group">
                    <label className="label-text">Numbered Demand Amount (USD)</label>
                    <div className="input-with-prefix">
                        <span className="input-prefix">USD ($)</span>
                        <input name="numberedDemandAmount" type="number"
                               {...register("numberedDemandAmount")}
                               className="form-input" placeholder="Enter Numbered Demand Amount" />
                    </div>
                </div>
                <div className="input-group">
                    <label className="label-text">Numbered Settlement Amount (USD)</label>
                    <div className="input-with-prefix">
                        <span className="input-prefix">USD ($)</span>
                        <input name="numberedSettlementAmount" type="number"
                               {...register("numberedSettlementAmount")}
                               className="form-input" placeholder="Enter Numbered Settlement Amount" />
                    </div>
                </div>

                <div className="input-group">
                    <label className="label-text">Opposing Counsel</label>
                    <input name="opposingCounsel"
                           {...register("opposingCounselName")}
                           className="form-input" placeholder="Enter Opposing Counsel Name" />
                </div>

                <div className="input-group">
                    <label className="label-text">Opposing Counsel Email</label>
                    <input name="opposingCounselEmail" type="email"
                           {...register("opposingCounselEmail")}
                           className="form-input" placeholder="Enter Opposing Counsel Email" />
                </div>
                <div className="input-group">
                    <label className="label-text">Opposing Counsel Phone Number</label>
                    <div className="input-with-prefix">
                        <span className="input-prefix">+1 <svg style={{marginLeft:'4px'}} width="10" height="6" viewBox="0 0 10 6" fill="none"><path d="M1 1L5 5L9 1" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
                        <input name="opposingCounselPhone"
                               type={"number"}
                               {...register("opposingPhoneNumber")}
                               className="form-input" placeholder="Enter Opposing Counsel Phone Number" />
                    </div>
                </div>

                <div className="input-group">
                    <label className="label-text">Worded Demand Amount (USD)</label>
                    <div className="input-with-prefix">
                        <span className="input-prefix">USD ($)</span>
                        <input name="wordedDemandAmount"
                               type={"number"}
                               {...register("wordedDemandAmount")}
                               className="form-input" placeholder="Enter Worded Demand Amount" />
                    </div>
                </div>
                <div className="input-group">
                    <label className="label-text">Worded Settlement Amount (USD)</label>
                    <div className="input-with-prefix">
                        <span className="input-prefix">USD ($)</span>
                        <input name="wordedSettlementAmount"
                               type={"number"}
                            {...register("wordedSettlementAmount")}
                               className="form-input" placeholder="Enter Worded Settlement Amount" />
                    </div>
                </div>
            </div>

            {/* SECTION 4: LITIGATION INFORMATION */}
            <h3 className="section-title">Litigation Information</h3>

            <div className="input-group">
                <label className="label-text">Governing Law</label>
                <input name="governingLaw"
                       {...register("governingLaw")}
                       className="form-input" placeholder="Enter Governing Law (State name only: e.g. 'Florida')" />
            </div>
            <div className="grid-2">
                <div className="input-group">
                    <label className="label-text">Jurisdiction District</label>
                    <select name="jurisdictionDistrict"
                            {...register("jurisdictionDistrict")}
                            className="form-select">
                        <option value="">Select Jurisdiction District</option>
                        {Object.values(District).map( p => <option key={p} value={p}> {p} </option> )}
                    </select>
                </div>
                <div className="input-group">
                    <label className="label-text">Jurisdiction County</label>
                    <select name="jurisdictionCounty"
                            {...register("jurisdictionCounty")} className="form-select">
                        <option value="">Select Jurisdiction County</option>
                        {Object.values(County).map(p => <option key={p} value={p}> {p} </option>)}
                    </select>
                </div>
            </div>

            <div className="button-footer" style={{ borderTop: '1px solid #f1f5f9', paddingTop: '32px', marginTop: '48px' }}>
                <button type="button" onClick={()=> {
                    reset()
                    back()
                }} className="btn-secondary">Back</button>
                <button
                    type="button"
                    onClick={handleSubmit((data) => {
                        if(!hasDocument){
                            setValue("hasRegisteredDocument", false);
                        }
                        handleCaseDetails(data);
                        console.log("Team Component called");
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

export default CaseDetails;