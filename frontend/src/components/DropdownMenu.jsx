import { useState } from "react";

function DropdownMenu() {
    const [ active, setActive ] = useState(false);

    function handleClick() {
        pass
    }

    return (
        <div onClick = {handleClick()} className="dropdown">
            <ul className="dropdownbtn">
                <li><div className="dropdown-content">Login</div></li>
                <li><div className="dropdown-content">Profile</div></li>
                <li><div className="dropdown-content">Cart</div></li>
            </ul>
        </div>
    )

}

export default DropdownMenu