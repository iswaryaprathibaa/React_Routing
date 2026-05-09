import { useParams } from "react-router-dom";

const Product=()=>{
      const p= useParams()
   
        console.log(p)
    return(<>
      <h1> Product Details </h1>
      <h1> {p.id}</h1>
      <h1> {p.price}</h1>
      <h1> {p.qty}</h1>
   
    </>)
}
export default Product;
