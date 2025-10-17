import AboutExperience from "./components/AboutExperience";
import { CustomerFeedback } from "./components/CustomerFeedback";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import PackageServices from "./components/PackageServices";
import ServiceSection from "./components/ServiceSection";



export default function Home() {
  return (
    <div className="min-h-screen w-full">
      <Hero />
      <ServiceSection />
      <AboutExperience />
      <PackageServices />
      <CustomerFeedback />
      <Footer />
    </div>
  );
}
