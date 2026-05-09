import { Link } from "react-router-dom";

const Home=()=>
{
    
    return(<>
    <ol>
        <Link to="/Add"><li>Add car</li></Link>
        <Link to="/Update"><li>Update car</li></Link>
        <Link to="/Show"><li>show cars</li></Link>
        <Link to="/Search"><li>Search car</li></Link>
        <Link to="/Remove"><li>Delete car</li></Link>
    </ol>
    </>)
}
export default Home;