import { SiFacebook, SiInstagram, SiX } from "@icons-pack/react-simple-icons"
import { PersonCycling } from "lucide-react"
import { Link } from "react-router-dom"

const Footer = () => {
  return (
    <div className="bg-app-green text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
              <Link to="/" className="flex gap-2 mb-4"><PersonCycling /><span className="text-xl font-semibold">InstantMart</span></Link>
              <p className="text-sm text-white/70 mb-4">Bringing fresh, organic groceries straight from local farms to your doorstep. Nourish your home with Earth's finest.</p>
              <div className="flex gap-3">
                <Link to="/" className="size-9 rounded-lg bg-white/10 flex-center hover:bg-white/2"><SiFacebook size={15}></SiFacebook></Link>
                <Link to="/" className="size-9 rounded-lg bg-white/10 flex-center hover:bg-white/2"><SiInstagram size={15}></SiInstagram></Link>
                <Link to="/" className="size-9 rounded-lg bg-white/10 flex-center hover:bg-white/2"><SiX size={14}></SiX></Link>
                

              </div>
          </div>

         <div><h3 className="text-sm font-semibold uppercase mb-4">Quick Links</h3><ul className="space-y-2.5"><li><Link className="text-sm text-white/70 hover:text-white" to="/products" data-discover="true">All Products</Link></li><li><Link className="text-sm text-white/70 hover:text-white" to="/deals" data-discover="true">Flash Deals</Link></li><li><Link className="text-sm text-white/70 hover:text-white" to="/orders" data-discover="true">Track Order</Link></li><li><Link className="text-sm text-white/70 hover:text-white" to="/delivery" data-discover="true">Delivery Partner</Link></li></ul></div>

         <div><h3 className="text-sm font-semibold uppercase mb-4">Customer Service</h3><ul className="space-y-2.5"><li><a className="text-sm text-white/70 hover:text-white" href="/" data-discover="true">My Account</a></li><li><a className="text-sm text-white/70 hover:text-white" href="/" data-discover="true">Order History</a></li><li><a className="text-sm text-white/70 hover:text-white" href="/" data-discover="true">Addresses</a></li><li><a href="#" className="text-sm text-white/70 hover:text-white">Help Center</a></li></ul></div>

          <div><h3 className="text-sm font-semibold uppercase mb-4">Contact Us</h3><ul className="space-y-3"><li className="flex gap-3 text-sm text-white/70"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin size-4 text-white" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>Bilaspur, Chattisgarh, India.</li><li className="flex gap-3 text-sm text-white/70"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone size-4 text-white" aria-hidden="true"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"></path></svg> +91 9109721890</li><li className="flex gap-3 text-sm text-white/70"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail size-4 text-white" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path><rect x="2" y="4" width="20" height="16" rx="2"></rect></svg> codefusioninfotech@gamil.com</li></ul></div>

        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4"><p className="text-xs text-white/50">© 2026 Code Fusion Infotech. All rights reserved.</p><div className="flex gap-4"><a href="#" className="text-xs text-white/50 hover:text-white/70">Privacy Policy</a><a href="#" className="text-xs text-white/50 hover:text-white/70">Terms of Service</a></div></div>

      </div>

    </div>
  )
}

export default Footer
