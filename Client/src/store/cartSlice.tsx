import { createSlice,  } from "@reduxjs/toolkit";
import type { Product } from "../../types";

 const cartSlice = createSlice({
    name: "cart",
    initialState: {
        cart: JSON.parse(localStorage.getItem("CART") ?? "[]"),
        cartOpen:false,
    },
    reducers:{
        setCartOpen : function(state, action){
            state.cartOpen = action.payload;
        },

        addToCart : function(state, action){
            state.cart.push({...action.payload,quantity:1});
            localStorage.setItem("CART", JSON.stringify(state.cart));
        },

        updateItemQty : function(state,action){

            const {id, operator} = action.payload;

            if(operator === "+"){
                state.cart = state.cart.filter((item:Product)=>{
                    if(item.id === id){
                        item["quantity"] += 1;
                    }
                    return item;
                })
            }else if(operator === "-"){
                 state.cart = state.cart.filter((item:Product)=>{
                    if(item.id === id){
                        item["quantity"] -= 1;
                    }
                    return item;
                })
            }
           localStorage.setItem("CART", JSON.stringify(state.cart));
        },

        deleteCart : function(state, action){
            state.cart =  state.cart.filter((item:Product)=>item.id !== action.payload.id);
            localStorage.setItem("CART", JSON.stringify(state.cart));
        }

    }
})


export const {setCartOpen,addToCart,updateItemQty,deleteCart} = cartSlice.actions;
export default cartSlice.reducer;