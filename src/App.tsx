import Navbar from "./components/Navbar";
import HeroSection from "./pages/HeroSection";
import ExperienceSection from "./pages/ExperienceSection";
import AchievementsSection from "./pages/AchievementsSection";
import ProjectsSection from "./pages/ProjectsSection";
import ContactSection from "./pages/ContactSection";
import Footer from "./components/Footer";
import "./index.css";

export default function App() {
  return (
    <div className="portfolio-app">
      {/* Global Ambient Glows: fixed background elements that stay smooth across all sections */}
      <div className="ambient-canvas" aria-hidden="true">
        <div className="ambient-sphere ambient-sphere-1" />
        <div className="ambient-sphere ambient-sphere-2" />
        <div className="ambient-sphere ambient-sphere-3" />
      </div>

      <Navbar />
      <main>
        <HeroSection />
        <ExperienceSection />
        <AchievementsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}