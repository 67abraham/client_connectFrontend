import { Navigate, Route, Routes} from "react-router-dom"
import { LandingPage } from "./pages/LandingPage"
import LoginPage from "./pages/LoginPage"
import DashboardHome from "./pages/Dashboard"
import DashboardLayout from "./components/DashboardLayout";
import VerifyAccount from "./pages/verifiedUserAccount";
import ProjectsList from "./pages/ProjectList";
import ProjectDetails from "./pages/ProjectDetails";
import ShareLink from "./pages/shareLink";
import { VerifiedUser } from "./pages/VerifiedUser";


function App() {


  return (
    <>
    <Routes>
      <Route path="/" element={<LandingPage/>}/>
      <Route path="/login" element={<LoginPage/>}/>
      <Route path="/register" element={<LoginPage/>}/>
      <Route path="/register/verified_account" element={<VerifyAccount/>}/>

      <Route path="/magic_link/:code" element={<VerifiedUser/>}/>

      <Route path="/app" element={<DashboardLayout/>}>
        <Route index element={<Navigate to={"/app/dashboard"} replace/>}/>
        <Route path="dashboard" element={<DashboardHome/>}/>
        <Route path="projects" element={<ProjectsList/>}/>
        <Route path="projects/:id" element={<ProjectDetails/>}/>
        <Route path="projects/:id/share" element={<ShareLink/>}/>
      
      </Route>

    </Routes>
      
    </>
  )
}

export default App
