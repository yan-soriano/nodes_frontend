import React from "react";
import { Link } from "react-router-dom";


function ToolBar(){
    return(
        <div className="toolbar">
        <nav>
            <ul>
                <li><Link to="home/foryou">For you</Link> </li>
                <li><Link to="home/followed">Followed</Link> </li>
                <li><Link to="home/carrer">Carrer</Link> </li>
                <li><Link to="home/liked">Liked</Link> </li>
                <li><Link to="home/saved">Saved</Link> </li>
            </ul>
        </nav>
        </div>
        )
}
export default ToolBar;