import Headers from "../components/Headers.jsx";
import {Outlet} from "react-router-dom";
import './Layout.css'
import CaseManagerSideBar from "../components/SideBar/CaseManagerSideBar.jsx";
import {ToastContainer} from "react-toastify";

function CaseManagerLayout(){
    return (<>
        <div className="app-container">
            <CaseManagerSideBar />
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

    </>);
}

export default CaseManagerLayout;