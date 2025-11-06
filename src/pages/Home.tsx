import Hero from "@/components/Hero";
import TeamSection from "@/components/TeamSection";
import AlgorithmSteps from "@/components/AlgorithmSteps";
import AlgorithmDetails from "@/components/AlgorithmDetails";

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <AlgorithmSteps />
      <AlgorithmDetails />
      <TeamSection />
      
      {/* Footer */}
      <footer className="border-t border-border/40 mt-12 sm:mt-16 md:mt-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="text-center text-muted-foreground">
            <p className="text-xs sm:text-sm px-4">
              © 2025 CryptoViz Research Project. For educational purposes only.
            </p>
            <p className="text-xs mt-2">
              Built with React, Three.js, and Manim
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
