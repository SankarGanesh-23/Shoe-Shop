import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import log from "../assets/login.jpeg";

export default function Loginmobile() {

    const [mobile, setMobile] = useState("");
    const [otp, setOtp] = useState("");
    const [otpBox, setOtpBox] = useState(false);

    const navigate = useNavigate();  

    const sendOtp = async () => {
        const response = await fetch("http://localhost:8080/api/user/send-otp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ mobile })
        });

        const data = await response.json();

        if (data.status === "OTP_SENT") {
            alert("OTP sent!");
            setOtpBox(true);
        }
    };

    const verifyOtp = async () => {
        const response = await fetch("http://localhost:8080/api/user/verify-otp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ mobile, otp })
        });

        const data = await response.json();

        if (data.status === "LOGIN_SUCCESS") {
            alert("Login Successful!");

           
            navigate("/home");

        } else {
            alert("Invalid OTP");
        }
    };

    return (
        <div>
            <div className="mobile0">
                <div className="mobile">
                    <h1>Log in to your 'OneASICS' account</h1>
                    <br /> <br />   
                    Mobile Number:<br /><br />
                    <input
                        type="number"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                    /> 
                    <button className="but4" onClick={sendOtp}>OTP</button>

                    {otpBox && (
                        <>
                            <br /><br />
                            Enter OTP:<br /><br />
                            <input
                                type="number"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                            />

                            <br /><br />
                            <button className="but5" onClick={verifyOtp}>LOGIN WITH OTP</button>
                        </>
                    )}

                    <br /><br />
                    <button className="but6"><Link to={"/log"}>LOGIN WITH EMAIL</Link></button>
                </div>

                <div className="mobile1">
                    <img src={log} alt="" />
                </div>
            </div>
        </div>
    );
}
