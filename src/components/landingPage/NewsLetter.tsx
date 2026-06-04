"use client";

import { Mail } from "lucide-react";

export default function NewsletterSection() {
  return (
    <div className="bg-[#2563eb] text-white py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 tracking-tight">
          Exclusive Deals, Straight to Your Inbox!
        </h2>

        <p className="text-blue-100 mb-8 md:mb-10 max-w-2xl mx-auto text-base md:text-lg">
          Be the first to know! Subscribe for exclusive updates, tips, and offers
          delivered straight to your inbox.
        </p>

        {/* ─── FORM ──────────────────────────────────────────────── */}
        <form className="max-w-xl mx-auto flex flex-col sm:flex-row items-center ">
          {/* Input wrapper */}
          <div className="relative flex-1 w-full sm:w-auto">
            <input
              type="email"
              placeholder="Enter your email"
              required
              className="
                w-full px-5 sm:px-6 py-4 pl-11 sm:pl-12
                bg-white text-gray-900 placeholder-gray-500
                 rounded-lg md:rounded-l-full  border border-transparent
                focus:outline-none focus:ring-2 focus:ring-white/30
                shadow-inner text-base
              "
            />
            <Mail
              className="absolute left-4 sm:left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
            />
          </div>

          {/* Button – exact design match */}
          <button
            type="submit"
            className="
              w-full sm:w-auto
              bg-[#5785e9] text-white
              font-semibold text-base md:text-lg
              px-8 sm:px-10 py-4
              rounded-full sm:rounded-l-none sm:rounded-r-full
              hover:bg-[#1d4ed8] active:bg-[#1e40af]
              transition-all duration-200
              shadow-lg hover:shadow-xl
              whitespace-nowrap
              mt-3 sm:mt-0
            "
          >
            Subscribe
          </button>
        </form>

        <p className="text-blue-100/80 text-sm mt-6 md:mt-8">
          We respect your privacy • Unsubscribe anytime
        </p>
      </div>
    </div>
  );
}
