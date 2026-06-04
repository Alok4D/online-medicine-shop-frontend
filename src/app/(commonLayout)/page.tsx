import type { Metadata } from "next";
import BestsellingProducts from "@/components/landingPage/bestsellingProducts";

export const metadata: Metadata = {
  title:
    "Shop trusted medical supplies for healthcare professionals. Fast delivery, secure payments & affordable pricing from E&E Medicals.",
  description:
    "Shop trusted medical supplies for healthcare professionals. Fast delivery, secure payments & affordable pricing from E&E Medicals.",
  keywords: ["medical supplies"],
};

import MedicalSupplySection from "@/components/landingPage/CategoryIconsBar";
import FeaturedProduct from "@/components/landingPage/featuredProduct";
import HeroMedicalSupplies from "@/components/landingPage/HeroMedicalSupplies";
import LandingPageContent from "@/components/landingPage/LandingPageContent";
import OurBrands from "@/components/landingPage/OurBrands";
import ShopByCategory from "@/components/landingPage/shopByCategory";
import TrustBenefitsBar from "@/components/landingPage/TrustBenefitsBar";
import { FaqSection } from "@/components/shop/FaqSection";
import { NewsletterBar } from "@/components/shop/NewsletterBar";
import { TrustedBySection } from "@/components/shop/TrustedBySection";
import { WhyShopWithUsSection } from "@/components/shop/WhyShopWithUsSection";

export default function Home() {
  return (
    <div className="">
      <HeroMedicalSupplies />
      <MedicalSupplySection />
      <TrustBenefitsBar />
      {/* shop by category */}
      <div className="mt-10 sm:mt-14 max-w-[1357px] w-[95%] mx-auto">
        <ShopByCategory />
      </div>

      {/* featured prodcut  */}
      <div className="mt-10 sm:mt-14 max-w-[1357px] w-[95%] mx-auto">
        <FeaturedProduct />
      </div>

      {/* bestselling products  */}
      <div className="mt-10 sm:mt-14 max-w-[1357px] w-[95%] mx-auto">
        <BestsellingProducts />
      </div>
      {/* <WhyShopWithUs/> */}
      <div className="mt-10 sm:mt-14 max-w-[1357px] w-[95%] mx-auto">
        <WhyShopWithUsSection />
      </div>
      <div className="mt-10 sm:mt-14 max-w-[1357px] w-[95%] mx-auto">
        <TrustedBySection />
      </div>
      <div className="mt-10 sm:mt-14 max-w-[1357px] w-[95%] mx-auto">
        <OurBrands />
      </div>
      <div className="mt-10 sm:mt-14 max-w-[1357px] w-[95%] mx-auto">
        <LandingPageContent />
      </div>
      <div className="mt-6 sm:mt-8 max-w-[1357px] w-[95%] mx-auto">
        <FaqSection />
      </div>
      <div className="mt-10 sm:mt-14">
        <NewsletterBar />
      </div>
    </div>
  );
}
