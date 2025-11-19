import { Header } from "@/components/Header";
import { AboutSection } from "@/components/AboutSection";
import { GallerySection } from "@/components/GallerySection";
import { NewsSection } from "@/components/NewsSection";
import { FeedbackSection } from "@/components/FeedbackSection";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <AboutSection />
        <GallerySection />
        <NewsSection />
        <FeedbackSection />
      </main>
      <footer className="bg-gradient-to-r from-header-bg to-section-dark py-8 text-center border-t border-border/20">
        <p className="text-primary-foreground/70 text-sm font-medium">
          © 2024 All rights reserved
        </p>
      </footer>
    </div>
  );
};

export default Index;
