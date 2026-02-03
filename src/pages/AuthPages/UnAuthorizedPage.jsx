import "./UnAuthorizePage.css";
import {useNavigate} from "react-router-dom";

const UnAuthorizedPage = () => {

    const navigate = useNavigate();

    return (
        <div className="forbidden-wrapper">
            {/* Decorative Background Elements */}
            <div className="bg-shape shape-1"></div>
            <div className="bg-shape shape-2"></div>

            <div className="forbidden-glass-card">
                {/* Logo Integration */}
                {/*<div className="flex justify-center mb-10">*/}
                {/*    <Logo />*/}
                {/*</div>*/}

                <div className="error-badge">ERROR CODE 403</div>

                <h1 className="big-403">403</h1>

                <h2 className="forbidden-msg-title">Access Restricted</h2>

                <p className="forbidden-msg-body">
                    Our security protocols have flagged this area as restricted.
                    You do not have the necessary permissions to view this resource at this time.
                </p>

                <div className="mb-8">
                    <button className="primary-button" onClick={() => navigate(-1)}>
                        <i className="fas fa-home"></i>
                        Back
                    </button>
                </div>
            </div>
        </div>

    )
}
export default UnAuthorizedPage;