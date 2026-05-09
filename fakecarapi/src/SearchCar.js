import { useEffect, useState } from "react";
import Car from "./Car";

const SearchCar=({cars})=>{
    let[Filteredcars,setFcar]=useState([]);
    let[search,setSearch]=useState("");
    const handleSearch=(e)=>{
        setSearch(e.target.value);
    }
    useEffect(()=>{
        setFcar((cars.filter((c)=>c.car.toLowerCase().includes(search.toLowerCase()))))
    },[search,cars])
    return(<>
    <input type="text" placeholder="Enter Car Brand to be searched" onChange={handleSearch}/>
    {
    search.length>0? Filteredcars.map((c)=> <Car id={c.id} car={c.car} car_model={c.car_model} car_color={c.car_color} price={c.price} availability={c.availability}/>):
    cars.map((c)=> <Car id={c.id} car={c.car} car_model={c.car_model} car_color={c.car_color} price={c.price} availability={c.availability}/>)
    }
    </>)
}
export default SearchCar;