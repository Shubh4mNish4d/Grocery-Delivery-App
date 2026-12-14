import { Outlet } from "react-router-dom"
import Banner from "../components/Banner"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import CartSidebar from "../components/CartSidebar"


const Applayout = () => {
  return (
    <div>
        <Banner></Banner>
        <Navbar></Navbar>
        <main> 
          <Outlet></Outlet>
        </main>
        <Footer></Footer>
        <CartSidebar></CartSidebar>
    </div>
  )
}

export default Applayout
