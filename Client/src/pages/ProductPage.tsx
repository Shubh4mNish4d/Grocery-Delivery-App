import { useEffect, useLayoutEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom"
import api from "../api/axios";
import toast from "react-hot-toast";
import Loading from "../components/Loading";
import type { Product } from "../../types";
import { useDispatch, useSelector } from "react-redux";
import { addToCartWithQty, setCartOpen } from "../store/cartSlice";
import type { RootState } from "../store/store";


const ProductPage = () => {
    const {id}  = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState<boolean>(true);
    const [product, setproduct] = useState<Product | null>(null);
    const dispatch = useDispatch();
    const [qauntity, setQauntity] = useState<number>(1);
    const {cart} = useSelector((state:RootState)=>state.cart);

    useLayoutEffect(()=>{
        window.scrollTo(0,0);
    },[])


    useEffect(()=>{
        api.get(`/product/detials/${id}`).then(({data})=>{
            setproduct(data.product);
        }).catch((err)=>{
            toast.error(err.response.data.error || err.error || "Fetch product data failed" )
        }).finally(()=>{
            setLoading(false)
        })
    },[id])

  


  if(loading) return <div className="w-full h-[85vh]"><Loading></Loading></div>
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div>
            <button onClick={()=>navigate(-1)} className="mb-6 flex items-center gap-1.5 text-sm text-app-text-light hover:text-app-green transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-left size-4" aria-hidden="true"><path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path></svg> Back</button>
        </div>
        <div className="min-h-screen">
            {/* Product */}
            <div className="bg-white/50 rounded-2xl overflow-hidden"><div className="grid md:grid-cols-2 gap-0"><div className="relative flex-center p-8 md:p-12 min-h-80 md:min-h-120"><img alt="Amul Milk 1L" className="max-h-90 w-auto object-contain" src={product?.image}/><div className="absolute top-5 left-5 flex flex-wrap gap-1.5"><span className="px-2.5 py-1 text-xs font-semibold bg-app-orange text-white rounded-full">{product?.discount}% OFF</span></div></div><div className="p-6 md:p-10 flex flex-col justify-center"><span className="text-xs font-medium text-app-text-light tracking-wider mb-2 capitalize">{product?.category}</span><h1 className="text-2xl md:text-3xl font-semibold text-app-green mb-3">{product?.name}</h1><div className="flex items-center gap-2 mb-5"><div className="flex items-center gap-0.5"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star w-4 h-4 text-app-warning fill-app-warning" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star w-4 h-4 text-app-warning fill-app-warning" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star w-4 h-4 text-app-warning fill-app-warning" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star w-4 h-4 text-app-warning fill-app-warning" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star w-4 h-4 text-app-warning fill-app-warning" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg></div><span className="text-sm font-medium">{product?.rating}</span><span className="text-sm text-app-text-light">({product?.reviewCount} reviews)</span></div><div className="flex items-baseline gap-3 mb-5"><span className="text-3xl md:text-4xl font-semibold text-app-green">₹ {product?.price}</span><span className="text-lg text-app-text-light line-through">₹ {product?.orignalPrice}</span></div><p className="text-sm text-app-text-light leading-relaxed mb-6">{product?.description}</p><div className="mb-6"><span className={(product?.stock ?? 0) > 0 ? "text-sm text-app-success font-medium" : "text-sm text-app-error font-medium"}>{(product?.stock ?? 0) > 0 ? `✓ In Stock (${product?.stock} available)` : "Out of stock"}</span></div><div className="flex items-center gap-3"><div className="flex items-center border border-app-border rounded-xl overflow-hidden">
                <button onClick={()=>setQauntity((quantity)=>Math.max(1, quantity - 1))}  className="p-3 hover:bg-app-cream transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-minus w-4 h-4" aria-hidden="true"><path d="M5 12h14"></path></svg></button>

                <span className="px-5 text-sm font-semibold w-12 text-center">{qauntity}</span>

                <button onClick={()=>setQauntity((quantity)=>Math.min(10, quantity + 1))} className="p-3 hover:bg-app-cream transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus w-4 h-4" aria-hidden="true"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg></button></div>

                <button disabled={cart.find((item:Product)=> item.id == product?.id) || (product?.stock ?? 0) < 1} onClick={()=>{if (product) {dispatch(addToCartWithQty({product,qauntity})); dispatch(setCartOpen(true));}}} className={ cart.find((item:Product)=> item.id == product?.id) ?"flex-1 py-3 font-semibold rounded-xl transition-colors flex-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] bg-app-cream text-app-green border border-app-green":"flex-1 py-3 font-semibold rounded-xl transition-colors flex-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] bg-app-orange text-white hover:bg-app-orange-dark"}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shopping-cart w-4 h-4" aria-hidden="true"><circle cx="8" cy="21" r="1"></circle><circle cx="19" cy="21" r="1"></circle><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path></svg>{cart.find((item:Product)=> item.id == product?.id) ? "Added to Cart" : "Add to Cart"}</button></div></div></div></div>
        </div>

        {/* Review */}
        <div>

        </div>

        {/* Related Products */}

        <div>
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-2xl font-semibold text-app-green">Related Products</h2>
                    <p className="text-sm text-app-text-light mt-1">More from pantry staples</p>
                </div>
                <Link className="text-sm font-semibold text-app-orange hover:text-app-orange-dark flex items-center gap-1 transition-colors" to="/products" data-discover="true">View All <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-arrow-right size-4" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 xl:gap-8">
                {/* Cards */}
            </div>
        </div>
      
    </div>
  )
}

export default ProductPage
