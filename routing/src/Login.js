import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
    let nav=useNavigate();
    
  let [username, setUsername] = useState();
  let [password, setPassword] = useState();
 
  function handleuserName(e) {
    setUsername(e.target.value);
  }
  function handlePassword(e) {
    setPassword(e.target.value);
  }
  function handleLogin() {
    if (username === "demouser" && password === "0000") {
      localStorage.setItem(username,password);
      nav("/Welcome1",{state:{name:username}})
    //  nav("/Welcome",{
    //     state:{
    //         name:username
    //     }
    //  });

    } else {
      alert("Login failed");
    }
  }
 
  return (
    <div className="d1">
      <h1>Login</h1>
      <input type="text" placeholder="Enter username" onChange={handleuserName} /> <br />
      <input type="password" placeholder="Enter password" onChange={handlePassword} />
      <br />
      <button onClick={handleLogin}>Login</button>
      <br />
    </div>
  );
}
 
export default Login;