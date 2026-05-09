import { useState } from "react";
import Car from "./Car";

const RemoveCar = ({ cars, setCars }) => {

    let [search, setSearch] = useState("");

    const handleDelete = (id) => {

        let filteredCars = cars.filter((c) => c.id !== id);

        setCars(filteredCars);

        alert("Car Deleted Successfully");

    }

    let filteredCars = cars.filter((c) =>

        c.car.toLowerCase().includes(search.toLowerCase())

    );

    return (

        <>

            <h1>Delete Car</h1>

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

                        <button
                            onClick={() => handleDelete(c.id)}
                        >
                            Delete
                        </button>

                    </div>

                )

            }

        </>
    )
}

export default RemoveCar;