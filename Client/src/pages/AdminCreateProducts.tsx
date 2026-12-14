import toast from "react-hot-toast";
import api from "../api/axios";
import React, { useState } from "react";
import { Loader2 } from "lucide-react";

const AdminCreateProducts = () => {

  const [loading, setLoading] = useState<boolean>(false);

  async function submitHandler(event:React.SubmitEvent<HTMLFormElement>){
    setLoading(true);
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    
    try{
      const {data} = await api.post("/product",formData,{});
      toast.success(data.message);
      form.reset();

    }catch(err:any){
      console.dir(err)
      toast.error(err.response.data.message || err.message || "Create product failed!")
    }finally{
      setLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-app-border overflow-hidden"><div className="px-6 py-5 border-b border-app-border flex items-center gap-4"><a className="p-2 bg-zinc-100 hover:bg-zinc-200 text-zinc-500 rounded-lg transition-colors" href="/admin/products" data-discover="true"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-arrow-left size-5" aria-hidden="true"><path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path></svg></a><h2 className="text-xl font-semibold text-zinc-900">New Product</h2></div><form onSubmit={submitHandler} className="p-6 space-y-6"><div className="grid grid-cols-1 md:grid-cols-2 gap-6"><div><label className="block text-sm font-medium text-zinc-700 mb-2">Name</label><input name="name" required className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 focus:border-app-green focus:ring-1 focus:ring-app-green outline-none transition-all" type="text" /></div><div><label className="block text-sm font-medium text-zinc-700 mb-2">Category</label><select name="category" className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 focus:border-app-green focus:ring-1 focus:ring-app-green outline-none transition-all bg-white"><option >Select a category</option><option value="fruits-vegetables">Fruits &amp; Vegetables</option><option value="personal-care">Personal Care</option><option value="pantry-staples">Pantry Staples</option><option value="bakery">Bakery</option><option value="beverages">Beverages</option><option value="meat-seafood">Meat &amp; Seafood</option><option value="snacks">Snacks</option><option value="frozen-foods">Frozen Foods</option><option value="baby-care">Baby Care</option><option value="dairy-eggs">Dairy &amp; Eggs</option></select></div><div><label className="block text-sm font-medium text-zinc-700 mb-2">Price ($)</label><input name="price" required step="0.01" min="0" className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 focus:border-app-green focus:ring-1 focus:ring-app-green outline-none transition-all" type="number" /></div><div><label className="block text-sm font-medium text-zinc-700 mb-2">Original Price ($) - Optional</label><input name="orignalPrice" step="0.01" min="0" className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 focus:border-app-green focus:ring-1 focus:ring-app-green outline-none transition-all" type="number" /></div><div><label className="block text-sm font-medium text-zinc-700 mb-2">Unit</label><input name="unit" required placeholder="e.g., kg, piece, liter" className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 focus:border-app-green focus:ring-1 focus:ring-app-green outline-none transition-all" type="text" /></div><div><label className="block text-sm font-medium text-zinc-700 mb-2">Stock</label><input name="stock" required min="0" className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 focus:border-app-green focus:ring-1 focus:ring-app-green outline-none transition-all" type="number" /></div><div className="md:col-span-2"><label className="block text-sm font-medium text-zinc-700 mb-2">Product Image</label><div className="flex items-center gap-4"><input name="image" accept="image/*" className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 focus:border-app-green outline-none transition-all file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-app-orange file:text-white hover:file:bg-orange-600 cursor-pointer" type="file"/></div></div><div className="md:col-span-2"><label className="block text-sm font-medium text-zinc-700 mb-2">Description</label><textarea name="description" required  className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 focus:border-app-green focus:ring-1 focus:ring-app-green outline-none transition-all resize-none"></textarea></div><div className="flex items-center gap-3"><label htmlFor="isOrganic" className="text-sm font-medium text-zinc-700 cursor-pointer">Organic</label><input name="isOrganic" id="isOrganic" className="size-5 text-app-green rounded border-zinc-300 focus:ring-app-green cursor-pointer" type="checkbox"/></div></div><div className="pt-6 border-t border-app-border flex justify-end"><button disabled={loading} type="submit" className="min-w-36 min-h-10 grid place-items-center bg-app-orange text-white font-medium rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50">{loading ? <Loader2 className="animate animate-spin size-5"/> :"Save Product"}</button></div></form></div>
  )
}

export default AdminCreateProducts;
