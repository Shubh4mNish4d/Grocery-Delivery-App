import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import type { Product } from "../../types";
import Loading from "../components/Loading";
import api from "../api/axios";
import toast from "react-hot-toast";


const AdminProducts = () => {

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(()=>{
    try{
        api.get("/product").then(({data})=>{
           setProducts(data.products)
        });    
    }
    catch(err:any){
      toast.error(err.response.data.message || err.message || "Fetch products failed!")
    }finally{
      setLoading(false)
    }
  },[])

  

  if(loading) return <div className="w-full h-[70vh]"><Loading></Loading></div>
  return (
   <div className="bg-white rounded-2xl shadow-sm border border-app-border overflow-hidden">
      <div className="px-6 py-5 border-b border-app-border flex items-center justify-between gap-4 flex-wrap">
        <h2 className="text-xl font-semibold text-zinc-900">Products</h2>
        <Link className="flex items-center gap-2 px-4 py-2 bg-app-green text-white rounded-xl hover:bg-green-950 transition-colors font-medium text-sm" to="/admin/products/new" data-discover="true"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-plus size-4" aria-hidden="true"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg> Add Product</Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-app-cream/50 text-zinc-500 uppercase text-xs font-semibold">
              <tr>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Price</th><th className="px-6 py-4">Stock</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
          </thead>
          <tbody className="divide-y divide-app-border">
            {products.map((product:Product)=><tr key={product.id} className="hover:bg-zinc-50/50 transition-colors">
              <td className="px-6 py-4"><div className="flex items-center gap-3"><img alt="Cheese 200g" className="size-12 rounded-lg object-cover" src={product.image}/><div><p className="font-semibold text-zinc-900">{product.name}</p><p className="text-xs text-zinc-500">{product.category}</p></div></div></td>
              <td className="px-6 py-4 font-medium">₹ {product.price}</td><td className="px-6 py-4"><span className={product.stock > 0 ?  "px-2.5 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700": "px-2.5 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700"}>{product.stock === 0 ? "Out of Stock" : product.stock + " in stock"}</span></td>
              <td className="px-6 py-4 text-right"><div className="flex items-center justify-end gap-2"><a className="p-2 text-zinc-500 hover:text-app-orange bg-zinc-100 hover:bg-orange-50 rounded-lg transition-colors" href="/admin/products/bcd49da6-0b13-43ec-9fdb-ad9f6a9fc64c/edit" data-discover="true"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-square-pen size-4" aria-hidden="true"><path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"></path></svg></a><button title="Mark Out of Stock" className="p-2 text-zinc-500 hover:text-red-600 bg-zinc-100 hover:bg-red-50 rounded-lg transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-x size-4" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button></div></td> 
            </tr>)}
          </tbody>
        </table>
      </div>
      
    </div>
  )
}

export default AdminProducts
