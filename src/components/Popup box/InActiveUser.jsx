import "./InActiveUser.css";

const InActiveUser = ({handleAcknowledge}) => {
    return (
        <div className="modal-overlay">
            <div className="modal-box">
                <div className="alert-icon-container">
                    <svg
                        width="32"
                        height="32"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#FDB022"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                </div>

                {/* Content Area */}
                <div className="alert-text-container">
                    <h2 className="alert-title">
                        Inactive Researcher Profile
                    </h2>
                    <p className="alert-description">
                        This researcher profile cannot be inactivated because there is an active case assigned to the researcher.
                        Please reassign the case to another researcher before proceeding.
                    </p>

                    {/* Action Button */}
                    <div className="alert-actions">
                        <button
                            type="button"
                            onClick={handleAcknowledge}
                            className="alert-button"
                        >
                            Ok
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default InActiveUser;