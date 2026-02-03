import './SideBar.css'
import {Briefcase, ShieldCheck} from 'lucide-react'
import {useNavigate} from "react-router-dom";

const AdminSideBar = () => {
    // Hardcode the default active state to 'Case Manager'
    const navigate = useNavigate();

    return (
        <>
            {/* Sidebar - Single topic 'Cases', no highlight, no subtopics */}
            <aside className="sidebar">

                {/* Logo Section */}
                <div className="logo-section">
                    <div className="logo-wrapper" onClick={() => navigate("/admin/case")} title={"Home page"}>
                        <div className="logo-icon-container">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="logo-svg">
                                <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                                <path d="M14.5 9.5a3.5 3.5 0 1 0 0 5" />
                            </svg>
                        </div>
                        <div className="brand-container">
                            <span className="brand-text-main">CopyCat</span>
                            <span className="brand-text-sub">LEGAL</span>
                        </div>
                    </div>
                </div>

                {/* Navigation Menu - Hardcoded Item */}
                <nav className="nav-container">
                    <button
                        onClick={() => navigate('/admin/case')}
                        className="sidebar-nav-button"
                    >
                        <Briefcase />
                        <span>Cases</span>
                    </button>
                    <button
                        onClick={() => navigate('/admin/cm')}
                        className="sidebar-nav-button"
                    >
                        <Briefcase />
                        <span>CaseManagers</span>
                    </button>
                    <button
                        onClick={() => navigate('/admin/rs')}
                        className="sidebar-nav-button"
                    >
                        <Briefcase />
                        <span>Researchers</span>
                    </button>
                </nav>
            </aside>
        </>
    );
};
export default AdminSideBar;