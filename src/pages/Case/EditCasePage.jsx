import {Edit3Icon, Save, XCircle} from "lucide-react";
import {CaseStage, County, District, Pronounces} from "../../utils/constants/Enums.js";
 import "../../components/CaseForm/ViewCaseForm/ViewCaseForm.css"
import {useForm} from "react-hook-form";
import {useEffect} from "react";
import useGetCaseDetails from "../../hooks/Case/useGetCaseDetails.js";
import {useNavigate, useParams} from "react-router-dom";
import useUpdateCase from "../../hooks/Case/useUpdateCase.js";
import {toast} from "react-toastify";
import {cleanFormData} from "../../utils/CleanEmptyFields.js";
import {useQueryClient} from "@tanstack/react-query";

const EditCasePage = () => {

    const {id} = useParams();
    const navigate = useNavigate();

    const { data , isPending, isError, error} = useGetCaseDetails(id);
    const queryClient = useQueryClient();

     const {
         register,
         handleSubmit,
         formState: {errors},
         reset,
         setValue} = useForm();

    const onSuccess = () => {
        console.log("Case has been Edited");
        toast.success("Case has been edited with case id, ",id );
        queryClient.invalidateQueries({
            queryKey: ["case", id],
        });
    }
    const onError = (error) => {
        console.log("Cant edit case.")
        toast.error("Case cant be edited.", error.message);
    }

     const {mutate} = useUpdateCase(onSuccess, onError);

    useEffect(() => {
        if (data) {
            reset({
                practiceArea: data.practiceArea,
                caseName: data.caseName,
                caseId: data.caseId,
                currentStage: data.currentStage,
                plaintiffName: data?.plaintiffName,
                plaintiffPronounce: data?.plaintiffPronounce,
                work: data?.work,
                titleOfWork: data?.titleOfWork,
                descriptionOfWork: data?.descriptionOfWork,
                hasRegisteredDocument: Boolean(data.hasRegisteredDocument),
                CMIRemoved: Boolean(data.CMIRemoved),
                copyrightRegistration: data?.copyrightRegistration,
                dateOfFistPublish: data?.dateOfFistPublish,
                dateOfViolation: data?.dateOfViolation,
                infringementInformation: data?.infringementInformation,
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
                jurisdictionCounty: data?.litigationInformation?.jurisdictionCounty,
            });
        }
    }, [data, reset]);

    function handleEditCase(data){
        const defendantDetails = {
            name: data?.name,
            lastName: data?.lastName,
            pronounces: data?.pronounces,
            email: data?.email,
            contactNumber: data?.contactNumber,
            addressBox: data?.addressBox,
            businessIncorporateDate: data?.businessIncorporateDate,
            insuranceCarrier: data?.insuranceCarrier
        }
        const additionalCaseInformation = {
            counselName: data?.counselName,
            numberedDemandAmount: data?.numberedDemandAmount,
            numberedSettlementAmount: data?.numberedSettlementAmount,
            opposingCounselName: data?.opposingCounselName,
            opposingCounselEmail: data?.opposingCounselEmail,
            opposingPhoneNumber: data?.opposingPhoneNumber,
            wordedDemandAmount: data?.wordedDemandAmount,
            wordedSettlementAmount: data?.wordedSettlementAmount
        }
        const litigationInformation = {
            governingLaw: data?.governingLaw,
            jurisdictionDistrict: data?.jurisdictionDistrict,
            jurisdictionCounty: data?.jurisdictionCounty,
        }

        const formData = {
            practiceArea: data.practiceArea,
            caseName: data.caseName,
            caseId: data.caseId,
            currentStage: data.currentStage,
            plaintiffName: data?.plaintiffName,
            plaintiffPronounce: data?.plaintiffPronounce,
            work: data?.work,
            titleOfWork: data?.titleOfWork,
            descriptionOfWork: data?.descriptionOfWork,
            hasRegisteredDocument: Boolean(data.hasRegisteredDocument),
            CMIRemoved: Boolean(data.CMIRemoved),
            copyrightRegistration: data?.copyrightRegistration,
            dateOfFistPublish: data?.dateOfFistPublish,
            dateOfViolation: data?.dateOfViolation,
            linkToInfringement: data?.linkToInfringement,
            defendantDetails: defendantDetails,
            additionalCaseInformation: additionalCaseInformation,
            litigationInformation: litigationInformation
        }
        const cleanedData = cleanFormData(formData, true);
        if (!cleanedData.caseId) {
            toast.error("Case ID is missing! Cannot update case.");
            return;
        }
        mutate(cleanedData);
        if(data?.caseId)
            navigate(`/cm/case/${data.caseId}`)
        else
            navigate("/cm/home")
    }

    if(isPending)return <p> Loading ...... </p>;
    if(isError)return <p> {error} </p>

    return <>
        <div className="layout">
            <main className="main-content">
                {/* SECTION 1: CASE INFORMATION HEADER SUMMARY */}
                <section className="case-summary">
                    <div>
                        <h2 className="case-title">{data.caseName}</h2>
                    </div>
                    <div className="summary-fields">
                        <div className="summary-group">
                            <span className="summary-label">Client:</span>
                            <span className="summary-value">{data.clientName}</span>
                        </div>
                        <div className="summary-group">
                            <span className="summary-label">Practice Area:</span>
                            <span className="summary-value">{data.practiceArea}</span>
                        </div>
                    </div>
                </section>

                <div className="container">

                    {/* SECTION 1: VIEW CASE INFO CARD */}
                    <div className="card">
                        <div className="card-header">
                            <h3 className="section-title"> Edit Case Info</h3>
                            <div className="header-actions">
                                <button type="submit"
                                        onClick={() => navigate(`/cm/case/${id}`)}
                                        className="btn btn-primary">
                                    <XCircle size={18} />
                                    Cancel
                                </button>
                                <button type="submit" onClick={handleSubmit(handleEditCase)} className="btn btn-primary">
                                    <Save size={18} />
                                    Save
                                </button>
                            </div>
                        </div>

                        <div className="grid-2">
                            <div className="input-group">
                                <label className="label-text">Case ID</label>
                                <input type="text" value={data.caseId} readOnly className="form-input" />
                            </div>
                            <div className="input-group">
                                <label className="label-text">Practice Area</label>
                                <input type="text"
                                       {...register("practiceArea")}
                                       readOnly className="form-input" />
                            </div>

                            <div className="input-group">
                                <label className="label-text"><span className="required-star">*</span>Case Name</label>
                                <input type="text" name="caseName"
                                       { ...register("caseName",{
                                           required: "Case Name must be provided"
                                       }) }
                                       className="form-input" placeholder="Case Name" />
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
                            </div>

                            <div className="input-group">
                                <label className="label-text">Plaintiff's Pronouns</label>
                                <select name="plaintiffPronounce"
                                        {...register("plaintiffPronounce")}
                                        className="form-select">
                                    <option value="">Select Plaintiff's Pronouns</option>
                                    {Object.values(Pronounces).map(p => <option key={p} value={p}>{p}</option>)}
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
                                          placeholder="Enter number of Work(s)" className="form-textarea" rows={2} />
                            </div>
                            <div className="input-group">
                                <label className="label-text">Title of Work(s)</label>
                                <textarea name="titleOfWork"
                                          {...register("titleOfWork")}
                                          placeholder="Title of Work(s)" className="form-textarea" rows={2} />
                            </div>

                            <div className="input-group full-width">
                                <label className="label-text"><span className="required-star">*</span>Description of Work(s)</label>
                                <textarea name="descriptionOfWork"
                                          {...register("descriptionOfWork", {
                                              required: "Description of work must be provided."
                                          })}
                                          className="form-textarea" placeholder="Description of Work(s)" rows={2} />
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
                                <input type="text" name="copyrightRegistrationNumber"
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
                            </div>
                            <div className="input-group">
                                <label className="label-text">Date of Violation(s)</label>
                                <input name="dateOfViolation" type="date"
                                       {...register("dateOfViolation")}
                                       className="form-input" />
                            </div>

                            <div className="input-group full-width">
                                <label className="label-text"><span className="required-star">*</span>Infringement Information</label>
                                <textarea name="infringementInformation"
                                          {...register("infringementInformation", {
                                              required: "Infringement Information must be provided."
                                          })}
                                          placeholder="Infringement Information" className="form-textarea" rows={2} />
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
                    </div>

                    {/* SECTION 2: DEFENDANT INFORMATION */}
                    <div className="card">
                        <h3 className="section-title">Defendant Information</h3>
                        <div className="grid-2">
                            <div className="input-group">
                                <label className="label-text">Defendant's Name</label>
                                <input name="defendantName" {...register("name")} className="form-input" placeholder="Enter Defendant Name" />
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
                    </div>

                    {/* SECTION 3: ADDITIONAL CASE DETAILS */}
                    <div className="card">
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
                                    <span className="input-prefix">+1</span>
                                    <input name="opposingCounselPhone"
                                           {...register("opposingPhoneNumber")}
                                           className="form-input" placeholder="Enter Opposing Counsel Phone Number" />
                                </div>
                            </div>

                            <div className="input-group">
                                <label className="label-text">Worded Demand Amount (USD)</label>
                                <div className="input-with-prefix">
                                    <span className="input-prefix">USD ($)</span>
                                    <input name="wordedDemandAmount"
                                           {...register("wordedDemandAmount")}
                                           className="form-input" placeholder="Enter Worded Demand Amount" />
                                </div>
                            </div>
                            <div className="input-group">
                                <label className="label-text">Worded Settlement Amount (USD)</label>
                                <div className="input-with-prefix">
                                    <span className="input-prefix">USD ($)</span>
                                    <input name="wordedSettlementAmount"
                                           {...register("wordedSettlementAmount")}
                                           className="form-input" placeholder="Enter Worded Settlement Amount" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* SECTION 4: LITIGATION INFORMATION */}
                    <div className="card">
                        <h3 className="section-title">Litigation Information</h3>
                        <div className="input-group full-width">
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
                                    {Object.values(District).map(p => <option key={p} value={p}>{p}</option>)}
                                </select>
                            </div>
                            <div className="input-group">
                                <label className="label-text">Jurisdiction County</label>
                                <select name="jurisdictionCounty"
                                        {...register("jurisdictionCounty")}
                                        className="form-select">
                                    <option value="">Select Jurisdiction County</option>
                                    {Object.values(County).map(p => <option key={p} value={p}>{p}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    </>
}

export default EditCasePage;