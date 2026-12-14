import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "../store/store"
import { deleteCart, setCartOpen, updateItemQty } from "../store/cartSlice";
import type { CartProduct } from "../../types";


const CartSidebar = () => {

    const {cartOpen,cart}  = useSelector((state:RootState)=>state.cart);
    const dispatch = useDispatch<AppDispatch>();

    function increaceItemQty(item:CartProduct){
       if(item.quantity<10){
           dispatch(updateItemQty({id:item.id, operator : "+"}))
        }
    }

    function decreaseItemQty(item:CartProduct){
       if(item.quantity>1){
           dispatch(updateItemQty({id:item.id, operator : "-"}))
        }
    }


    const total = cart.reduce((total:number, item:CartProduct)=>total + item.price * item.quantity, 0)


  return (
    <div className={cartOpen ? "initial" : "hidden"}>
        {/* Overlay */}
        <div className="w-full  h-full fixed bg-black/40 z-50 inset-0 transition-opacity" onClick={()=>dispatch(setCartOpen(false))}></div>

        {/* Sidebar */}
        <div className="fixed right-0 top-0 h-screen w-full max-w-md bg-white z-50 shadow-2xl flex flex-col animate-slide-in-right">
            <div className="flex items-center justify-between p-5 border-b border-app-border"><div className="flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shopping-bag size-5" aria-hidden="true"><path d="M16 10a4 4 0 0 1-8 0"></path><path d="M3.103 6.034h17.794"></path><path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"></path></svg><h2 className="text-lg font-medium">Your Cart</h2><span className="px-2 py-0.5 text-xs font-semibold bg-app-cream rounded-full">{cart.length} items</span></div><button  onClick={()=>dispatch(setCartOpen(false))} className="p-2 rounded-xl hover:bg-app-cream transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x size-5" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button></div>


            {/* Cart Products */}

            <div className="overflow-y-scroll p-5 gap-4 flex flex-col flex-1">
              {cart.map((item:CartProduct)=><div key={item.id} className="flex gap-3 bg-app-cream/60 rounded-xl p-3"><img alt="7 Up 1.5L" className="size-16 rounded-lg object-cover shrink-0" src={item.image}/><div className="flex-1 min-w-0"><h4 className="text-sm font-semibold truncate">{item.name}</h4><p className="text-xs text-app-text-light">₹ {item.price} / {item.unit}</p><div className="flex items-center justify-between mt-2"><div className="flex items-center gap-1.5"><button onClick={()=>decreaseItemQty(item)} className="size-7 rounded-lg bg-white border border-app-border flex-center"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-minus size-3" aria-hidden="true"><path d="M5 12h14"></path></svg></button><span className="text-sm font-semibold w-6 text-center"> {item.quantity}</span><button  onClick={()=>increaceItemQty(item)} className="size-7 rounded-lg bg-white border border-app-border flex-center"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus size-3" aria-hidden="true"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg></button></div><div className="flex items-center gap-2"><span className="text-sm font-semibold">₹ {item.price * item.quantity}</span><button onClick={()=>dispatch(deleteCart({id:item.id}))} className="p-1 text-app-text-light hover:text-app-error transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trash2 lucide-trash-2 size-4" aria-hidden="true"><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path><path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg></button></div></div></div></div>)}
            </div>


            <div className="">
              <div className="p-5 border-t border-app-border space-y-3"><div className="flex justify-between text-sm"><span className="text-app-text-light">Subtotal</span><span className="font-medium">₹ {total}</span></div><div className="flex justify-between text-sm"><span className="text-app-text-light">Delivery</span><span className="font-medium"><span className="text-app-success">Free</span></span></div><div className="flex justify-between text-base font-semibold border-t border-app-border pt-3"><span>Total</span><span>₹ {total}</span></div><button className="w-full py-3 bg-app-orange text-white font-semibold rounded-xl hover:bg-app-orange-dark transition-colors flex-center gap-2 active:scale-[0.98]">Proceed to Checkout <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right size-4" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg></button></div>
            </div>
        </div>
    </div>
  ) 
}

export default CartSidebar
