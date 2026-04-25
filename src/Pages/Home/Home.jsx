import axios from "axios";
import React, { useEffect, useState } from "react";
import { Button } from "@heroui/react";
import Product from "../../Components/Product/Product";
import LoadingScreen from "../../Components/LoadingScreen/LoadingScreen";

export default function Home() {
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

  if(isLoading){
    return <LoadingScreen/>
  }

  return (
    <div className="flex flex-col gap-12 animate-fade-in">
      <section className="relative overflow-hidden rounded-3xl bg-slate-900 text-white shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-600/90 to-cyan-600/90 mix-blend-multiply z-0"></div>
        
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-400 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
        
        <div className="relative z-10 px-8 py-20 md:py-32 lg:px-16 flex flex-col items-center text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            Discover <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-200 to-cyan-200">Premium</span> Products
          </h1>
          <p className="text-lg md:text-xl text-slate-200 mb-10 max-w-2xl font-light">
            Shop the latest trends with our curated collection of high-quality items. Experience seamless shopping with FreshCart today.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" className="bg-white text-brand-700 font-bold shadow-xl hover:scale-105 transition-transform px-8">
              Shop Now
            </Button>
            <Button size="lg" variant="bordered" className="text-white border-white/30 hover:bg-white/10 font-medium px-8 backdrop-blur-sm">
              View Categories
            </Button>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-4 border-b border-slate-200 dark:border-slate-700 pb-4">
          <div>
            <h2 className="text-3xl font-bold text-slate-800 dark:text-white">Featured Products</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2">Top picks specially curated for you.</p>
          </div>
          <Button variant="light" color="primary" className="font-medium" endContent={<i className="fa-solid fa-arrow-right"></i>}>
            View All
          </Button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 xl:gap-8">
          {products.map((product, index) => {
            return (<Product key={index} product={product}/>);
          })}
        </div>
      </section>
    </div>
  );
}
