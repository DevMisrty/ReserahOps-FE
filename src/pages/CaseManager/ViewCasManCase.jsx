import useGetCaseDetails from "../../hooks/Case/useGetCaseDetails.js";
import "../Admin/AddCaseManager.css";
import {useNavigate, useParams} from "react-router-dom";
import {CaseStage, County, District, Pronounces} from "../../utils/constants/Enums.js";
import {
    ChevronRight,
    Edit3Icon
} from 'lucide-react';

const ViewCasManCase = () => {

    const { id} = useParams();

    const navigate = useNavigate();

    const { data , isPending, isError, error} = useGetCaseDetails(id);

    if(isPending)return <p> Loading....</p>
    if(isError) return <p> {error}</p>

    console.log(data);

    return (
        <>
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
                                <h3 className="section-title"> View Case Info</h3>
                                <div className="header-actions">
                                    <button type="submit"
                                            onClick={() => navigate(`/cm/case/edit/${id}`)}
                                            className="btn btn-primary">
                                        <Edit3Icon size={18} style={{ marginRight: '8px' }} />
                                        Edit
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
                                    <input type="text" value={data.practiceArea} readOnly className="form-input" />
                                </div>

                                <div className="input-group">
                                    <label className="label-text"><span className="required-star">*</span>Case Name</label>
                                    <input type="text" name="caseName" value={data.caseName || ""} readOnly className="form-input" placeholder="Case Name" />
                                </div>

                                <div className="input-group">
                                    <label className="label-text"><span className="required-star">*</span>Current Stage</label>
                                    <select name="currentStage" value={data.currentStage} disabled className="form-select">
                                        <option value="">Select Case Stage</option>
                                        {Object.values(CaseStage).map(p => <option key={p} value={p}>{p}</option>)}
                                    </select>
                                </div>

                                <div className="input-group">
                                    <label className="label-text">Plaintiff's Pronouns</label>
                                    <select name="plaintiffPronounce" value={data.plaintiffPronounce || ""} disabled className="form-select">
                                        <option value="">Select Plaintiff's Pronouns</option>
                                        {Object.values(Pronounces).map(p => <option key={p} value={p}>{p}</option>)}
                                    </select>
                                </div>
                                <div className="input-group">
                                    <label className="label-text">Plaintiff Name</label>
                                    <input name="plaintiffName" value={data.plaintiffName || ""} readOnly className="form-input" placeholder="Enter Plaintiff Name" />
                                </div>

                                <div className="input-group">
                                    <label className="label-text">Number of Work(s)</label>
                                    <textarea name="numberOfWorks" value={data.work || ""} readOnly placeholder="Enter number of Work(s)" className="form-textarea" rows={2} />
                                </div>
                                <div className="input-group">
                                    <label className="label-text">Title of Work(s)</label>
                                    <textarea name="titleOfWork" value={data.titleOfWork || ""} readOnly placeholder="Title of Work(s)" className="form-textarea" rows={2} />
                                </div>

                                <div className="input-group full-width">
                                    <label className="label-text"><span className="required-star">*</span>Description of Work(s)</label>
                                    <textarea name="descriptionOfWork" value={data.descriptionOfWork} readOnly className="form-textarea" placeholder="Description of Work(s)" rows={2} />
                                </div>

                                <div className="input-group">
                                    <label className="label-text">Do we possess proper registration document?</label>
                                    <div className="radio-group">
                                        <label className="radio-option">
                                            <input type="radio" checked={data.hasRegisteredDocument === false} readOnly /> No
                                        </label>
                                        <label className="radio-option">
                                            <input type="radio" checked={data.hasRegisteredDocument === true} readOnly /> Yes
                                        </label>
                                    </div>
                                </div>

                                <div className="input-group">
                                    <label className="label-text">Copyright Registration Number</label>
                                    <input type="text" name="copyrightRegistrationNumber" value={data?.copyrightRegistrationNumber} readOnly className="form-input" placeholder="ABC12548X" />
                                </div>
                                <div className="input-group">
                                    <label className="label-text">Date of Copyright Registration(s)</label>
                                    <input name="copyrightRegistrationDate" type="date" value={data?.copyrightRegistration} readOnly className="form-input" />
                                </div>

                                <div className="input-group">
                                    <label className="label-text"><span className="required-star">*</span>Date of First Publication(s)</label>
                                    <input name="dateOfFirstPublication" type="date" value={data?.dateOfFistPublish} readOnly className="form-input" />
                                </div>
                                <div className="input-group">
                                    <label className="label-text">Date of Violation(s)</label>
                                    <input name="dateOfViolation" type="date" value={data?.dateOfViolation} readOnly className="form-input" />
                                </div>

                                <div className="input-group full-width">
                                    <label className="label-text"><span className="required-star">*</span>Infringement Information</label>
                                    <textarea name="infringementInformation" value={data?.infringementInformation} readOnly placeholder="Infringement Information" className="form-textarea" rows={2} />
                                </div>

                                <div className="input-group">
                                    <label className="label-text">Link to Infringement(s)</label>
                                    <textarea name="linkToInfringement" value={data?.linkToInfringement} readOnly className="form-textarea" placeholder="Autosize height based on content lines" rows={2} />
                                </div>
                                <div className="input-group">
                                    <label className="label-text">Is CMI Removed (always yes for Image Professionals)?</label>
                                    <div className="radio-group">
                                        <label className="radio-option">
                                            <input type="radio" checked={data?.CMIRemoved === false} readOnly /> No
                                        </label>
                                        <label className="radio-option">
                                            <input type="radio" checked={data?.CMIRemoved === true} readOnly /> Yes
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
                                    <input name="defendantName" value={data?.defendantDetails?.name} readOnly className="form-input" placeholder="Enter Defendant Name" />
                                </div>
                                <div className="input-group">
                                    <label className="label-text">Correspondence Addressee Last Name</label>
                                    <input name="addresseeLastName" value={data?.defendantDetails?.lastName} readOnly className="form-input" placeholder="Enter Correspondence Addressee Last Name" />
                                </div>

                                <div className="input-group">
                                    <label className="label-text">Addressee's Pronouns</label>
                                    <select name="addresseePronouns" value={data?.defendantDetails?.pronounces} disabled className="form-select">
                                        <option value="">Select Addressee's Pronouns</option>
                                        {Object.values(Pronounces).map(p => <option key={p} value={p}>{p}</option>)}
                                    </select>
                                </div>
                                <div className="input-group">
                                    <label className="label-text">Defendant's Email</label>
                                    <input name="defendantEmail" type="email" value={data?.defendantDetails?.email} readOnly className="form-input" placeholder="Enter Email" />
                                </div>

                                <div className="input-group">
                                    <label className="label-text">Defendant's Contact Number</label>
                                    <div className="input-with-prefix">
                                        <input name="defendantContactNumber" value={data?.defendantDetails?.contactNumber} readOnly className="form-input" placeholder="Enter Contact Number" />
                                    </div>
                                </div>
                                <div className="input-group">
                                    <label className="label-text">Defendant's Address Box for Demands</label>
                                    <textarea name="defendantAddressBox" value={data?.defendantDetails?.addressBox} readOnly className="form-textarea" placeholder="Autosize height based on content lines" rows={2} />
                                </div>
                                <div className="input-group">
                                    <label className="label-text">Defendant's Business Incorporated Date</label>
                                    <input name="businessIncorporateDate" type="date" value={data?.defendantDetails?.businessIncorporateDate} readOnly className="form-input" />
                                </div>

                                <div className="input-group">
                                    <label className="label-text">Defendants Insurance Carrier</label>
                                    <input name="insuranceCarrier" value={data?.defendantDetails?.insuranceCarrier} readOnly className="form-input" placeholder="Enter Defendants Insurance Carrier" />
                                </div>
                            </div>
                        </div>

                        {/* SECTION 3: ADDITIONAL CASE DETAILS */}
                        <div className="card">
                            <h3 className="section-title">Additional Case Details</h3>
                            <div className="grid-2">
                                <div className="input-group">
                                    <label className="label-text">Local Counsel</label>
                                    <input name="localCounsel" value={data?.additionalCaseInformation?.counselName} readOnly className="form-input" placeholder="Enter Local Counsel" />
                                </div>

                                <div className="input-group">
                                    <label className="label-text">Numbered Demand Amount (USD)</label>
                                    <div className="input-with-prefix">
                                        <span className="input-prefix">USD ($)</span>
                                        <input name="numberedDemandAmount" type="number" value={data?.additionalCaseInformation?.numberedDemandAmount} readOnly className="form-input" placeholder="Enter Numbered Demand Amount" />
                                    </div>
                                </div>
                                <div className="input-group">
                                    <label className="label-text">Numbered Settlement Amount (USD)</label>
                                    <div className="input-with-prefix">
                                        <span className="input-prefix">USD ($)</span>
                                        <input name="numberedSettlementAmount" type="number" value={data?.additionalCaseInformation?.numberedSettlementAmount} readOnly className="form-input" placeholder="Enter Numbered Settlement Amount" />
                                    </div>
                                </div>

                                <div className="input-group">
                                    <label className="label-text">Opposing Counsel</label>
                                    <input name="opposingCounsel" value={data?.additionalCaseInformation?.opposingCounselName} readOnly className="form-input" placeholder="Enter Opposing Counsel Name" />
                                </div>

                                <div className="input-group">
                                    <label className="label-text">Opposing Counsel Email</label>
                                    <input name="opposingCounselEmail" type="email" value={data?.additionalCaseInformation?.opposingCounselEmail} readOnly className="form-input" placeholder="Enter Opposing Counsel Email" />
                                </div>
                                <div className="input-group">
                                    <label className="label-text">Opposing Counsel Phone Number</label>
                                    <div className="input-with-prefix">
                                        <span className="input-prefix">+1</span>
                                        <input name="opposingCounselPhone" value={data?.additionalCaseInformation?.opposingPhoneNumber} readOnly className="form-input" placeholder="Enter Opposing Counsel Phone Number" />
                                    </div>
                                </div>

                                <div className="input-group">
                                    <label className="label-text">Worded Demand Amount (USD)</label>
                                    <div className="input-with-prefix">
                                        <span className="input-prefix">USD ($)</span>
                                        <input name="wordedDemandAmount" value={data?.additionalCaseInformation?.wordedDemandAmount} readOnly className="form-input" placeholder="Enter Worded Demand Amount" />
                                    </div>
                                </div>
                                <div className="input-group">
                                    <label className="label-text">Worded Settlement Amount (USD)</label>
                                    <div className="input-with-prefix">
                                        <span className="input-prefix">USD ($)</span>
                                        <input name="wordedSettlementAmount" value={data?.additionalCaseInformation?.wordedSettlementAmount} readOnly className="form-input" placeholder="Enter Worded Settlement Amount" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* SECTION 4: LITIGATION INFORMATION */}
                        <div className="card">
                            <h3 className="section-title">Litigation Information</h3>
                            <div className="input-group full-width">
                                <label className="label-text">Governing Law</label>
                                <input name="governingLaw" value={data?.litigationInformation?.governingLaw} readOnly className="form-input" placeholder="Enter Governing Law (State name only: e.g. 'Florida')" />
                            </div>
                            <div className="grid-2">
                                <div className="input-group">
                                    <label className="label-text">Jurisdiction District</label>
                                    <select name="jurisdictionDistrict" value={data?.litigationInformation?.jurisdictionDistrict} disabled className="form-select">
                                        <option value="">Select Jurisdiction District</option>
                                        {Object.values(District).map(p => <option key={p} value={p}>{p}</option>)}
                                    </select>
                                </div>
                                <div className="input-group">
                                    <label className="label-text">Jurisdiction County</label>
                                    <select name="jurisdictionCounty" value={data?.litigationInformation?.jurisdictionCounty} disabled className="form-select">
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
    )
}

export default ViewCasManCase;