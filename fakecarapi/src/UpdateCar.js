import { useState } from "react";
import Car from "./Car";

const UpdateCar = ({ cars, setCars }) => {

    let [search, setSearch] = useState("");
    let [newPrice, setNewPrice] = useState("");

    const handleUpdate = (id) => {

        let updatedCars = cars.map((c) => {

            if (c.id === id) {

                return {
                    ...c,
                    price: newPrice
                }

            }

            return c;

        });

        setCars(updatedCars);

        alert("Car Updated Successfully");

    }

    let filteredCars = cars.filter((c) =>

        c.car.toLowerCase().includes(search.toLowerCase())

    );

    return (

        <>

            <h1>Update Car</h1>

            <input
                type="text"
                placeholder="Search Car"
                onChange={(e) => setSearch(e.target.value)}
            />

            {

                filteredCars.map((c) =>

                    <div key={c.id}>

                        <Car
                            id={c.id}
                            car={c.car}
                            car_model={c.car_model}
                            car_color={c.car_color}
                            price={c.price}
                            availability={c.availability}
                        />

                        <input
                            type="text"
                            placeholder="Enter New Price"
                            onChange={(e) => setNewPrice(e.target.value)}
                        />

                        <button
                            onClick={() => handleUpdate(c.id)}
                        >
                            Update
                        </button>

                    </div>

                )

            }

        </>
    )
}

export default UpdateCar;