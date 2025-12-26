import { useState } from "react";
import log from "../assets/login.jpeg";

export default function Signin(){

    const [form, setForm] = useState({
        firstname: "",
        lastname: "",
        email: "",
        mobilenumber: "",
        gender: "",
        password: "",
        conformpassword: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
    const response = await fetch("http://localhost:8080/api/user/post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
    });

    const data = await response.json();

    if (data.status === "SUCCESS") {
        alert("User Registered Successfully!");
        window.location.href = "http://localhost:5173/log";
    } 
    else if (data.status === "EMAIL_EXISTS") {
        alert("This Email is already registered!");
    } 
    else if (data.status === "MOBILE_EXISTS") {
        alert("This Mobile Number is already registered!");
    }
    else if (data.status === "NAME_EXISTS") {
        alert("User with same first & last name already exists!");
    }
    else {
        alert("Something went wrong!");
    }
};



    return(
        <div>
            <div className="sign5">
                <div className="sign1">
                    <h2 className="sign3">JOIN OneASICS AND GET 10% OFF</h2>

                    First Name:<br/>
                    <input type="text" name="firstname" onChange={handleChange} /><br/><br/>

                    Last Name:<br/>
                    <input type="text" name="lastname" onChange={handleChange} /><br/><br/>

                    Email:<br/>
                    <input type="email" name="email" onChange={handleChange} /><br/><br/>

                    Mobile Number:<br/>
                    <input
                    type="text"
                    name="mobilenumber"
                    maxLength="10"
                    onChange={(e) => {
                    const value = e.target.value;
                    if (/^[0-9]*$/.test(value)) {
                    setForm({ ...form, mobilenumber: value }); 
                    } 
               }}
/>
<br /> <br />


                    Gender:<br/>
                    <select name="gender" onChange={handleChange}>
                        <option value="">Select</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                    </select><br/><br/>

                    Password:<br/>
                    <input type="password" name="password" onChange={handleChange} /><br/><br/>

                    Confirm Password:<br/>
                    <input type="password" name="conformpassword" onChange={handleChange} /><br/><br/>

                    <button className="sign2" onClick={handleSubmit}>SIGN UP</button>
                    
                </div>

                <div className="sign4">
                    <img src={log} alt="" height={"960px"} width={"550px"}/>
                </div>
            </div>
        </div>
    );
}
