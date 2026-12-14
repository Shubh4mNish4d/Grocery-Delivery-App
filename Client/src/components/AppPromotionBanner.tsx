import { SiAppstore, SiGoogleplay } from "@icons-pack/react-simple-icons"


const AppPromotionBanner = () => {
  return (
    <div>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 my-14 bg-green-950 rounded-2xl"><div className="flex flex-col md:flex-row items-center justify-between gap-8 xl:px-10"><div className="text-center md:text-left"><h2 className="font-serif text-3xl sm:text-4xl text-white mb-3">Get fresh groceries in minutes</h2><p className="text-white/70 mb-6 max-w-md">Download the InstantMart app for exclusive deals, real-time tracking, and the freshest selection delivered right to your door.</p><div className="flex flex-wrap gap-3 justify-center md:justify-start"><button className="px-6 py-3 bg-white text-green-950 font-semibold rounded-xl hover:bg-orange-100"><SiAppstore className="size-5 mr-2 inline"></SiAppstore> App Store</button><button className="px-6 py-3 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors border border-white/20"> <SiGoogleplay className="size-5 mr-2 inline"></SiGoogleplay> Google Play</button></div></div><img alt="Delivery Truck" className="max-w-60 sm:max-w-120 xl:pr-10" src="./src/assets/grocery-assets/delivery_truck.svg"/></div></section> 
    </div>
  )
}

export default AppPromotionBanner
