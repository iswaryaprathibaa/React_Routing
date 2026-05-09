import { useState } from "react";
import "./Auth.css"
import { Link, useNavigate } from "react-router-dom";

const SignUp=()=>
{
    let nav=useNavigate();
    let[username,setUsername]=useState("");
    let[email,setEmail]=useState("");
    let[password,setPassword]=useState("");

    const handleSignup=()=>{
        if(localStorage.getItem(email))
        {
            alert("User already exists...Sign In");
        }
        else{
        localStorage.setItem(email,JSON.stringify({username,password}));
        nav("/SignIn")
        }
    }
    
return(<>
    <div className="auth-card">

            <h1>Signup</h1>

            <input
                type="text"
                placeholder="Enter Username"
                onChange={(e) => setUsername(e.target.value)}
            />

            <input
                type="email"
                placeholder="Enter Email"
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                type="password"
                placeholder="Enter Password"
                onChange={(e) => setPassword(e.target.value)}
            />

            <button onClick={handleSignup}>
                Signup
            </button>

            <p>
                Already have an account?
                <Link to="/SignIn"> Sign In</Link>
            </p>

        </div>
</>)
}
export default SignUp;