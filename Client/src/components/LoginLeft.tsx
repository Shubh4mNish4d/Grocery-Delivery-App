
const LoginLeft = () => {
  return (
    <div className="w-full h-full relative">
      <img src="../src/assets/grocery-assets/hero_bg.jpeg" alt="" className="z-0 w-full h-full object-cover"/>

      <div className="absolute w-full h-full top-0 left-0 z-5 bg-app-green/90 grid place-items-center">
         <div>
            <h1 className="text-white text-center text-5xl font-semibold mb-5">Welcome back to InstantMart</h1>
            <p className="text-white text-xl text-center font-light">Fresh groceries and organic produce,<br /> delivered to your doorstep.</p>
         </div>
      </div>
      
    </div>
  )
}

export default LoginLeft
