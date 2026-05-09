
import Car from "./Car";

const ViewCars=({cars})=>{
   
    return(<>
    <h1>Listing all the Cars</h1>
    {
    cars.length>0?
    cars.map((c)=> <Car id={c.id} car={c.car} car_model={c.car_model} car_color={c.car_color} price={c.price} availability={c.availability}/>):
    <h1>LOADING.......</h1>
}
    </>)

}
export default ViewCars;