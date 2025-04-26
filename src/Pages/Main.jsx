// src/Pages/Main.js
import React from "react";
import Sidebar from "../Components/Sidebar/Sidebar";
import Feed from "../Components/Feed"; // Импортируем компонент Feed
import "../Styles/Main.css";
import TabBar from "../Components/TabBar/TabBar";

export default function Main() {
  return (
    <div className="background-container">
      <div className="overlay"></div>
      <h1 className="nav">Main Page</h1>
      <TabBar />

      {/* Вставляем компонент Feed */}
      <Feed />
    </div>
  );
}
