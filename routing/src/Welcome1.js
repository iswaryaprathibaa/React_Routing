import { useEffect } from "react";
import { useLocation } from "react-router-dom";
   
const Welcome1=()=>{
     let loc=useLocation();
    useEffect(()=>{localStorage.getItem(loc.state.name)},[])
    return(<>
    <h1>Welcome1's  {loc.state.name}</h1>
    </>)
}
export default Welcome1;