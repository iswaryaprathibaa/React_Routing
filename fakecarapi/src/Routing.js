import { Route, Routes } from "react-router-dom";
import SignUp from "./SignUp";
import SignIn from "./SignIn";
import AddCar from "./AddCar";
import UpdateCar from "./UpdateCar";
import RemoveCar from "./RemoveCar";
import SearchCar from "./SearchCar";
import ViewCars from "./ViewCars";
import Home from "./Home";
import { useEffect, useState } from "react";
import ProtectedRoute from "./ProtectedRoute";

const Routing=()=>
{
     let [cars, setCars] = useState([]);

    useEffect(() => {

        fetch("https://myfakeapi.com/api/cars/")
            .then((res) => res.json())
            .then((res) => setCars(res.cars))
            .catch((err) => console.log(err));

    }, []);
    return(<>
     <Routes>
        <Route path="/" element={<SignUp/>}/>
        <Route path="/SignIn" element={<SignIn/>}/>
        <Route path="/Home" element={<Home/>}/>
        <Route path="/Add" element={<AddCar cars={cars} setCars={setCars}/>}/>
        <Route path="/Update" element={<ProtectedRoute> <UpdateCar cars={cars} setCars={setCars}/></ProtectedRoute>}/>
        <Route path="/Remove" element={<ProtectedRoute><RemoveCar  cars={cars} setCars={setCars}/></ProtectedRoute>}/>
        <Route path="/Search" element={<SearchCar cars={cars}/>}/>
        <Route path="/Show" element={<ViewCars cars={cars}/>}/>
    </Routes>
    </>)
}
export default Routing;