import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddCar=({cars,setCars})=>{

    let nav=useNavigate();
    let [id, setId] = useState("");
    let [car, setCar] = useState("");
    let [carModel, setCarModel] = useState("");
    let [carColor, setCarColor] = useState("");
    let [price, setPrice] = useState("");
    let [availability, setAvailability] = useState("");
    const handleAddCar=()=>{
        let newCar = {
            id: parseInt(id),
            car: car,
            car_model: carModel,
            car_color: carColor,
            price: price,
            availability:availability.toLowerCase() === "true"
        };

        setCars([newCar, ...cars]);
        alert("New car added");
        nav("/show");
    }
    return(<>
    <div className="car-form">

                <h2>Add Car</h2>

                <input
                    type="number"
                    placeholder="Enter Car ID"
                    onChange={(e) => setId(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Enter Car Name"
                    onChange={(e) => setCar(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Enter Car Model"
                    onChange={(e) => setCarModel(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Enter Car Color"
                    onChange={(e) => setCarColor(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Enter Car Price"
                    onChange={(e) => setPrice(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="true / false"
                    onChange={(e) => setAvailability(e.target.value)}
                />

                <button onClick={handleAddCar}>
                    Add Car
                </button>

            </div>
    </>)
}
export default AddCar;