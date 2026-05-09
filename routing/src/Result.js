import { useLocation } from "react-router-dom";

const Result=()=>{
     let loc = useLocation();
return(<>
    <h2>Total: {loc.state.total} </h2>
    <h2>Average: {loc.state.average}</h2>
    <h2>Grade: {loc.state.grade}</h2>
</>)
}
export default Result;