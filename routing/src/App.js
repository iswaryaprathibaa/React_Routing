import { Link, Route, Routes } from "react-router-dom";
import About from "./About";
import Home from "./Home";
import Faq from "./Faq";
import Login from "./Login";
import Welcome from "./Welcome";
import StudentPortal from "./StudentPortal";
import Result from "./Result";
import Products from "./Products";
import Product from "./Product";
import Welcome1 from "./Welcome1";

const App=()=>{
  return(<>
  <ol>
    <Link to="/"><li>Home</li></Link>
     <Link to="/About"><li>About</li></Link>
      <Link to="/FAQ"><li>FAQ</li></Link>
      <Link to="/Login"><li>SignIn</li></Link>
      <Link to="/Student"><li>Student Portal</li></Link>
  </ol>
  <Products/>
  <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/About" element={<About/>}/>
    <Route path="/FAQ" element={<Faq/>}/>
     <Route path="/Login" element={<Login/>}/>
     <Route path="/welcome" element={<Welcome/>}/>
     <Route path="/Student" element={<StudentPortal/>}/>
     <Route path="/Result" element={<Result/>}/>
     <Route path="/Product/:id/:price/:qty" element={<Product/>}/>
     <Route path="/Welcome1" element={<Welcome1/>}/>
  </Routes>
  </>)
}
export default App;