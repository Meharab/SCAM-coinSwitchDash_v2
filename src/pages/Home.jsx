import { useState } from "react";

import Header from "../components/Header";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Features from "../components/Features";
import CoinSwitchCares from "../components/CoinSwitchCares";
import CryptoTrends from "../components/CryptoTrends";
import SecuritySection from "../components/SecuritySection";
import TrustedSection from "../components/TrustedSection";
import DownloadCTA from "../components/DownloadCTA";
import Footer from "../components/Footer";
import AuthModal from "../components/AuthModal";

const Home = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        setAuthModalOpen={setAuthModalOpen}
      />

      <Hero />
      <Stats />
      <Features />
      <CoinSwitchCares />
      <CryptoTrends />
      <SecuritySection />
      <TrustedSection />
      <DownloadCTA />
      <Footer />

      <AuthModal open={authModalOpen} onOpenChange={setAuthModalOpen} />
    </div>
  );
};

export default Home;
