import "../pages/CaseManager/RegisterCaseManager.css"
import {useNavigate} from "react-router-dom";

const TokenUsed = ({message}) => {

    const navigate = useNavigate();

    return <>
        <div className="profile-app-root">
            <div className="container">
                <div className="header">
                    <h1 className="header-title">
                        {message}
                    </h1>
                </div>
                <button onClick={() => navigate("/")}> Go to Login </button>
            </div>
        </div>
    </>
}

export default TokenUsed;