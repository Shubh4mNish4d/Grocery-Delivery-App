import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice"
import cartReducer from "./cartSlice"

export const store = configureStore({
    
    reducer:{
        auth :userReducer,
        cart :cartReducer
    }
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;