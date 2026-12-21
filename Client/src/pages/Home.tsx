
import Stats from "../components/HomeFeatures"
import Categories from "../components/Categories"
import HomeProducts from "../components/HomeProducts"
import HomeHero from "../components/HomeHero"
import AppPromotionBanner from "../components/AppPromotionBanner"
import { useLayoutEffect } from "react"


const Home = () => {

  useLayoutEffect(()=>{
    window.scrollTo(0,0);
  },[])

  return (
    <div className="min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:py-10 py-8">
        {/* Hero */}
        <HomeHero></HomeHero>

        {/* stats */}

        <Stats></Stats>

        {/* Categories */}

        <Categories></Categories>

        {/* Products */}

        <HomeProducts></HomeProducts>

        {/* App Promotion Banner */}

        <AppPromotionBanner></AppPromotionBanner>
        
    </div>
  )
}

export default Home
