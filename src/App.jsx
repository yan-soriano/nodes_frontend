import { BrowserRouter as Router, Routes, Route, Link, BrowserRouter } from "react-router-dom";
import Login from "./Pages/Login";
import SignUp from "./Pages/SignUp";
import TabBar from "./Components/TabBar";
import ToolBar from "./Components/ToolBar";
import Home from "./Pages/Home";


export default function App() {
  return (
    <BrowserRouter>
    <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </BrowserRouter>

  )
}
