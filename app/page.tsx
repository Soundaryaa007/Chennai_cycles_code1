import DualBanner from "@/components/DualBanner/page";
import Hero from "@/components/Hero/page";
import OurBestSelling from "@/components/OurBestSelling/page";

import OurNewArrivals from "@/components/OurNewArrivals/page";
import ShopAccessories from "@/components/ShopAccessories/page";
import Shopbycategory from "@/components/Shopbycategory/page";
import ShopComponents from "@/components/ShopComponents/page";


export default function Home() {
  return (
    <div>
      <Hero />
      <Shopbycategory />
      <OurNewArrivals />
      <OurBestSelling/>
      <DualBanner/>
      <ShopAccessories/>
      <ShopComponents/>
    </div>
  );
}
