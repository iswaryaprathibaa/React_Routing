import "./App.css"
const Car=({id,car,car_model,car_color,price,availability})=>
{
    return(<div>
        <div className="car-card">
            <h1>ID : {id}</h1>
            <h2>{car}</h2>
            <h3>Model : {car_model}</h3>
            <h3>Color : {car_color}</h3>
            <h3>Price : {price}</h3>
            <h3>Availability : {availability ? "Available" : "Not Available"}</h3>
            {/* <button onClick={()=>remove(id)}>remove</button> */}
            
        </div>
    </div>)
}
export default Car;