// src/Pages/Main.js
import React from "react";
import Sidebar from "../Components/Sidebar/Sidebar";
import Feed from "../Components/Feed"; // Импортируем компонент Feed
import "../Styles/Main.css";

export default function Main() {
  return (
    <div className="background-container">
      <div className="overlay"></div>
      <h1 className="nav">Main Page</h1>
      <Sidebar />

      {/* Вставляем компонент Feed */}
      <div class="main-page">
      <Feed />
      </div>
      

    </div>
  );
}
