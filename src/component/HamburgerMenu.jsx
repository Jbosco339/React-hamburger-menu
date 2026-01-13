import React from "react";
import { useState } from "react";
import {FaBars, FaTimes} from "react-icons/fa";

function HamburgerMenu(){
    const [open, setOpen] = useState(false);

    // choosen icon based on state
    const icon = open ? <FaTimes size={28}/> : <FaBars size={28} />;

    // choose menu class based on state
    const menuClass = open ? "menu-items show" : "menu-items hide";
    const handleOpen = () => {
        setOpen(!open);
    }
    return (
        <div className="menu-container">
            <button className="hamburger-btn" onClick={handleOpen}>
                {icon}
            </button>
            <ul className={menuClass}>
                <li>Home</li>
                <li>About</li>
                <li>Services</li>
                <li>Contact</li>
            </ul>
        </div>
    )
}
export default HamburgerMenu