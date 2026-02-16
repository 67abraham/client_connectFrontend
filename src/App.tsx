import { Route, Routes } from "react-router-dom"
import { LandingPage } from "./pages/LandingPage"
import LoginPage from "./pages/LoginPage"


function App() {


  return (
    <>
    <Routes>
      {/* public routing */}
      <Route path="/" element={<LandingPage/>}/>
      <Route path="/login" element={<LoginPage/>}/>
      <Route path="/register" element={<LoginPage/>}/>

    </Routes>
      
    </>
  )
}

export default App
