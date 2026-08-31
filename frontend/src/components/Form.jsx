import { useState } from "react";
import api from "../api"
import { useNavigate } from "react-router-dom";
import { ACCESS_TOKEN, REFRESH_TOKEN } from "../constants";

function Form({route, method}) {
    const [username, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [checkPassword, setCheckPassword] = useState("");
    const [email, setEmail] = useState("");
    const [address, setAddress] = useState("");
    const [phone, setPhone] = useState("");
    const [loading, setLoading] = useState(false);
    const [passwordsMatch, setPasswordsMatch] = useState(true)
    const navigate = useNavigate();

    const title = method === "login"? "Login" : "Register"

    function checkingPasswords(value, id) {
        if (id === "password-check") {
            setPasswordsMatch(password === value);
          } else if (id === "password") {
            setPasswordsMatch(value === checkPassword);
          }
      }

    function handlePasswordChange(e) {
        const { value, id } = e.target;
        if (id === "password") {
          setPassword(value);
        } else {
          setCheckPassword(value);
        }
        checkingPasswords(value, id);
      }

    async function handleSubmit(e) {
        
        setLoading(true);
        e.preventDefault();

        if (method === "register" && !passwordsMatch) {
            return;
          }

        try {
            const res = await api.post(route, {username, password, email, phone})
            if (method === "login") {
                localStorage.setItem(ACCESS_TOKEN, res.data.access);
                localStorage.setItem(REFRESH_TOKEN, res.data.refresh);
                navigate('/');
            } else {
                navigate("/login")
            }
        } catch (error) {
            alert(error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={(e) => { title === "Register" ? (password === checkPassword ? handleSubmit(e): console.log("Not the same.")): handleSubmit(e) }} className="form-container">
            <h1>{title}</h1>
            <input 
                className="form-input"
                type = "text"
                value = {username}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Username"
            />
            {title === "Register" && <input 
                className="form-input"
                type = "email"
                value = {email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
            />}

            {title === "Register" && <input 
                className="form-input"
                type = "tel"
                value = {phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone Number"
                pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}"
            />}

            <input 
                className="form-input"
                type = "password"
                value = {password}
                id = "password"
                onChange={handlePasswordChange}
                placeholder="Password"
            />

            {title === "Register" && <input 
                className="form-input"
                type = "password"
                value = {checkPassword}
                id = "password-check"
                onChange={handlePasswordChange}
                placeholder="Check Password"
                style = {{border: passwordsMatch ? "" : "solid red 1px"}}
            />}
            <button className="form-button" type="submit">{title}</button>
        </form>
    )
}

export default Form