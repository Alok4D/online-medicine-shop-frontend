
"use client"

import { Truck, Clock, ShieldCheck } from "lucide-react";

export default function TrustBenefitsBar() {
  return (
    <div className="bg-[#2563eb] text-white py-8 px-4 md:py-16">
      <div className="max-w-[1357px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 text-center">

          {/* Free Shipping */}
          <div className="flex flex-col items-center gap-2">
            <div className="bg-white/20 rounded-full p-3">
              <Truck className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Free Shipping</h3>
              <p className="text-blue-100 text-sm mt-1">On orders over $100</p>
            </div>
          </div>

          {/* Fast Delivery */}
          <div className="flex flex-col items-center gap-2">
            <div className="bg-white/20 rounded-full p-3">
              <Clock className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Fast Delivery</h3>
              <p className="text-blue-100 text-sm mt-1">
                2-3 business days shipping
              </p>
            </div>
          </div>

          {/* Secure Payment */}
          <div className="flex flex-col items-center gap-2">
            <div className="bg-white/20 rounded-full p-3">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Secure Payment</h3>
              <p className="text-blue-100 text-sm mt-1">
                Multiple payment options
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}