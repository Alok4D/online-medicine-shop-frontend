import type { Metadata } from "next";
import ContactPage from "@/components/landingPage/contactUs";

export const metadata: Metadata = {
  title: "Contact E&E Medicals | Reach Our Healthcare Team",
  description:
    "Get in touch with E&E Medicals for medical supplies & support. Call or email our team today for fast assistance and expert guidance.",
  keywords: ["medical supplies"],
};

export default function Home() {
  return (
    <div>
      <ContactPage />
    </div>
  );
}
