import { useNavigate } from "react-router-dom";
import type { Product } from "../../types";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, setCartOpen, updateItemQty } from "../store/cartSlice";
import type { RootState } from "../store/store";

const ProductCard = ({product}:{product:Product}) => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const {cart} = useSelector((state:RootState)=>state.cart);

    
    function handleToCart(product:Product){
       const findItem =  cart.find((item:Product)=>item.id === product.id);

        if(!findItem){
            dispatch(addToCart(product));
        }
        else if(findItem.quantity < 10){
            dispatch(updateItemQty({id:product.id, operator : "+"}));
        }
    }


  return (
    <div onClick={()=> navigate(`/products/${product.id}`)} key={product.id} className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-md transition-all duration-300 group animate-fade-in cursor-pointer">
        {/* image */}
        <div>   
            <img alt={product.name+" Image"} className="w-full h-full object-cover p-4 group-hover:p-2 transition-all duration-300" src={product.image}/>
        </div>
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <span className="px-2 py-0.5 text-[10px] font-semibold uppercase bg-app-orange text-white rounded-full">{product.discount}% OFF</span>
        </div>

        {/* Contant */}
        <div className="p-3.5 text-zinc-700">
            <h3 className="text-sm leading-snug mb-1.5 line-clamp-2">{product.name}</h3>
            <div className="flex items-center gap-1 mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star size-3 text-app-warning fill-app-warning" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg>
                <span className="text-xs font-medium text-app-text">{product.rating}</span>
                <span className="text-xs text-app-text-light">({product.reviewCount})</span>
            </div>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 truncate">
                    <span className="text-base font-medium">₹{product.price}</span>
                    <span className="text-xs text-app-text-light block">/{product.unit}</span>
                    <span className="text-xs text-app-text-light line-through ml-1.5">₹{product.orignalPrice}</span>
                </div>
                <button onClick={(e)=>{e.stopPropagation(); handleToCart(product); dispatch(setCartOpen(true))}} className="size-7 rounded-full bg-app-orange text-white flex-center shrink-0 hover:bg-app-orange-dark transition-colors active:scale-95">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus size-3.5" aria-hidden="true"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>
                </button>
            </div>
        </div>   
    </div>
  )
}

export default ProductCard
