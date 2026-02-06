import {useNavigate} from "react-router-dom";
import "./NotFound.css"

const NotFound = () => {

    const navigate = useNavigate();

    return <>
        <div className="not-found-container animate-fade">
            <div className="not-found-card">
                <div className="not-found-header">
                    <div className="error-code-bg">404</div>
                    <div className="status-badge">
                        <i className="fa-solid fa-triangle-exclamation"></i>
                        Entry Not Found
                    </div>
                </div>

                <div className="not-found-body">
                    <h2 className="not-found-title">Missing Information</h2>
                    <p className="not-found-description">
                        The page you’re looking for doesn’t exist. <strong>CopyCat Legal</strong>.
                    </p>

                    <div className="not-found-actions">
                        <button
                            onClick={() => navigate(-1)}
                            className="btn btn-primary btn-back-action"
                            aria-label="Go back to previous page"
                        >
                            <i className="fa-solid fa-arrow-left"></i>
                            Back
                        </button>

                    </div>
                </div>
            </div>

            <div className="brand-watermark">
                <i className="fa-solid fa-cat"></i>
                <span>CopyCat Legal Systems</span>
            </div>
        </div>
    </>
}

export default NotFound;