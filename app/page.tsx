import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Proposition from "@/components/Proposition";
import Houses from "@/components/Houses";
import HowItWorks from "@/components/HowItWorks";
import WhoLivesHere from "@/components/WhoLivesHere";
import Faq from "@/components/Faq";
import RegisterInterest from "@/components/RegisterInterest";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Proposition />
        <Houses />
        <HowItWorks />
        <WhoLivesHere />
        <Faq />
        <RegisterInterest />
      </main>
      <Footer />
    </>
  );
}
