import React from "react";
import { useState, useRef, useEffect } from "react";
import Search from "./Search";

function TopBanner() {

    const [clicked, useClick] = useState(false);
    const dropdownRef = useRef(null);

    function handleClick() {
        console.log("Clicked")
        useClick(!clicked)
    }

    useEffect(() => {
        function handleOutsideClick(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                useClick(false); // Close dropdown if clicked outside
            }
        }

        if (clicked) {
            // Add event listener when dropdown is open
            document.addEventListener("mousedown", handleOutsideClick);
        } else {
            // Clean up event listener when dropdown is closed
            document.removeEventListener("mousedown", handleOutsideClick);
        }
        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
        };
    }, [clicked]); // Only run this effect when `clicked` state changes

    return <div className="top-banner">
        <h1 className="home-button" ><a href="/">Home</a></h1>
        <Search />
        <div className="dropdown" ref={dropdownRef} onClick={handleClick}>
            <button className="dropdownbtn">Menu
                {clicked && 
                <div className="dropdown-content">
                    <a href="/register">Login</a>
                    <a>Profile</a>
                    <a href="/cart">Cart</a>
                </div>
                }
            </button>
        </div>
    </div>
}

export default TopBanner