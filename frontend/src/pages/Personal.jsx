import { useState, useEffect } from "react"
import api from "../api"
import { all } from "axios"

function Personal() {
    //Data will come in a JSON format
    const [ allData, setAllData ] = useState()
    //Sets if person is editing data
    const [ edit, setEdit ] = useState(false)
    const getData = async () => {
        //TODO: Need to fix the data request
        const data = await api.get("/api/customer/", )
        setAllData(data)
    }

    useEffect(() => {
        getData()
    }, [])
    
    console.log(allData)

    return <div>
        <div className="personal-container">
            <ul className="personal-list">
                {/*TODO: Change to component, the map to JSON Data */}
                {/*TODO: Needs a property for the edit variable, the data name, and the data */}
                <li className="personal-item">
                    <div className="personal-label">Name:</div>
                    {edit? <input className="personal-input"></input>: <input className="personal-static" disabled value={"Content"}></input>}
                </li>
                <li className="personal-item">
                    <div className="personal-label">Address:</div>
                    {edit? <input className="personal-input"></input>: <input className="personal-static" disabled value={"Content"}></input>}
                </li>
                <li className="personal-item">
                    <div className="personal-label">Phone Number:</div>
                    {edit? <input className="personal-input"></input>: <input className="personal-static" disabled value={"Content"}></input>}
                </li>
                <li className="personal-item">
                    <div className="personal-label">Label:</div>
                    {edit? <input className="personal-input"></input>: <input className="personal-static" disabled value={"Content"}></input>}
                </li>
                <li className="personal-item">
                    <div className="personal-label">Label:</div>
                    {edit? <input className="personal-input"></input>: <input className="personal-static" disabled value={"Content"}></input>}
                </li>
            </ul>
            <div className="personal-button-container">
                {edit && <button className="personal-save-button">Save Changes</button>}
                <button className="personal-edit-button" onClick={(e) => setEdit(!edit)}>{edit ? "Cancel Edits" : "Edit"}</button>
            </div>
        </div>
    </div>
}

export default Personal