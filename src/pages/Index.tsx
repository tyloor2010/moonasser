import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Certifications from "@/components/Certifications";
import Projects from "@/components/Projects";
import ModelViewer from "@/components/ModelViewer";
import CryptoDashboard from "@/components/CryptoDashboard";
import GamingAchievements from "@/components/GamingAchievements";
import Timeline from "@/components/Timeline";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
const Index = () => {
  return (
    <div className="relative">
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Certifications />
      <Projects />
      <ModelViewer />
      <CryptoDashboard />
      <GamingAchievements />
      <Timeline />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Blog />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
