import "../Styles/Main.css";
import Sidebar from "./Sidebar";

export default function Main() {
  return (
    <div className="background-container">
      <div className="overlay"></div>
      <h1 className="nav">Main Page</h1>
      <Sidebar/>
    </div>
  );
}