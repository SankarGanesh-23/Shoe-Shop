import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import login from "../assets/login.jpeg";

export default function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async () => {
        try {
            const response = await fetch("http://localhost:8080/api/user/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password })
            });

            if (!response.ok) {
                alert("Server error: " + response.status);
                return;
            }

            const data = await response.json();

            if (data.status === "LOGIN_SUCCESS") {
                alert("Login Successful!");
                navigate("/home");    
                localStorage.setItem("username", data.firstname);

            } 
            else if (data.status === "INVALID_EMAIL") {
                alert("Email not found. Please register!");
            } 
            else if (data.status === "INVALID_PASSWORD") {
                alert("Wrong password!");
            }
            else {
                alert("Something went wrong!");
            }
        } catch (error) {
            console.error("Login error:", error);
            alert("Network error. Check backend is running.");
        }
    };

    return (
        <div>
            <div className="login">
                <div className="log">
                    <h1>Log in to your "OneASICS" account</h1>
                    <div className="google">
                        <p className="p0"><Link to={"/sign"}>Sign in with google</Link></p>
                    </div> 
                    Email : <br /> <br />
                    <input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <br /> <br />
                    Password : <br /> <br />
                    <input 
                        type="password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                    />
                    <br /> <br />
                    <button className="but1" onClick={handleLogin}>Login</button>
                    <br /> <br /> 
                    <button className="but2"><Link to={"/mobile"}>LOGIN WITH OTP</Link></button>
                </div>

                <div className="log1">
                    <img src={login} alt="" />
                </div>
            </div>
        </div>
    );
}
