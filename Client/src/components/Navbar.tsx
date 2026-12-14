import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import type { AppDispatch, RootState } from "../store/store";
import { useState } from "react";
import { logout } from "../store/userSlice";
import { setCartOpen } from "../store/cartSlice";



const Navbar = () => {
 const {user} =  useSelector((state:RootState)=>state.auth);
 const {cart} = useSelector((state:RootState)=>state.cart)
 const [showDropdown, setshowDropdown] = useState(false);
 const dispatch = useDispatch<AppDispatch>()
 const location = useLocation()


 async function handelLogout(){
     await dispatch(logout())
 }

  return (
      <nav className="bg-white sticky top-0 z-50 border-b border-app-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 gap-4">
            <Link className="flex items-center gap-2 text-[22px] font-medium shrink-0" to="/" data-discover="true">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bike" aria-hidden="true"><circle cx="18.5" cy="17.5" r="3.5"></circle>
            <circle cx="5.5" cy="17.5" r="3.5"></circle>
            <circle cx="15" cy="5" r="1"></circle><path d="M12 17.5V14l-3-3 4-3 2 3h2"></path></svg> InstantMart</Link>
            <div className="w-full flex items-center justify-end gap-4 lg:gap-10">
              <div className="hidden md:flex items-center gap-6 text-sm text-zinc-600">
                  <Link className={location.pathname =="/" ?  "text-app-orange" : ""} to="/" data-discover="true">Home</Link>
                  <Link className={location.pathname =="/products" ?  "text-app-orange" : ""} to="/products" data-discover="true">Products</Link>
                  <Link className={location.pathname =="/deals" ?  "text-app-orange" : ""} to="/deals" data-discover="true">Deals</Link>
                </div>
                <form className="hidden sm:flex flex-1 max-w-sm text-xs sm:text-sm">
                  <div className="relative w-full">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-zinc-500" aria-hidden="true"><path d="m21 21-4.34-4.34"></path><circle cx="11" cy="11" r="8"></circle></svg>
                    <input placeholder="Search for groceries..." className="w-full pl-8 p-2 bg-orange-50 rounded-full ring ring-app-orange/15 focus:ring-app-orange/30" type="text" defaultValue=""/>
                  </div>
                </form>
                      <div className="flex items-center gap-3">
                          <button className="relative p-2 rounded-xl" onClick={()=>dispatch(setCartOpen(true))}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shopping-cart size-5 text-zinc-900" aria-hidden="true"><circle cx="8" cy="21" r="1"></circle><circle cx="19" cy="21" r="1"></circle><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path></svg>
                            <span className="absolute -top-1 -right-1 size-4 bg-app-orange text-white text-[10px] rounded-full flex-center">{cart.length}</span>
                          </button>
                        <div className="relative">
                          <div className="flex-center gap-2">
                            {user ? 
                              <div>
                                  <button onClick={()=>showDropdown ? setshowDropdown(false) : setshowDropdown(true)} className="flex items-center gap-2 p-2"><div className="size-7 rounded-full bg-green-950 text-white flex-center">{user.name?.at(0)?.toUpperCase()}</div><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down size-3 text-zinc-500" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg></button>

                                  {/* Dropdown */}
                                <div>
                                    {showDropdown && <div className="absolute right-0 mt-2.5 w-56 bg-white rounded-xl shadow-lg border border-app-border py-2 z-50 animate-fade-in">
                                      <div className="px-4 py-2 border-b border-app-border">
                                        <p className="text-sm font-medium text-zinc-900">{user.name}</p>
                                        <p className="text-xs text-zinc-500">{user.email}</p>
                                      </div>
                                    <div>
                                        <a className="dropdown-link" href="/orders" data-discover="true"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-package" aria-hidden="true"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"></path><path d="M12 22V12"></path><polyline points="3.29 7 12 12 20.71 7"></polyline><path d="m7.5 4.27 9 5.15"></path></svg> My Orders </a>
                                        <a className="dropdown-link" href="/addresses" data-discover="true"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg> Addresses </a>
                                        <a className="dropdown-link md:hidden" href="/products" data-discover="true"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-right" aria-hidden="true"><path d="M7 7h10v10"></path><path d="M7 17 17 7"></path></svg> Products </a>
                                        <a className="dropdown-link md:hidden" href="/deals" data-discover="true"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-right" aria-hidden="true"><path d="M7 7h10v10"></path><path d="M7 17 17 7"></path></svg> Deals </a>
                                        <Link className="dropdown-link" to="/admin" data-discover="true"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield text-app-orange-dark" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path></svg> <span className="text-app-orange-dark">Admin Panel</span> </Link>
                                        <div className="border-t border-app-border pt-1">
                                            <button onClick={handelLogout} className="flex items-center gap-3 px-4 py-2.5 text-sm text-app-error hover:bg-red-50 w-full transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-log-out" aria-hidden="true"><path d="m16 17 5-5-5-5"></path><path d="M21 12H9"></path><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path></svg> Logout</button>
                                          </div>
                                      </div>
                                    </div>}
                                </div>
                              </div>
                              :
                              <Link className="hidden md:flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-green-950 rounded-full hover:bg-green-950-light transition-colors" to="/login" data-discover="true">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg> Sign In
                              </Link>
                            }

                            {/* SideBar btn */}
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-menu md:hidden" aria-hidden="true"><path d="M4 5h16"></path><path d="M4 12h16"></path><path d="M4 19h16"></path>
                            </svg>
                      </div>
                    </div>
                </div>
              </div>
            </div>
        </nav>
  )
}

export default Navbar
