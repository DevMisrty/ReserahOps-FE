import "./CaseFromHeader.css";

const CaseFormHeader = ({caseData}) => {
    return <>
        {/* Case Context Section */}
        <section className="case-summary">
            <div>
                <h2 className="case-title">{caseData.caseName}</h2>
            </div>
            <div className="summary-fields">
                <div>
                    <span className="summary-label">Client:</span>
                    <span className="summary-value">{caseData.clientName}</span>
                </div>
                <div>
                    <span className="summary-label">Practice Area:</span>
                    <span className="summary-value">{caseData.practiceArea}</span>
                </div>
            </div>
        </section>

    </>
}

export default CaseFormHeader;