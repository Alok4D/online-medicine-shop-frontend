import type { Metadata } from "next";
import PrivacyPolicyPage from "@/components/landingPage/privacyPolicy";

export const metadata: Metadata = {
  title: "E&E Medicals Privacy Policy | Protecting Your Privacy & Security",
  description:
    "Your privacy is a priority at E&E Medicals. Learn how we safeguard your personal information with robust security measures, ensuring confidentiality and trust.",
  keywords: ["privacy policy"],
};

export default function Page() {
  return <PrivacyPolicyPage />;
}
