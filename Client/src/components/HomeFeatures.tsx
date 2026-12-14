import { Clock, Leaf, ShieldCheck, Truck } from "lucide-react"

const HomeFeatures = () => {
  return (
    <div className="mt-10">
        <div className=" flex bg-white py-5 border border-app-border/80 rounded-xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
                <div className="flex items-center gap-3 py-3">
                    <div>
                        <div  className="size-10 rounded-lg bg-app-cream flex-center shrink-0"><Truck size={20} /></div>
                    </div>
                    <div>
                        <h6 className="text-sm font-semibold text-app-green">Free Delivery</h6>
                        <p className="text-xs text-app-text-light">Orders over ₹500</p>
                    </div>
                </div>

                <div className="flex items-center gap-3 py-3">
                    <div>
                        <div  className="size-10 rounded-lg bg-app-cream flex-center shrink-0"><Leaf size={20} /></div>
                    </div>
                    <div>
                        <h6 className="text-sm font-semibold text-app-green">100% Organic</h6>
                        <p className="text-xs text-app-text-light">Certified products</p>
                    </div>
                </div>

                <div className="flex items-center gap-3 py-3">
                    <div>
                        <div  className="size-10 rounded-lg bg-app-cream flex-center shrink-0"><Clock size={20} /></div>
                    </div>
                    <div>
                        <h6 className="text-sm font-semibold text-app-green">Same Day</h6>
                        <p className="text-xs text-app-text-light">Express delivery</p>
                    </div>
                </div>

                <div className="flex items-center gap-3 py-3">
                    <div>
                        <div  className="size-10 rounded-lg bg-app-cream flex-center shrink-0"><ShieldCheck size={20} /></div>
                    </div>
                    <div>
                        <h6 className="text-sm font-semibold text-app-green">Secure Pay</h6>
                        <p className="text-xs text-app-text-light">Safe checkout</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default HomeFeatures;
