import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BankruptcyTypes from "@/components/BankruptcyTypes";
import DebtCalculator from "@/components/DebtCalculator";
import ProcessTimeline from "@/components/ProcessTimeline";
import AttorneyBio from "@/components/AttorneyBio";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import ConsultationForm from "@/components/ConsultationForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <BankruptcyTypes />
      <DebtCalculator />
      <ProcessTimeline />
      <AttorneyBio />
      <Testimonials />
      <FAQ />
      <ConsultationForm />
      <Footer />
    </main>
  );
}
