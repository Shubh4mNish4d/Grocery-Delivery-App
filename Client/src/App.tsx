import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Applayout from "./pages/Applayout"
import { Toaster } from "react-hot-toast"
import Products from "./pages/Products"
import Deals from "./pages/Deals"
import Login from "./pages/Login"
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { initializeAuth } from "./store/userSlice"
import type { AppDispatch, RootState } from "./store/store"
import { Loader2Icon } from "lucide-react"
import ProductPage from "./pages/ProductPage"
import AdminLayout from "./pages/AdminLayout"
import AdminDashboard from "./pages/AdminDashboard"
import AdminProducts from "./pages/AdminProducts"
import AdminCreateProducts from "./pages/AdminCreateProducts"
import AdminOrders from "./pages/AdminOrders"
import AdminDeliveryPartner from "./pages/AdminDeliveryPartner"

function App() {
const dispatch = useDispatch<AppDispatch>()
 const {loading} =  useSelector((state:RootState)=>state.auth);

  useEffect(()=>{
    dispatch(initializeAuth());
  },[]);

  if(loading) return <div className="w-full h-dvh grid place-items-center"><Loader2Icon className="size-10 animate animate-spin"></Loader2Icon></div>

  return (
    <>
    <Toaster></Toaster>
      <Routes>
        <Route path="/login" element={<Login isSignin={false}></Login>}></Route>
        <Route path="/signin"  element={<Login isSignin={true}></Login>}></Route>
        <Route path="/" element = {<Applayout></Applayout>}>
            <Route index element= {<Home></Home>}></Route>
            <Route path="/products" element= {<Products></Products>}></Route>
            <Route path ="/deals" element= {<Deals></Deals>}></Route>
            <Route path ="/products/:id" element= {<ProductPage></ProductPage>}></Route>
        </Route>
        <Route path="/admin" element={<AdminLayout></AdminLayout>} >
          <Route index element={<AdminDashboard></AdminDashboard>}></Route>
          <Route path="products" element={<AdminProducts></AdminProducts>}></Route>
          <Route path="products/new" element={<AdminCreateProducts></AdminCreateProducts>}></Route>
          <Route path="orders" element={<AdminOrders></AdminOrders>}></Route>
          <Route path="delivery-partners" element={<AdminDeliveryPartner></AdminDeliveryPartner>}></Route>
        </Route>
      </Routes>
    </>
  )
}

export default App
