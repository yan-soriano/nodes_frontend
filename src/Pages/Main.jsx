// src/Pages/Main.js
import React from "react";
import Feed from "../Components/Feed"; // Импортируем компонент Feed
import "../Styles/Main.css";

export default function Main() {
  return (
    <div className="background-container">

      <Feed />
    </div>
  );
}
