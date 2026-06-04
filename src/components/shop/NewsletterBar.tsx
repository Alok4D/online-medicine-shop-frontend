"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export function NewsletterBar({
  className,
  title = "Exclusive Deals, Straight to Your Inbox!",
  helperText = "Be the first to know! Subscribe for exclusive updates, tips, and offers delivered straight to your inbox.",
  buttonText = "Subscribe",
  onSubmit,
  fullBleed = true,
}: {
  className?: string;
  title?: string;
  helperText?: string;
  buttonText?: string;
  onSubmit?: (email: string) => void;
  fullBleed?: boolean;
}) {
  const [email, setEmail] = React.useState("");
  const [isSubscribed, setIsSubscribed] = React.useState(false);

  const content = (
    <section className={cn("bg-[#006CF9] text-white border-black", className)}>
      <div className="max-w-[1357px] w-[95%] mx-auto py-8 sm:py-10">
        <div className="grid gap-4 sm:gap-6 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h3 className="text-base sm:text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-[11px] sm:text-sm text-white/90 max-w-[620px]">
              {helperText}
            </p>
          </div>

          <form
            className="w-full md:w-[520px]"
            onSubmit={(e) => {
              e.preventDefault();

              if (isSubscribed) return;

              const trimmed = email.trim();
              if (!trimmed) return;

              onSubmit?.(trimmed);
              setIsSubscribed(true);
              setEmail("");

              // ✅ TOAST SUCCESS
              toast.success("Subscription successful!", {
                description: "Thank you for joining our newsletter.",
              });
            }}
          >
            <div className="bg-white rounded-full h-11 sm:h-12 flex items-center overflow-hidden">
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                type="email"
                disabled={isSubscribed}
                required
                className="flex-1 h-full px-4 sm:px-5 text-sm text-gray-900 placeholder:text-gray-400 outline-none disabled:opacity-70"
              />

              <div className="h-7 w-px bg-gray-500" />

              <button
                type="submit"
                disabled={isSubscribed}
                className="h-full px-5 sm:px-7 text-sm font-semibold text-[#006CF9] hover:text-[#0058cc] transition-colors disabled:opacity-70"
              >
                {isSubscribed ? "Subscribed ✔" : buttonText}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );

  return fullBleed ? <div>{content}</div> : content;
}
