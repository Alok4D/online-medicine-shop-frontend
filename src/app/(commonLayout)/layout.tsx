import Footer from "@/components/landingPage/Footer";
import { LandingHeader } from "@/components/landingPage/LandingHeader";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="">
      <main className="">
        <LandingHeader />
        {children}
        <Footer />
      </main>
    </div>
  );
}
