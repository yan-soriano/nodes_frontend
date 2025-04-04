import styles from "../Styles/Login.module.css";
import { BrowserRouter } from "react-router-dom";
import TabBar from "../Components/TabBar";
import Login from "./Login";
import ToolBar from "../Components/ToolBar";

export default function Home(){
    return (
        <>
        <TabBar />
        <ToolBar />
        </>
    )
}