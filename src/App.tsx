import { Navigate, Route, Routes} from "react-router-dom"
import { LandingPage } from "./pages/LandingPage"
import LoginPage from "./pages/LoginPage"
import DashboardHome from "./pages/Dashboard"
import DashboardLayout from "./components/DashboardLayout";
import VerifyAccount from "./pages/verifiedUserAccount";
import ProjectsList from "./pages/ProjectList";
import ProjectDetails from "./pages/ProjectDetails";


function App() {


  return (
    <>
    <Routes>
      {/* public routing */}
      <Route path="/" element={<LandingPage/>}/>
      <Route path="/login" element={<LoginPage/>}/>
      <Route path="/register" element={<LoginPage/>}/>
      <Route path="/register/verified_account" element={<VerifyAccount/>}/>


      <Route path="/app" element={<DashboardLayout/>}>
        <Route index element={<Navigate to={"/app/dashboard"} replace/>}/>
        <Route path="dashboard" element={<DashboardHome/>}/>
        <Route path="projects" element={<ProjectsList/>}/>
        <Route path="project_detail/:id" element={<ProjectDetails/>}/>
      
      </Route>

    </Routes>
      
    </>
  )
}

export default App
