import React, {useState} from "react";
import "./Styles/TabBar.css"
import { Link, useLocation } from 'react-router-dom';
import { FaHome, FaUser, FaSearch,} from 'react-icons/fa';
import { IoChatbubbleSharp } from "react-icons/io5";
import { MdAddBox } from "react-icons/md";

function TabBar() {
    const location = useLocation();

    const isActive = (path) => location.pathname === path;
    return (
        <div>
            <div className="tab-bar">
                <Link to="/home" className={`tab-button ${isActive('/home') ? 'active' : ''}`}>
                    <FaHome size={20} />
                </Link>
                <Link to="/search" className={`tab-button ${isActive('/search') ? 'active' : ''}`}>
                    <FaSearch size={20} />
                </Link>
                <button className='tab-button'>
                    <MdAddBox size={20} />
                </button>
                <Link to="/chats" className={`tab-button ${isActive('/chats') ? 'active' : ''}`}>
                    <IoChatbubbleSharp size={20} />
                </Link>
                <Link to="/profile" className={`tab-button ${isActive('/profile') ? 'active' : ''}`}>
                    <FaUser size={20} />
                </Link>
            </div>
        </div>
    );
}

export default TabBar;
