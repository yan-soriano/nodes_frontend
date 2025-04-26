import React from "react";
import { Link } from "react-router-dom";

import "../../Styles/TabBar.css"; 


function TabBar(){
    

    return(
      <div className="tab-bar">
      <div className="tab-item">
      <Link to="/main">
      <i className="fas fa-home"></i>
      <span>Home</span>
      </Link>
      </div>
      <div className="tab-item">
      <Link to="/search">
      <i className="fas fa-search"></i>
      <span>Search</span>
      </Link>
      </div>
      <div className="tab-item">
      <Link to="/add-post">
      <i className="fas fa-square-plus"></i>
      <span>Add Post</span>
      </Link>
      </div>
      <div className="tab-item">
      <Link to="/chats">
      <i className="fas fa-message"></i>
      <span>Chats</span>
      </Link>
      </div>
      <div className="tab-item">
      <Link to="/login">
      <i className="fas fa-user"></i>
      <span>Profile</span>
      </Link>
      </div>
      </div>
    )
}
export default TabBar;