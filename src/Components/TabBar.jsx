import React from "react";
import { Link } from "react-router-dom";


function TabBar(){
    return(
        <div className="tabbar">
        <nav>
            <ul>
                <li><Link to="/home">Home</Link> </li>
                <li><Link to="/search">Search</Link> </li>
                <li><Link to="/addpost">Add Post</Link> </li>
                <li><Link to="/chats">Chats</Link> </li>
                <li><Link to="/login">Profile</Link> </li> 
                {/* Пока что профиль пусть ведет в логин страницу */}

            </ul>
        </nav>
        </div>
    )
}
export default TabBar;