import type { Metadata } from "next";
import AboutPage from "@/components/landingPage/aboutUs";
import React from "react";

export const metadata: Metadata = {
  title: "About E&E Medicals | Trusted Medical Supply Partner",
  description:
    "Discover how E&E Medicals supports healthcare providers with quality medical supplies, excellent service, and competitive pricing since 2010.",
  keywords: ["medical supplies"],
};

const AboutUsPage = () => {
  return (
    <div>
      <AboutPage />
    </div>
  );
};

export default AboutUsPage;
