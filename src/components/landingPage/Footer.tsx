"use client";

import {
  Facebook,
  Instagram,
  LinkedinIcon,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube,
} from "lucide-react";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { useGetCategoriesQuery } from "@/redux/api/category/categoryApi";

const Footer = () => {
  const { data: categoriesResponse } = useGetCategoriesQuery();
  
  const categories = useMemo(() => {
    const rawCategories = categoriesResponse?.data?.filter(cat => cat.isActive) || [];
    if (rawCategories.length === 0) return [];

    const sorted = [...rawCategories];
    
    const oxygenIndex = sorted.findIndex(c => c.name.toLowerCase() === "oxygen concentrators");
    const aiIndex = sorted.findIndex(c => c.name.toLowerCase() === "ai-powered devices");

    if (oxygenIndex !== -1 && aiIndex !== -1) {
      const oxygen = sorted[oxygenIndex];
      const ai = sorted[aiIndex];
      
      // Remove them from their original positions
      const filtered = sorted.filter((_, i) => i !== oxygenIndex && i !== aiIndex);
      
      // Position Oxygen at 0 and AI at 2 to align vertically in 2-column grid
      const result = [oxygen];
      if (filtered.length > 0) {
        result.push(filtered[0]); // Category at index 1
        result.push(ai);          // Category at index 2 (under index 0)
        result.push(...filtered.slice(1));
      } else {
        result.push(ai);
      }
      return result;
    }
    
    return sorted;
  }, [categoriesResponse]);

  return (
    <footer className="bg-[#0f172a] text-gray-300">
      {/* Main Footer Content */}
      <div className="max-w-[1357px] mx-auto px-2 md:px-3 lg:px-0  py-12 lg:py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1 - Brand & Description */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="text-3xl font-bold text-blue-500">
                <Image
                  src="/footer-logo.png"
                  alt="footer-logo"
                  height={40}
                  width={40}
                  style={{ height: 'auto' }}
                />
              </div>
              <h3 className="text-2xl font-semibold text-blue-600">
                E&E Medicals
              </h3>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Your trusted source for quality medical supplies and equipment.
              Serving healthcare professionals since 2012.
            </p>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/shop/ppe"
                  className="hover:text-blue-400 transition-colors text-gray-400"
                >
                  Shop All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/about-us"
                  className="hover:text-blue-400 transition-colors text-gray-400"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact-us"
                  className="hover:text-blue-400 transition-colors text-gray-400"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/testimonials"
                  className="hover:text-blue-400 transition-colors text-gray-400"
                >
                  Testimonials
                </Link>
              </li>
              <li>
                <Link
                  href="/orders"
                  className="hover:text-blue-400 transition-colors text-gray-400"
                >
                  Track Order
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 - Categories */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-5 text-left">
              Categories
            </h4>
            <ul className="grid grid-cols-2 gap-2 text-left">
              {categories.length > 0 ? (
                categories.map((category) => (
                  <li key={category.id}>
                    <Link
                      href={`/shop/ppe?categoryId=${category.id}`}
                      className="hover:text-blue-400 transition-colors text-gray-400 capitalize"
                    >
                      {category.name}
                    </Link>
                  </li>
                ))
              ) : (
                <>
                  <li className="animate-pulse h-4 w-24 bg-gray-800 rounded mb-2"></li>
                  <li className="animate-pulse h-4 w-32 bg-gray-800 rounded mb-2"></li>
                  <li className="animate-pulse h-4 w-28 bg-gray-800 rounded mb-2"></li>
                  <li className="animate-pulse h-4 w-20 bg-gray-800 rounded"></li>
                </>
              )}
            </ul>
          </div>

          {/* Column 4 - Contact Us */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-5">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-blue-400 text-xl">
                  <MapPin />
                </span>
                <span className="text-gray-400">
                  400 Galleria Pkwy Suite 1500,Atlanta,
                  <br />
                  GA 30339
                </span>
              </li>

              <li className="flex justify-start items-start gap-3">
                <span className="text-blue-400 text-xl">
                  <Phone />
                </span>
                <span className="text-gray-400">
                  Tel: 1-800-305-6069
                  <br />
                  Tel: 1-678-385-6106
                  <br />
                  Fax: 1-678-336-8945
                </span>
              </li>
              <li className="flex justify-start items-start gap-3">
                <span className="text-blue-400 text-xl">
                  <Mail />
                </span>
                <div className="flex flex-col gap">
                  <a
                    href="mailto:info@eemedicals.com"
                    className="hover:text-blue-400 transition-colors text-gray-400"
                  >
                    info@eemedicals.com
                  </a>
                  <a
                    href="mailto:sales@eemedicals.com"
                    className="hover:text-blue-400 transition-colors text-gray-400"
                  >
                    sales@eemedicals.com
                  </a>
                </div>
              </li>

            </ul>
          </div>
        </div>

        {/* Social Icons */}
        <div className="flex justify-between items-center gap-6 mt-12">
          <Link href="https://www.bbb.org/us/ga/atlanta/profile/regulatory-compliance-service/e-e-medicals-and-consulting-inc-0443-27404011" target="_blank" rel="noopener noreferrer">
            <Image src="/logos/image-Photoroom (2) 1.svg" alt="footer-logo" width={150} height={150} style={{ height: 'auto' }} />
          </Link>
          <div>
            <div className="flex justify-center gap-6">
              <a
                href="https://x.com/EE_Medicals"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors text-xl"
              >
                <Twitter />
              </a>
              <a
                href="https://www.facebook.com/EEMEDICALS/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors text-xl"
              >
                <Facebook />
              </a>
              <a
                href="https://www.instagram.com/ee_medicalsupply/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors text-xl"
              >
                <Instagram />
              </a>
              <a
                href="https://www.linkedin.com/company/e-e-medicals-and-consulting-llc/?viewAsMember=true"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors text-xl"
              >
                <LinkedinIcon />
              </a>
              <a
                href="https://www.youtube.com/@eemedicalsandconsulting418"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors text-xl"
              >
                <Youtube />
              </a>
              <a
                href="https://www.tiktok.com/@ee_medicals"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors text-xl"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><title>baseline-tiktok</title><path fill="currentColor" d="M16.6 5.82s.51.5 0 0A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6c0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64c0 3.33 2.76 5.7 5.69 5.7c3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48" /></svg>
              </a>
            </div>
          </div>
        </div>



      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 bg-[#0a0f1d] py-6">
        <div className="max-w-[1357px] mx-auto px-3 md:px-6 lg:px-0 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <div>© 2026 Eemedicals. All rights reserved.</div>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link
              href="/privacy-policy"
              className="hover:text-gray-300 transition-colors"
            >
              Privacy Policy
            </Link>
            {/* <Link
              href="/terms-of-service"
              className="hover:text-gray-300 transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="/shipping-policy"
              className="hover:text-gray-300 transition-colors"
            >
              Shipping Policy
            </Link> */}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
