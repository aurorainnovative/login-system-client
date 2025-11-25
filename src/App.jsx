import { Route, BrowserRouter as Router, Routes } from "react-router-dom"
import Homepage from "./pages/Homepage"
import Navbar from "./components/common/Navbar"
import LoginPage from "./pages/LoginPage"
import SignupPage from "./pages/SignupPage"
import ProfilePage from "./pages/ProfilePage"
import NotFoundPage from "./pages/NotFoundPage"


function App() {

  return (
    <>
    <Router>
      <Navbar/>
      <Routes>
        <Route path="*" element={<NotFoundPage/>} />
        <Route path="/" element={<Homepage/>} />
        <Route path="/login" element={<LoginPage/>} />
        <Route path="/signup" element={<SignupPage/>} />
        <Route path="/profile" element={<ProfilePage/>} />
      </Routes>
    </Router>
    </>
  )
}

export default App
