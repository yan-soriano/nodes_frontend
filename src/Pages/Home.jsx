import React from "react";
import styles from "../Styles/Login.module.css";
import TabBar from "../Components/TabBar";
import ToolBar from "../Components/ToolBar";
import { useDispatch } from "react-redux";
import { logout } from "../store/AuthSlice";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <>
      <TabBar />
      <ToolBar />
      <button onClick={handleLogout}>Logout</button>
    </>
  );
}
