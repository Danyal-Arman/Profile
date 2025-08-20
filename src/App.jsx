import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import LandingScreen from "./pages/LandingScreen";
import LoginScreen from "./pages/LoginScreen";
import SignUpScreen from "./pages/SignUpScreen";
import Profile from "./pages/Profile";

function App() {

  return (
    <>
       <BrowserRouter>
    <div className="flex items-center justify-center min-h-screen ">
      <div className="w-[380px] bg-gray-100 border h-[90vh]">

      <Routes>
        <Route path="/" element={<LandingScreen/>}/>
        <Route path="/login" element={<LoginScreen/>}/>
        <Route path="/sign-up" element={<SignUpScreen/>}/>
        <Route path="/profile" element={<Profile/>}/>
      </Routes>
      </div>
    </div>
       </BrowserRouter>
    </>
  )
}

export default App
