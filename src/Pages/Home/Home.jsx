import axios from "axios";
import React, { useEffect, useState } from "react";
import { Input } from "@heroui/react";
import {Button} from "@heroui/react";
import Product from "../../Components/Product/Product";
import LoadingScreen from "../../Components/LoadingScreen/LoadingScreen";
// import { counterContext } from '../../Contexts/CounterContext';

export default function Home() {
  // const {counter, setCounter}=useContext(counterContext)
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading]=useState(true)
  useEffect(() => {
    getAllProducts();
  }, []);

  async function getAllProducts() {
    const { data } = await axios.get("https://ecommerce.routemisr.com/api/v1/products");
    setProducts(data.data);
    setIsLoading(false)
  }
  // return (
  //   // <div>
  //   //   <Input
  //   //     isRequired
  //   //     className="max-w-xs"
  //   //     label="Email"
  //   //     type="email"
  //   //   />
  //   // </div>
  //   <>
  //   <div>
  //   <h1>Home</h1>
  //   <h1>counter: {counter}</h1>
  //   <button onClick={() => setCounter(counter +1)}>Change Counter</button>
  //   </div>

  //   </>
  // );
  if(isLoading){
    return <LoadingScreen/>
  }
  return (
    <>
      <div className="grid md:grid-cols-4 xl:grid-cols-4 gap-4">
        {products.map((product, index) => {
          return (<Product key={index} product={product}/>);
        })}
      </div>

    </>
  );
}

