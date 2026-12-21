import { useEffect, useState } from "react"
import type { Product } from "../../types";
import api from "../api/axios";
import Loading from "../components/Loading";
import ProductCard from "../components/ProductCard";
import toast from "react-hot-toast";


const Deals = () => {

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);


  useEffect(()=>{
    window.scrollTo(0,0);
    api.get("/product/flash-deals").then(({data})=>{
      setProducts(data.products)
    }).catch((err:any)=>{
      toast.error(err.response?.data?.error || err.message || "Fetch products failed!")
    }).finally(()=>{
      setLoading(false)
    })
  },[])


  if(loading) return <div className="w-full h-[86vh]"><Loading></Loading></div>

  return (
    <div className="min-h-screen">
        <div className="bg-linear-to-r from-app-orange to-app-orange-dark text-white py-10"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"><div className="flex-center gap-2 mb-3"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-zap size-6 fill-white" aria-hidden="true"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path></svg><h1 className="text-3xl font-semibold">Flash Deals</h1><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-zap size-6 fill-white" aria-hidden="true"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path></svg></div><p className="text-white/80 max-w-md mx-auto">Limited-time offers on your favorite organic products. Grab them before they're gone!</p></div>
        </div>
          
          
        {products.length <= 0 ? <div className="w-full h-[55vh] flex justify-center items-center font-base text-lg"><p>No porducts found!</p></div> : 

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">

                {products.map((product)=><ProductCard product={product} key={product.id}></ProductCard>)}

              </div>
            </div>
        } 
    </div>
  )
}

export default Deals
