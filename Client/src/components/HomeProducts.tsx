import {  useEffect, useState } from "react"
import type { Product } from "../../types";
import {Link } from "react-router-dom";

import ProductCard from "./ProductCard";
import api from "../api/axios";
import toast from "react-hot-toast";


const HomeProducts = () => {
    const [products, setProducts] = useState<Product[] | null>([]);

    useEffect(()=>{
        api.get("/product").then(({data})=>{
          setProducts(data.products.slice(0,10))
        }).catch((err)=>{
          toast.error(err.response.data.message || err.message || "Fetch products failed!");
        })
    },[]) 


  return (
    <div className="pb-16">   
           <div className="mb-8 flex justify-between items-center">
              <div>
                 <h4 className="text-2xl font-semibold">Popular Products</h4>
                 <p className="text-sm text-app-text-light mt-1">Top-rated products this season</p>
              </div>
              <div>
                <Link className="text-sm font-semibold text-app-orange hover:text-app-orange-dark flex items-center gap-1 transition-colors" to="/products" data-discover="true">View All <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right size-4" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg></Link>
              </div>
           </div>
   
          <div className="grid md:grid-cols-5 gap-4">

            {products?.map((product)=>  <ProductCard key={product.id} product={product}></ProductCard>)}
          </div>
       </div>
  )
}

export default HomeProducts;
