import {Navigate, Route, Routes} from "react-router-dom";
import LoginPage from "../pages/AuthPages/LoginPage.jsx";
import AdminHome from "../pages/Admin/AdminHome.jsx";
import CaseManagerHome from "../pages/CaseManager/CaseManagerHome.jsx";
import ResearcherHome from "../pages/Researcher/ResearcherHome.jsx";
import Logout from "../pages/AuthPages/LogoutPage.jsx";
import CaseManagerLayout from "../Layout/CaseManagerLayout.jsx";
import ResearcherLayout from "../Layout/ResearcherLayout.jsx";
import AdminLayout from "../Layout/AdminLayout.jsx";
import AuthGuard from "../auth/AuthGuard.jsx";
import {UsersRole} from "../utils/constants/Enums.js";
import AddCaseManager from "../pages/Admin/AddCaseManager.jsx";
import RegisterCaseManager from "../pages/CaseManager/RegisterCaseManager.jsx";
import ViewCaseManager from "../pages/CaseManager/ViewCaseManager.jsx";
import EditCaseManagerDetails from "../pages/CaseManager/EditCaseManagerDetails.jsx";
import AddResearcher from "../pages/Admin/AddResearcher/AddResearcher.jsx";
import RegisterResearcher from "../pages/Researcher/RegisterResearcher/RegisterResearcher.jsx";
import ViewResearcher from "../pages/Researcher/ViewResearcher/ViewResearcher.jsx";
import EditResearcher from "../pages/Researcher/EditResearcher/EditResearcher.jsx";
import MyResProfileEdit from "../pages/Researcher/EditResearcher/MyResProfileEdit.jsx";
import MyProfileResearcher from "../pages/Researcher/ViewResearcher/MyProfileReseacher.jsx";
import CreateCase from "../pages/Case/CreateCase.jsx";
import {CaseFormProvider} from "../context/CaseFromContext.jsx";
import ViewCaseForm from "../components/CaseForm/ViewCaseForm/ViewCaseForm.jsx";
import MyCasManProfileEdit from "../pages/CaseManager/MyProfile/MyCasManProfileEdit.jsx";
import MyCaseManProfile from "../pages/CaseManager/MyProfile/MyCaseManProfile.jsx";
import EditCasePage from "../pages/Case/EditCasePage.jsx";
import ViewCaseManTable from "../pages/Admin/Tables/ViewCaseManTable.jsx";
import ViewCasesTable from "../pages/Admin/ViewCasesTable.jsx";
import EditCaseAdmin from "../pages/Admin/ViewCaseManager/EditCaseAdmin.jsx";
import ViewResearcherTable from "../pages/Admin/Tables/ViewResearcherTable.jsx";
import MyCasesTable from "../pages/CaseManager/Table/MyCasesTable.jsx";
import ViewCasManCase from "../pages/CaseManager/ViewCasManCase.jsx";
import MyAssignedCases from "../pages/Researcher/Table/MyAssignedCasesRes.jsx";
import ForgotPassword from "../pages/AuthPages/ForgotPassword.jsx";
import ResetPassword from "../pages/AuthPages/ResetPassword.jsx";


const ResearchopsRoutes = () => {

    return (
        <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path={"/login"} element={<LoginPage />} />
            <Route path={"/forgot-password"} element={<ForgotPassword />} />
            <Route path={"/reset-password/:id"} element={<ResetPassword />} />
            <Route path="/logout" element={<Logout />} />

            {/* Admin Routes, /admin.cs will be Home Page  */}
            <Route element={<AuthGuard allowedRole={[UsersRole.admin]} />} >
                <Route path={"/admin"} element={<AdminLayout />}  >
                    <Route path={"home"} element={<AdminHome />} />
                    <Route path="cm" element={<ViewCaseManTable />} />
                    <Route path="case" element={<ViewCasesTable />} />
                    <Route path="rs" element={<ViewResearcherTable />} />
                    <Route path="cm/:id" element={<ViewCaseManager />} />
                    <Route path="rs/:id" element={<ViewResearcher />} />
                    <Route path="case/:id" element={<ViewCaseForm />} />
                    <Route path="create/cm" element={<AddCaseManager />} />
                    <Route path="create/rs" element={<AddResearcher />} />
                    <Route path="edit/cm/:id" element={<EditCaseManagerDetails />} />
                    <Route path="edit/rs/:id" element={<EditResearcher />} />
                    <Route path="edit/case/:id" element={<EditCaseAdmin />} />
                </Route>
            </Route>

            <Route path="/cm/register/:token" element={<RegisterCaseManager />} />
            <Route path="/rs/register/:token" element={<RegisterResearcher />} />

            {/* Case Manager Routes, /cm/cases  will be the Home Page */}
            <Route element={<AuthGuard allowedRole={[UsersRole.cm]} /> } >
                <Route path={"/cm"} element={<CaseManagerLayout />} >
                    <Route path=":id" element={<ViewCaseManager />} />
                    <Route path="rs/:id" element={<ViewResearcher />} />
                    <Route path="home" element={<CaseManagerHome />} />
                    <Route path="cases" element={<MyCasesTable />} />
                    <Route path={"edit"} element={<MyCasManProfileEdit />} />
                    <Route path="create/case" element={<CreateCase />} />
                    <Route path="case/:id" element={<ViewCasManCase />} />
                    <Route path="case/edit/:id" element={<EditCasePage />} />
                    <Route path={"profile"} element={<MyCaseManProfile />} />
                    {/*<Route path="/cm/edit/case/:id" element={} />*/}
                </Route>
            </Route>

                {/* Researcher Routes, /rs/cases  */}
            <Route element={<AuthGuard allowedRole={[UsersRole.rs]} /> } >
                <Route path={"/rs"} element={<ResearcherLayout />} >
                    <Route path={"home"} element={<ResearcherHome />} />
                    <Route path="cm/:id" element={<ViewCaseManager />} />
                    <Route path=":id" element={<ViewResearcher />} />
                    <Route path="cases" element={<MyAssignedCases />} />
                    <Route path={"edit"} element={<MyResProfileEdit />} />
                    <Route path="case/:id" element={<ViewCaseForm />} />
                    <Route path="case/edit/:id" element={<EditCasePage />} />
                    <Route path={"profile"} element={<MyProfileResearcher />} />
                    {/*<Route path="/rs/register/:token" element={} />*/}
                    {/*<Route path="/rs/cases" element={} />*/}
                </Route>
            </Route>

            <Route element={<AuthGuard allowedRole={[UsersRole.cm, UsersRole.admin, UsersRole.rs]} />} >
                {/* General but Restricted routes,   */}
                {/*<Route path="/case/:id" element={} />*/}
            </Route>


        </Routes>
    )

}

export default ResearchopsRoutes;