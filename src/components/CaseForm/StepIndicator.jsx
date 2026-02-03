import "./CaseForm.css"
import React from 'react';

const StepIndicator = ({ currentStep, totalSteps }) => {
    return (
        <div className="step-container">
            <p className="step-label">Step {currentStep} of {totalSteps}</p>
            <div className="progress-bar">
                {Array.from({ length: totalSteps }).map((_, idx) => (
                    <div
                        key={idx}
                        className={`progress-segment ${idx + 1 <= currentStep ? 'active' : ''}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default StepIndicator;
