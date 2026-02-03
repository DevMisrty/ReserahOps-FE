import { useEffect, useState} from "react";
import "../../components/CaseForm/CaseForm.css"
import Team from "../../components/CaseForm/Team.jsx";
import Client from "../../components/CaseForm/Client.jsx";
import CaseDetails from "../../components/CaseForm/CaseDetails.jsx";
import CaseFormHeaders from "../../components/CaseForm/CaseFormHeaders.jsx";
import BillingContact from "../../components/CaseForm/BillingContact.jsx";
import StepIndicator from "../../components/CaseForm/StepIndicator.jsx";
import useCreateCase from "../../hooks/Case/useCreateCase.js";
import CaseFromContext from "../../context/CaseFromContext.jsx";
import {useNavigate} from "react-router-dom";
import {toast} from "react-toastify";
import useUpdateCase from "../../hooks/Case/useUpdateCase.js";
import {cleanFormData} from "../../utils/CleanEmptyFields.js";

const CreateCase = () => {

    const navigate = useNavigate();

    const [data, setData] = useState({
        caseId:"",
        clientName : "",
        practiceArea : "",
        caseName: "",
        currentStage: "",
        plaintiffName : "",
        plaintiffPronounce: "",
        work : "",
        titleOfWork : "",
        descriptionOfWork: "",
        hasRegisteredDocument: false,
        copyrightRegistrationNumber: "",
        copyrightRegistration: "",
        dateOfFistPublish:"",
        dateOfViolation:"",
        infringementInformation:"",
        linkToInfringement:"",
        CMIRemoved:false,
        researchers:[],
        additionalCaseInformation: {},
        defendantDetails : {},
        litigationInformation : {},
        billingInfo: {}
    })
    const [currentStep, setCurrentStep] = useState(1);

    const [createdOn] = useState(() => Date.now());

    const handleOnSuccessForCreateCase = (response) => {
        const { caseId: cId } = response;
        setData(prev => {
            return {
                ...prev,
                caseId: cId
            }
        })
        console.log("createdOn is ", createdOn);
    }

    const {mutate} = useCreateCase(handleOnSuccessForCreateCase);

    const TWELVE_HOURS =  12 * 60 * 60 * 1000;

    function getExpiryTime(createdOn) {
        return createdOn+ TWELVE_HOURS;
    }

    function handleExpireCase(){
        toast.error("CaseNumber has expire, pls create the case again. ");
        navigate("/cm/cases");
    }

    useEffect(() => {
        mutate();
    }, []);
    useEffect(() => {
        if (!createdOn) return;

        const expiryTime = getExpiryTime(createdOn);
        const remaining = expiryTime - Date.now();

        if (remaining <= 0) {
            handleExpireCase();
            return;
        }

        const timer = setTimeout(handleExpireCase, remaining);

        return () => clearTimeout(timer);
    }, [createdOn]);



    useEffect(() => {
        console.log("Data printed by useEffect is. ", data)
    }, [data]);

    const onSuccess = () => {
        console.log("New Case has been created");
        toast.success("New Case has been created with case id, ", data.caseId);
    }
    const onError = (error) => {
        console.log("Cant create case.")
        toast.error("New Case cant be created.", error.message);
    }

    const {mutate : updateForm} = useUpdateCase(onSuccess, onError);

    const handleNext = () => setCurrentStep(prev => Math.min(prev +1, 4));
    const handleBack = () => setCurrentStep(prev => Math.max(prev -1, 1));

    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return <Client data={data} handleClientSubmit={handleClientSubmit} next={handleNext} />;
            case 2:
                return <CaseDetails data={data} handleCaseDetails={handleCaseDetails} next={handleNext} back={handleBack} />;
            case 3:
                return <Team handleTeamSubmit={handleTeamSubmit} next={handleNext} back={handleBack} />;
            case 4:
                return <BillingContact data={data} handleBillingSubmit={handleBillingSubmit} back={handleBack} />;
            default:
                return null;
        }
    };

    const getStepTitle = () => {
        switch (currentStep) {
            case 1: return 'Client';
            case 2: return 'Case Details';
            case 3: return 'Team';
            case 4: return 'Billing';
        }
    };

    function handleClientSubmit(data){
        setData((prev) => {
            return {
                ...prev,
                clientName: data?.clientName,
                practiceArea: data?.practiceArea,
            }
        })
    }

    function handleCaseDetails(data){

        const defendantDetails = {
            name: data.name,
            lastName: data.lastName,
            pronounces: data.pronounces,
            email: data.email,
            contactNumber: data.contactNumber,
            addressBox: data.addressBox,
            businessIncorporateDate: data.businessIncorporateDate,
            insuranceCarrier: data.insuranceCarrier,
        }
        const additionalCaseInformation = {
            counselName: data.counselName,
            numberedDemandAmount: data.numberedDemandAmount,
            numberedSettlementAmount : data.numberedSettlementAmount,
            opposingCounselName: data.opposingCounselName,
            opposingCounselEmail: data.opposingCounselEmail,
            opposingPhoneNumber: data.opposingPhoneNumber,
            wordedDemandAmount:data.wordedDemandAmount,
            wordedSettlementAmount:data.wordedSettlementAmount,
        }
        const litigationInformation = {
            governingLaw:data.governingLaw,
            jurisdictionDistrict: data.jurisdictionDistrict,
            jurisdictionCounty: data.jurisdictionCounty,
        }

        setData(prev => {
            return {
                ...prev,

                practiceArea: data.practiceArea,
                caseName: data.caseName,
                caseId: data.caseId,
                currentStage: data.currentStage,
                plaintiffName: data.plaintiffName,
                plaintiffPronounce: data.plaintiffPronounce,
                work: data.work,
                titleOfWork: data.titleOfWork,
                descriptionOfWork: data.descriptionOfWork,
                copyrightRegistration: data.copyrightRegistration,
                dateOfFistPublish: data.dateOfFistPublish,
                dateOfViolation: data.dateOfViolation,
                infringementInformation: data.infringementInformation,
                linkToInfringement: data.linkToInfringement,
                hasRegisteredDocument: Boolean(data.hasRegisteredDocument),
                CMIRemoved: Boolean(data.CMIRemoved),
                defendantDetails: defendantDetails,
                additionalCaseInformation: additionalCaseInformation,
                litigationInformation: litigationInformation
            }
        })

        console.log("Inside the handleCaseDetails, " ,data);

    }
    function handleTeamSubmit(data){
        setData((prev) => {
            return {
                ...prev,
                researchers: data
            }
        })
    }
    function handleBillingSubmit(billingData){
        const BillingInfo = {
            billingContact : billingData.billingContact,
            billingMethod: billingData.billingMethod
        }
        const completeData = {
            ...data,
            billingInfo: BillingInfo
        };
        const cleanedData = cleanFormData(completeData, true);
        if (!cleanedData.caseId) {
            toast.error("Case ID is missing! Cannot update case.");
            return;
        }
        setData(completeData);
        updateForm(cleanedData);
        console.log("caseName = ", data?.caseId)
        if(data.caseId)
            navigate(`/cm/case/${data?.caseId}`)
        else
            navigate("/cm/home")
    }


    return <>
        <div className="app-wrapper">
            <CaseFormHeaders />
            <main className="main-content">
                <div className="card">
                    <div className="card-header">
                        <h2 className="card-header-title">{getStepTitle()}</h2>
                    </div>
                    <div className="card-body">
                        <StepIndicator currentStep={currentStep} totalSteps={4} />
                        {renderStep()}
                    </div>
                </div>
            </main>
        </div>
    </>

}

export default CreateCase;