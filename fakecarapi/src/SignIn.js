import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const SignIn=()=>{
    let nav=useNavigate();
    let[email,setEmail]=useState("");
    let[pass,setPassword]=useState("");
    
    const handleSignIn=()=>{
        let data=JSON.parse(localStorage.getItem(email));
        if(data===null)
        {
            alert("No user exists");
        }
        else{
            if(data.password===pass)
            {
                alert("Sign In successfull!");
                nav("/Home")
            }
            else{
                alert("Incorrect credentials");
            }
        }
    }
    return(<>
     <div className="auth-card">

            <h1>SignIn</h1>

            <input
                type="text"
                placeholder="Enter Email"
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                type="password"
                placeholder="Enter Password"
                onChange={(e) => setPassword(e.target.value)}
            />

            <button onClick={handleSignIn}>
                Signin
            </button>

            <p>
                Don't have an account?
                <Link to="/"> Signup</Link>
            </p>

        </div>
    </>)
}
export default SignIn;