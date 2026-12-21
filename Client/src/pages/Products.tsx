import { Home, Loader2Icon } from "lucide-react"
import { Link, useSearchParams } from "react-router-dom"
import { categoriesData } from "../assets/grocery-assets/assets"
import React, { useEffect, useState } from "react";
import type { Product } from "../../types";
import ProductCard from "../components/ProductCard";
import api from "../api/axios";
import toast from "react-hot-toast";

const Products = () => {

   const [searchParams,setSearchParams] = useSearchParams();
   const [minRange, setMinRange] = useState<number | string>();
   const [maxRange, setMaxRange] = useState<number | string>();
   const [products, setProducts] = useState<Product[]>([]);
   const [loading, setLoading] = useState<boolean>(true);
   const [sortValue, setSortValue] = useState<string>();

   const category = searchParams.get("category");
   const sort = searchParams.get("sort");
   const minRangeValue = searchParams.get("minRange");
   const maxRangeValue = searchParams.get("maxRange");
   

   function applyCategory(key:string, value:string){
      
      const url = new URLSearchParams(searchParams);

      url.set(key ,value);

      setSearchParams(url)
      
   };



  const applySort = (e:React.ChangeEvent<HTMLSelectElement>)=>{
  
    setSortValue(e.target.value);

    const url = new URLSearchParams(searchParams);

    if (e.target.value) {
        url.set("sort", e.target.value);
      } else {
        url.delete("sort");
      };

     setSearchParams(url);
  };



   function applyRange(){

      const url = new URLSearchParams(searchParams);

      if (minRange) {
        url.set("minRange", minRange.toString());
      } else {
        url.delete("minRange");
      }

      if (maxRange) {
        url.set("maxRange", maxRange.toString());
      } else {
        url.delete("maxRange");
      }
      setSearchParams(url);
   }




   useEffect(()=>{
      window.scrollTo(0,0);
      async function getProducts(){
       
        const params = new URLSearchParams();
    
        if(category) params.set("category", category)
        if(sort) params.set("sort", sort);
        if(minRangeValue) params.set("minRange", minRangeValue);
        if(maxRangeValue) params.set("maxRange", maxRangeValue);
        try{ 
          setLoading(true);
          const {data} = await api.get(`/product?${params.toString()}`);
          setProducts(data.products);

        }catch(err:any){
          toast.error(err.response.data.error || err.error || "Fetch products failed!")
        }finally{
          setLoading(false)
        }
      }  
    getProducts();
  },[category,sort,minRangeValue,maxRangeValue]);

   

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="">
            <div>
                <p className="flex items-center text-app-text-light gap-2 text-sm font-medium"><Link to="/"><Home className="size-4 hover:text-app-green"></Home></Link>/ <Link to="/products" className="text-app-green">All Products</Link></p>
            </div>
            <div className="flex gap-8 xl:gap-10 pt-6">

                {/* Filter Sidebar */}
                <div className="hidden lg:block w-64 shrink-0 ">
                  <div className="bg-white rounded-2xl p-4 sticky top-24 ">
                    <div>
                      <h5 className="text-sm font-semibold text-app-green mb-3">Categories</h5>
                    </div>
                    <div className="flex flex-col text-sm space-y-1.5">
                      <Link to="/products" className={category===null ? "block w-full text-left px-3 py-2 text-sm rounded-md transition-all bg-app-green text-white" : "block w-full text-left px-3 py-2 text-sm rounded-md transition-all text-app-text-light hover:bg-app-cream"}>All Categories</Link>

                       {categoriesData.map((cat)=><div key={cat.name} className={category===cat.slug ? "block w-full text-left px-3 py-2 text-sm rounded-md transition-all bg-app-green text-white cursor-pointer" : "block w-full text-left px-3 py-2 text-sm rounded-md transition-all text-app-text-light hover:bg-app-cream cursor-pointer"}  onClick={()=>applyCategory("category", cat.slug)}>
                          {cat.name}
                       </div>)}
                    </div>

                    <div className="mt-5">
                      <h5 className="text-sm font-semibold text-app-green mb-3">Price Range</h5>
                      <div className="flex items-center gap-2">
                        <input min={0} value={minRange} onChange={(e)=>setMinRange(e.target.value)} type="number" className="w-full px-3 py-2 text-sm bg-white rounded-lg border not-focus:border-app-border" name="minRange" placeholder="Min" id="minRange" /> 
                        <span className="text-app-text-light">-</span>
                        <input value={maxRange} onChange={(e)=>setMaxRange(e.target.value)} type="number" name="MaxRange"  className="w-full px-3 py-2 text-sm bg-white rounded-lg border not-focus:border-app-border" placeholder="Max" id="minRange" />         
                      </div>
                      <button onClick={()=>applyRange()} className="mt-4 text-center block w-full px-3 py-2 text-sm rounded-md transition-all bg-app-green text-white" >Apply</button>
                    </div>

                  </div>
                </div>

                {/* Products Section */}

                <div className="w-full min-h-120">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="text-2xl font-semibold text-app-green">{category ? category : "All Products"} </h2>
                            <p className="text-sm text-app-text-light mt-0.5">{products.length} products found</p>
                        </div>
                        <div className="relative">
                          <select className="appearance-none pl-3 pr-8 py-2 text-sm bg-white rounded-xl border border-app-border focus:border-app-green outline-none cursor-pointer" value={sortValue} onChange={applySort}>
                            <option value="">Newest</option>
                            <option value="price_asc">Price: Low → High</option>
                            <option value="price_desc">Price: High → Low</option>
                            <option value="rating">Top Rated</option>
                            <option value="name">A → Z</option>
                          </select>
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-app-text-light pointer-events-none" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>
                        </div>
                    </div>
                    {loading ? <div className="w-full h-full flex justify-center items-center">
                        <Loader2Icon className="animate animate-spin size-8 -translate-y-15 md:-translate-y-30"></Loader2Icon>
                    </div> :

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          {products.map((product)=><ProductCard key={product.id} product={product}></ProductCard>)}
                      </div>
                      
                    }
                </div>
            </div>
        </div>
    </div>
  )
}

export default Products
