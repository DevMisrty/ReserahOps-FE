import Headers from "../components/Headers.jsx";
import {Outlet} from "react-router-dom";
import ResearcherSideBar from "../components/SideBar/ResearcherSideBar.jsx";
import './Layout.css';
import {ToastContainer} from "react-toastify";

function ResearcherLayout(){
    return <>
        <div className="app-container">
            <ResearcherSideBar />
            <div className="main-wrapper">
                <Headers />
                <main className="content-area">
                    <Outlet />
                </main>
            </div>

            <ToastContainer
                position="top-center"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
            />
        </div>
    </>
}

export default ResearcherLayout;