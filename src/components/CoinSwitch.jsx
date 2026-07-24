import React, { useState, useEffect } from "react";
import {
  loginUser,
  registerUser,
  verifyLoginOtp,
  verifyRegisterOtp,
  forgotPasswordApi,
  forgotPasswordVerifyApi,
} from "../api/auth";

import { useNavigate, useParams } from "react-router-dom";
import {
  X,
  ArrowRight,
  Eye,
  EyeOff,
  Users,
  Zap,
  Layers,
  IndianRupee,
  Lock,
  KeyRound,
  ArrowLeft,
  CheckCircle2,
  Download,
} from "lucide-react";

import { Header, Footer } from "./Sharedlayout";

// ════════════════════════════════════════════════════════════════════════════
// REFERRAL LANDING PAGE
// ════════════════════════════════════════════════════════════════════════════
export const ReferralLanding = () => {
  const { code } = useParams();
  const [authModalOpen, setAuthModalOpen] = useState(true);

  return (
    <div className="min-h-screen bg-[#0f1419] text-white">
      <nav className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center px-6 border-b border-[#1c2128] bg-[#0f1419]/95 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#00d4aa] rounded-lg flex items-center justify-center">
            <span className="text-[#0f1419] font-bold text-sm">C</span>
          </div>
          <span className="text-lg font-bold">
            <span className="text-[#00d4aa]">CoinSwitch</span>
            <span className="text-white">Pay</span>
          </span>
        </div>
      </nav>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#00d4aa]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-4 pt-16">
        <div className="w-20 h-20 bg-[#00d4aa]/10 border border-[#00d4aa]/20 rounded-3xl flex items-center justify-center mb-6">
          <Users className="w-10 h-10 text-[#00d4aa]" />
        </div>
        <p className="text-[#8b949e] text-sm uppercase tracking-widest mb-3">
          You've been invited
        </p>
        <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
          Join{" "}
          <span className="bg-gradient-to-r from-[#00d4aa] to-[#00ffcc] bg-clip-text text-transparent">
            CoinSwitchPay
          </span>
        </h1>
        <p className="text-[#8b949e] text-base md:text-lg mb-8 max-w-md">
          India's leading crypto exchange. Sign up with this referral code and
          get exclusive rewards!
        </p>
        <div className="flex items-center gap-3 bg-[#161b22] border border-[#00d4aa]/30 rounded-2xl px-6 py-4 mb-8 shadow-[0_0_30px_rgba(0,212,170,0.1)]">
          <span className="text-[#8b949e] text-sm">Referral Code:</span>
          <span className="font-mono font-black text-2xl text-[#00d4aa] tracking-widest">
            {code}
          </span>
        </div>
        <button
          onClick={() => setAuthModalOpen(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-[#00d4aa] to-[#00c99a] text-[#0f1419] font-bold px-10 py-4 rounded-full text-lg shadow-[0_0_40px_rgba(0,212,170,0.3)] hover:shadow-[0_0_60px_rgba(0,212,170,0.5)] hover:-translate-y-1 transition-all"
        >
          Sign Up & Claim Reward
          <ArrowRight className="w-5 h-5" />
        </button>
        <p className="text-[#8b949e] text-xs mt-4">
          Already have an account?{" "}
          <button
            onClick={() => setAuthModalOpen(true)}
            className="text-[#00d4aa] hover:underline"
          >
            Sign In
          </button>
        </p>
      </div>

      <AuthModal
        open={authModalOpen}
        onOpenChange={setAuthModalOpen}
        initialTab="register"
        prefillReferralCode={code}
        referralCodeLocked={true}
      />
    </div>
  );
};

// ════════════════════════════════════════════════════════════════════════════
// WHY CHOOSE US — Feature Highlights
// ════════════════════════════════════════════════════════════════════════════
const WhyChooseUs = () => {
  const items = [
    {
      icon: "⚡",
      gradient: "from-[#00d4aa] to-[#00ffcc]",
      glow: "rgba(0,212,170,0.25)",
      title: "0% Transaction Fee",
      desc: "Keep every rupee you earn. CoinSwitchPay charges zero fees on all USDT ↔ INR exchanges — no hidden costs, ever.",
      badge: "FREE",
    },
    {
      icon: "🔄",
      gradient: "from-[#3b82f6] to-[#60a5fa]",
      glow: "rgba(59,130,246,0.25)",
      title: "Easy Exchange",
      desc: "Swap USDT to INR or INR to USDT in seconds. Seamless interface, instant execution, zero complexity.",
      badge: "INSTANT",
    },
    {
      icon: "📈",
      gradient: "from-[#a855f7] to-[#c084fc]",
      glow: "rgba(168,85,247,0.25)",
      title: "Market's Best Rates",
      desc: "Boost your returns with the most competitive rates in India. We aggregate across exchanges so you never miss a better price.",
      badge: "BEST RATE",
    },
    {
      icon: "🎧",
      gradient: "from-[#f97316] to-[#fb923c]",
      glow: "rgba(249,115,22,0.25)",
      title: "24/7 Customer Support",
      desc: "Real humans, always available. Get instant help via chat, WhatsApp, or email — day or night, weekends included.",
      badge: "24/7",
    },
    {
      icon: "🎁",
      gradient: "from-[#00d4aa] to-[#00c99a]",
      glow: "rgba(0,212,170,0.25)",
      title: "₹2000 Welcome Bonus",
      desc: "New to CoinSwitchPay? Get a guaranteed ₹2000 INR welcome bonus credited to your wallet on your first exchange.",
      badge: "GUARANTEED",
    },
    {
      icon: "🤝",
      gradient: "from-[#eab308] to-[#facc15]",
      glow: "rgba(234,179,8,0.25)",
      title: "1% Referral Income",
      desc: "Earn 1% on every transaction your referrals make — forever. The more you refer, the more you earn passively.",
      badge: "PASSIVE",
    },
    {
      icon: "👑",
      gradient: "from-[#ef4444] to-[#f97316]",
      glow: "rgba(239,68,68,0.25)",
      title: "3% Agentship Bonus",
      desc: "Unlock our exclusive Agentship Program and earn an extra 3% referral income on every transaction in your network.",
      badge: "EXCLUSIVE",
    },
  ];

  return (
    <section className="py-24 bg-[#0f1419] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#00d4aa]/4 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-bold tracking-[0.2em] text-[#00d4aa] uppercase bg-[#00d4aa]/10 border border-[#00d4aa]/20 rounded-full px-4 py-1.5 mb-4">
            Why CoinSwitchPay
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Everything you need to{" "}
            <span className="bg-gradient-to-r from-[#00d4aa] to-[#00ffcc] bg-clip-text text-transparent">
              grow your money
            </span>
          </h2>
          <p className="text-[#8b949e] text-lg max-w-xl mx-auto">
            From zero fees to guaranteed bonuses — CoinSwitchPay is built for
            every Indian who wants more from their crypto.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {items.map((item, i) => (
            <div
              key={i}
              className="group relative bg-[#161b22] border border-[#30363d] rounded-2xl p-6 hover:border-[#00d4aa]/30 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              style={{
                boxShadow: "0 0 0 rgba(0,0,0,0)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.boxShadow = `0 8px 40px ${item.glow}`)
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.boxShadow = "0 0 0 rgba(0,0,0,0)")
              }
            >
              {/* Badge */}
              <span
                className={`absolute top-4 right-4 text-[9px] font-black tracking-widest px-2 py-0.5 rounded-full bg-gradient-to-r ${item.gradient} text-[#0f1419]`}
              >
                {item.badge}
              </span>

              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-xl mb-4 shadow-lg`}
              >
                {item.icon}
              </div>

              {/* Text */}
              <h3 className="text-white font-bold text-base mb-2">
                {item.title}
              </h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}

          {/* CTA card */}
          <div className="relative bg-gradient-to-br from-[#00d4aa] to-[#00c99a] rounded-2xl p-6 flex flex-col justify-between overflow-hidden">
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/10 rounded-full" />
            <div className="absolute -top-4 -left-4 w-20 h-20 bg-white/5 rounded-full" />
            <div className="relative z-10">
              <h3 className="text-[#0f1419] font-black text-xl mb-2">
                Ready to start?
              </h3>
              <p className="text-[#0f1419]/70 text-sm mb-6">
                Join 1.5 lakh+ Indians already earning with CoinSwitchPay.
              </p>
            </div>
            <a
              href="https://coinswitchpay.in/coin-switch-pay.apk"
              download
              className="relative z-10 flex items-center justify-center gap-2 bg-[#0f1419] text-white font-bold py-3 rounded-full text-sm hover:bg-[#161b22] transition-all"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
              </svg>
              Download on Google Play
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

// ════════════════════════════════════════════════════════════════════════════
// MAIN APP
// ════════════════════════════════════════════════════════════════════════════
const CoinSwitchApp = () => {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  return (
    <div className="min-h-screen bg-[#0f1419] text-white pt-16 lg:pt-20">
      <Header setAuthModalOpen={setAuthModalOpen} />
      <Hero setAuthModalOpen={setAuthModalOpen} />
      <Stats />
      <Features setAuthModalOpen={setAuthModalOpen} />
      {/* <CoinSwitchCares /> */}
      <WhyChooseUs />
      {/* <CryptoTrends /> */}
      <TrustedSection />
      <DownloadCTA />
      <Footer />
      <AuthModal open={authModalOpen} onOpenChange={setAuthModalOpen} />
    </div>
  );
};

// ════════════════════════════════════════════════════════════════════════════
// HERO
// ════════════════════════════════════════════════════════════════════════════
const Hero = ({ setAuthModalOpen }) => {
  const [showStickyDownload, setShowStickyDownload] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowStickyDownload(window.scrollY > 420);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* ── STICKY DOWNLOAD BUTTON (left side, exact same size) ── */}
      <div
        className={`fixed top-20 left-0 right-0 z-40 transition-all duration-500 pointer-events-none ${
          showStickyDownload
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-10"
        }`}
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex justify-start">
            {" "}
            {/* Isse button left side align rahega */}
            <button
              onClick={() => setAuthModalOpen(true)}
              className="pointer-events-auto flex items-center gap-2 bg-gradient-to-r from-[#00d4aa] to-[#00c99a] hover:from-[#00ffcc] hover:to-[#00d4aa] text-[#0f1419] font-bold px-6 py-3 rounded-full text-md shadow-[0_10px_30px_rgba(0,212,170,0.3)] hover:shadow-[0_15px_40px_rgba(0,212,170,0.5)] transition-all hover:-translate-y-1"
            >
              Begin your exchange journey
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* ── STICKY DOWNLOAD BUTTON (BOTTOM RIGHT / MOBILE FRIENDLY) ── */}
      <div
        className={`fixed bottom-6 right-6 z-50 transition-all duration-500 ${
          showStickyDownload
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10 pointer-events-none"
        }`}
      >
        <button
          onClick={() =>
            (window.location.href =
              "https://coinswitchpay.in/coin-switch-pay.apk")
          }
          className="flex items-center gap-2 bg-[#2ebd85] hover:bg-[#32d996] text-[#0f1419] font-bold px-6 py-3 rounded-full text-md shadow-[0_10px_30px_rgba(0,212,170,0.3)] hover:shadow-[0_15px_40px_rgba(0,212,170,0.5)] transition-all"
        >
          Download App
          <Download className="w-5 h-5" />
        </button>
      </div>

      {/* ── HERO SECTION ── */}
      <section className="min-h-screen flex items-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-3/5 h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00d4aa] rounded-full blur-[150px]" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <h1 className="max-w-2xl text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-[1.2] mb-4 md:mb-6">
                India's Leading <br />
                <span className="uppercase">USDT</span> to{" "}
                <span className="uppercase">INR</span> Exchange
                <br />
                <span className="bg-gradient-to-r from-[#00d4aa] to-[#00ffcc] bg-clip-text text-transparent">
                  With 1.5 Lakh+ Users
                </span>
              </h1>

              <p className="text-lg md:text-xl text-[#8b949e] mb-8">
                Begin your crypto exchange journey today
              </p>

              {/* CTA + Download */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <button
                  onClick={() => setAuthModalOpen(true)}
                  className="flex items-center gap-2 bg-gradient-to-r from-[#00d4aa] to-[#00c99a] hover:from-[#00ffcc] hover:to-[#00d4aa] text-[#0f1419] font-bold px-8 py-4 rounded-full text-lg shadow-[0_0_40px_rgba(0,212,170,0.3)] hover:shadow-[0_0_60px_rgba(0,212,170,0.5)] transition-all hover:-translate-y-1"
                >
                  Begin your exchange journey
                  <ArrowRight className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-3">
                  <span className="text-[#8b949e] text-sm">Download App</span>

                  <button className="w-10 h-10 rounded-full bg-[#1c2128] flex items-center justify-center hover:bg-[#2d333b] transition-colors">
                    <svg
                      className="w-5 h-5 text-white"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Phone Mockup */}
            <div className="relative flex flex-col items-center gap-6 w-full max-w-[400px]">
              {/* Phone Mockup Container */}
              <div className="w-[280px] md:w-[320px] lg:w-[380px] h-auto aspect-[9/19] relative">
                <div className="w-full h-full ">
                  <img
                    src="/image/apk-12.jpeg"
                    alt="App Preview"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Download Button - Styled exactly like the image */}
              <button
                onClick={() =>
                  (window.location.href =
                    "https://coinswitchpay.in/coin-switch-pay.apk")
                }
                className="w-full bg-[#2ebd85] hover:bg-[#32d996] text-[#0f1419] font-bold py-5 rounded-2xl text-xl transition-all active:scale-95 shadow-lg"
              >
                Download App Now
              </button>

              {/* Background Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#00d4aa]/10 rounded-full blur-[100px] -z-10" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

// ════════════════════════════════════════════════════════════════════════════
// STATS
// ════════════════════════════════════════════════════════════════════════════
const Stats = () => {
  const cryptoIcons = [
    { symbol: "₿", color: "#f97316" },
    { symbol: "◇", color: "#3b82f6" },
    { symbol: "🦊", color: "#fb923c" },
    { symbol: "⬡", color: "#2563eb" },
    { symbol: "⊞", color: "#10b981" },
    { symbol: "◎", color: "#a855f7" },
    { symbol: "✴", color: "#9ca3af" },
    { symbol: "△", color: "#ef4444" },
    { symbol: "◉", color: "#9333ea" },
    { symbol: "◈", color: "#60a5fa" },
    { symbol: "K", color: "#dc2626" },
    { symbol: "Ξ", color: "#6366f1" },
    { symbol: "◆", color: "#3b82f6" },
    { symbol: "D", color: "#60a5fa" },
    { symbol: "C", color: "#1d4ed8" },
    { symbol: "⬢", color: "#ec4899" },
    { symbol: "∞", color: "#c084fc" },
    { symbol: "S", color: "#06b6d4" },
    { symbol: "✦", color: "#14b8a6" },
    { symbol: "+", color: "#22d3ee" },
  ];
  return (
    <section className="py-24 bg-[#161b22] relative overflow-hidden min-h-[500px]">
      <div className="absolute right-0 top-0 h-full w-1/2 overflow-hidden pointer-events-none hidden lg:block">
        <div className="grid grid-cols-5 gap-6 p-8">
          {cryptoIcons.map((c, i) => (
            <div
              key={i}
              className="w-16 h-16 rounded-full flex items-center justify-center bg-[#1c2128]/50 border border-[#30363d]/30"
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white text-lg font-bold"
                style={{ backgroundColor: c.color }}
              >
                {c.symbol}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-xl">
          <p className="text-[#8b949e] text-lg mb-4">
            So far on CoinSwitchPay,
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-[#00d4aa] to-[#00ffcc] bg-clip-text text-transparent leading-tight">
            ₹ 600 Cr+
            <br />
            daily exchange volume
          </h2>
        </div>
      </div>
    </section>
  );
};

// ════════════════════════════════════════════════════════════════════════════
// FEATURES
// ════════════════════════════════════════════════════════════════════════════
const Features = ({ setAuthModalOpen }) => {
  const navigate = useNavigate();

  const handleBoostClick = () => {
    const token = localStorage.getItem("token");

    if (token) {
      // already logged in
      navigate("/dashboard");
    } else {
      // open login modal
      setAuthModalOpen(true);
    }
  };

  return (
    <section className="pt-12 pb-6 md:py-20 bg-[#0f1419] text-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header & Logo */}
        <div className="flex flex-col items-center mb-10 md:mb-12">
          <div className="flex items-center gap-2 mb-4 md:mb-6">
            <div className="w-8 h-8 bg-[#00d4aa] rounded-lg flex items-center justify-center overflow-hidden">
              <img
                src="/image/logo.png"
                alt="logo"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xl font-medium text-[#00d4aa]">
              coinswitchpay
            </span>
          </div>
          <h2 className="text-2xl md:text-4xl font-bold text-center px-2">
            A game-changing, advanced exchange platform
          </h2>
        </div>

        {/* Feature Icons */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-12 md:mb-16 max-w-6xl mx-auto">
          {[
            {
              icon: Zap,
              title: "Highest Profit",
              desc: "Earn 5 - 10% guaranteed profit on every transaction.",
            },
            {
              icon: Layers,
              title: "USDT Exchange",
              desc: "Start your USDT exchange journey and get the best rate in the market.",
            },
            {
              icon: IndianRupee,
              title: "INR Exchange",
              desc: "Start your INR exchange journey and get the highest commission in the market.",
            },
            {
              icon: Users,
              title: "P2P Exchange",
              desc: "Start a safe and secure P2P trading journey with our escrow system.",
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex flex-col items-center text-center gap-2 md:gap-3 group"
            >
              <div className="p-4 bg-[#1a1f26] rounded-2xl transition-colors group-hover:bg-[#242b35]">
                <Icon
                  className="w-7 h-7 md:w-8 md:h-8 text-[#00d4aa]"
                  strokeWidth={1.5}
                />
              </div>
              <span className="text-base md:text-lg font-semibold">
                {title}
              </span>
              <p className="text-[#8b949e] text-xs md:text-sm leading-relaxed max-w-[250px] md:max-w-none">
                {desc}
              </p>
            </div>
          ))}
        </div>

        {/* Action & Preview */}
        <div className="text-center mb-10 md:mb-16">
          <button
            onClick={handleBoostClick}
            className="w-full md:w-auto bg-gradient-to-r from-[#00d4aa] to-[#00c99a] text-[#0f1419] font-bold px-8 md:px-12 py-4 rounded-full text-base md:text-lg shadow-[0_0_40px_rgba(0,212,170,0.2)] hover:-translate-y-1 transition-all"
          >
            Boost Your USDT Returns Now
          </button>
        </div>

        {/* Preview Image Container - Tightened margin for mobile */}
        <div className="relative max-w-5xl mx-auto mb-0">
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-[#30363d] bg-[#161b22]">
            <img
              src="/image/web2.jpg"
              alt="Platform Preview"
              className="w-full h-auto object-cover opacity-90"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

// ════════════════════════════════════════════════════════════════════════════
// TRUSTED
// ════════════════════════════════════════════════════════════════════════════
const TrustedSection = () => (
  <section className="py-20 bg-[#0f1419] overflow-hidden">
    <div className="container mx-auto px-4 lg:px-8">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
        Trusted by{" "}
        <span className="bg-gradient-to-r from-[#00d4aa] to-[#00ffcc] bg-clip-text text-transparent">
          1.5 Lakh + users
        </span>{" "}
        Indians
      </h2>
      <div className="relative flex justify-center items-end gap-4 md:gap-8">
        <div className="hidden md:block transform -rotate-6 translate-y-8">
          <div className="w-48 lg:w-64 h-80 lg:h-96 ">
            <img
              src="/image/apk-11.jpeg"
              alt="Left Preview"
              className="w-full h-full object-fill"
            />
          </div>
        </div>
        <div className="z-10">
          <div className="w-56 md:w-72 lg:w-80 h-96 md:h-[28rem] lg:h-[32rem] ">
            <img
              src="/image/apk-11.jpeg"
              alt="Center Preview"
              className="w-full h-full object-fill"
            />
          </div>
        </div>
        <div className="hidden md:block transform rotate-6 translate-y-8">
          <div className="w-48 lg:w-64 h-80 lg:h-96 ">
            <img
              src="/image/apk-11.jpeg"
              alt="Right Preview"
              className="w-full h-full object-fill"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
);

// ════════════════════════════════════════════════════════════════════════════
// DOWNLOAD CTA
// ════════════════════════════════════════════════════════════════════════════
const DownloadCTA = () => (
  <section className="py-16 bg-[#00d4aa]">
    <div className="container mx-auto px-4 lg:px-8 text-center">
      <h2 className="text-2xl md:text-3xl font-bold text-[#0f1419] mb-8">
        Download the
        <br />
        CoinSwitchPay app today
      </h2>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a
          href="https://coinswitchpay.in/coin-switch-pay.apk"
          download
          className="inline-flex items-center gap-3 bg-[#0f1419] text-white px-6 py-3 rounded-xl hover:opacity-90 transition-opacity"
        >
          <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
          </svg>
          <div className="text-left">
            <div className="text-xs">GET IT ON</div>
            <div className="text-lg font-semibold">Google Play</div>
          </div>
        </a>
      </div>
    </div>
  </section>
);

// ════════════════════════════════════════════════════════════════════════════
// HELPERS
// ════════════════════════════════════════════════════════════════════════════
const blockNonDigit = (e) => {
  const allowed = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab"];
  if (!/^\d$/.test(e.key) && !allowed.includes(e.key)) e.preventDefault();
};

// ════════════════════════════════════════════════════════════════════════════
// PASSWORD INPUT COMPONENT
// ════════════════════════════════════════════════════════════════════════════
const PasswordInput = ({
  name,
  placeholder,
  value,
  show,
  setShow,
  error,
  onChange,
  inputMode,
  onKeyDown,
  maxLength,
}) => (
  <div className="w-full">
    <div className="relative">
      <input
        type={show ? "text" : "password"}
        name={name}
        value={value}
        onChange={onChange}
        onKeyDown={onKeyDown}
        inputMode={inputMode || "text"}
        maxLength={maxLength}
        placeholder={placeholder}
        className={`w-full h-12 px-4 pr-10 bg-[#161b22] border ${error ? "border-red-500" : "border-[#30363d]"} rounded-lg text-white outline-none focus:border-[#00d4aa]`}
      />
      <button
        type="button"
        onClick={() => setShow((prev) => !prev)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8b949e]"
      >
        {show ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
);

// ════════════════════════════════════════════════════════════════════════════
// AUTH MODAL COMPONENT — with Forgot Password flow
// ════════════════════════════════════════════════════════════════════════════
const AuthModal = ({
  open,
  onOpenChange,
  initialTab = "login",
  prefillReferralCode = "",
  referralCodeLocked = false,
}) => {
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(initialTab === "login");
  // step: "form" | "otp" | "forgot_email" | "forgot_otp" | "forgot_success"
  const [step, setStep] = useState("form");
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    transactionPin: "",
    password: "",
    confirmPassword: "",
    refByCode: prefillReferralCode,
  });
  const [errors, setErrors] = useState({});
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [token, setToken] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showTransactionPin, setShowTransactionPin] = useState(false);

  // ── Forgot Password state ──
  const [fpEmail, setFpEmail] = useState("");
  const [fpEmailError, setFpEmailError] = useState("");
  const [fpToken, setFpToken] = useState("");
  const [fpOtp, setFpOtp] = useState(["", "", "", "", "", ""]);
  const [fpNewPassword, setFpNewPassword] = useState("");
  const [fpConfirmPassword, setFpConfirmPassword] = useState("");
  const [fpShowNew, setFpShowNew] = useState(false);
  const [fpShowConfirm, setFpShowConfirm] = useState(false);
  const [fpErrors, setFpErrors] = useState({});

  useEffect(() => {
    if (open) {
      setIsLogin(initialTab === "login");
      setFormData((prev) => ({
        ...prev,
        refByCode: prefillReferralCode || prev.refByCode,
      }));
    }
  }, [open, initialTab, prefillReferralCode]);

  if (!open) return null;

  // ── INPUT CHANGE ────────────────────────────────────────────────────────
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === "refByCode" && referralCodeLocked) return;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // ── VALIDATION ──────────────────────────────────────────────────────────
  const validateForm = () => {
    const newErrors = {};
    if (!isLogin) {
      if (!formData.name.trim()) newErrors.name = "Name is required";
      else if (formData.name.trim().length < 3)
        newErrors.name = "Name must be at least 3 characters";
    }
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@gmail\.com$/.test(formData.email))
      newErrors.email = "Only @gmail.com emails are allowed";
    if (!isLogin) {
      if (!formData.mobile.trim())
        newErrors.mobile = "WhatsApp Number is required";
      else if (!/^\d{10}$/.test(formData.mobile))
        newErrors.mobile = "Enter a valid 10-digit WhatsApp Number";
    }
    if (!isLogin) {
      if (!formData.transactionPin)
        newErrors.transactionPin = "Transaction PIN is required";
      else if (!/^\d{6}$/.test(formData.transactionPin))
        newErrors.transactionPin = "PIN must be exactly 6 digits";
    }
    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 6)
      newErrors.password = "Minimum 6 characters required";
    if (!isLogin) {
      if (!formData.confirmPassword)
        newErrors.confirmPassword = "Confirm your password";
      else if (formData.password !== formData.confirmPassword)
        newErrors.confirmPassword = "Passwords do not match";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ── SUBMIT LOGIN/REGISTER ──────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);
    try {
      const res = isLogin
        ? await loginUser({
            loginType: formData.email,
            password: formData.password,
          })
        : await registerUser({
            name: formData.name,
            email: formData.email,
            mobile: `+91-${formData.mobile}`,
            transactionPin: formData.transactionPin,
            refByCode: formData.refByCode,
            password: formData.password,
            confirmPassword: formData.confirmPassword,
            deviceId: null,
          });
      setToken(res.data.data.token);
      setStep("otp");
    } catch (err) {
    } finally {
      setLoading(false);
    }
  };

  // ── VERIFY LOGIN/REGISTER OTP ──────────────────────────────────────────
  const handleVerifyOtp = async () => {
    const otpString = otp.join("");
    if (otpString.length !== 6) {
      alert("Please enter complete 6-digit OTP");
      return;
    }
    setLoading(true);
    try {
      const response = isLogin
        ? await verifyLoginOtp({ token, otp: otpString })
        : await verifyRegisterOtp({ token, otp: otpString });
      onOpenChange(false);
      const authToken = response?.data?.data?.token;
      localStorage.setItem("token", authToken);
      sessionStorage.setItem("token", authToken);
      setStep("form");
      setOtp(["", "", "", "", "", ""]);
      setIsLogin(true);
      setFormData({
        name: "",
        email: "",
        mobile: "",
        transactionPin: "",
        password: "",
        confirmPassword: "",
        refByCode: "",
      });
      navigate("/dashboard");
    } catch (err) {
    } finally {
      setLoading(false);
    }
  };

  // ── TOGGLE LOGIN / REGISTER ─────────────────────────────────────────────
  const toggleForm = () => {
    setIsLogin((prev) => !prev);
    setErrors({});
    setFormData({
      name: "",
      email: "",
      mobile: "",
      transactionPin: "",
      password: "",
      confirmPassword: "",
      refByCode: prefillReferralCode,
    });
  };

  // ── OTP HELPERS ────────────────────────────────────────────────────────
  const handleOtpChange = (
    index,
    value,
    otpArr,
    setOtpArr,
    idPrefix = "otp",
  ) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otpArr];
    newOtp[index] = value.slice(-1);
    setOtpArr(newOtp);
    if (value && index < 5) {
      const nextInput = document.getElementById(`${idPrefix}-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };
  const handleOtpKeyDown = (index, e, otpArr, idPrefix = "otp") => {
    if (e.key === "Backspace" && !otpArr[index] && index > 0) {
      const prevInput = document.getElementById(`${idPrefix}-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };
  const handleOtpPaste = (e, setOtpArr) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    if (!/^\d+$/.test(pastedData)) return;
    setOtpArr(pastedData.split("").concat(Array(6).fill("")).slice(0, 6));
  };

  // ════════════════════════════════════════
  // FORGOT PASSWORD HANDLERS
  // ════════════════════════════════════════

  // Step 1 — Send OTP to email
  const handleForgotPasswordSend = async () => {
    if (!fpEmail.trim()) {
      setFpEmailError("Email is required");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fpEmail)) {
      setFpEmailError("Enter a valid email address");
      return;
    }
    setFpEmailError("");
    setLoading(true);
    try {
      const res = await forgotPasswordApi({ loginType: fpEmail });
      setFpToken(res.data.data.token);
      setStep("forgot_otp");
    } catch (err) {
      setFpEmailError(err.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  // Step 2 — Verify OTP + new password
  const handleForgotPasswordVerify = async () => {
    const otpString = fpOtp.join("");
    const newErrors = {};
    if (otpString.length !== 6) {
      newErrors.otp = "Enter complete 6-digit OTP";
    }
    if (!fpNewPassword) {
      newErrors.newPassword = "New password is required";
    } else if (fpNewPassword.length < 6) {
      newErrors.newPassword = "Minimum 6 characters";
    }
    if (!fpConfirmPassword) {
      newErrors.confirmPassword = "Confirm your password";
    } else if (fpNewPassword !== fpConfirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    if (Object.keys(newErrors).length > 0) {
      setFpErrors(newErrors);
      return;
    }
    setFpErrors({});
    setLoading(true);
    try {
      await forgotPasswordVerifyApi({
        token: fpToken,
        otp: otpString,
        newPassword: fpNewPassword,
        confirmPassword: fpConfirmPassword,
      });
      setStep("forgot_success");
    } catch (err) {
      setFpErrors({
        otp: err.response?.data?.message || "Verification failed",
      });
    } finally {
      setLoading(false);
    }
  };

  // Reset forgot password state and go back to login
  const resetForgotPassword = () => {
    setFpEmail("");
    setFpEmailError("");
    setFpToken("");
    setFpOtp(["", "", "", "", "", ""]);
    setFpNewPassword("");
    setFpConfirmPassword("");
    setFpShowNew(false);
    setFpShowConfirm(false);
    setFpErrors({});
    setStep("form");
    setIsLogin(true);
  };

  // ── LOCKED REFERRAL CODE FIELD — plain render fn, NOT a component ──────
  const renderReferralCodeField = (className = "") => (
    <div className={className}>
      <div className="relative">
        <input
          name="refByCode"
          value={formData.refByCode}
          onChange={handleInputChange}
          readOnly={referralCodeLocked}
          placeholder={referralCodeLocked ? "" : "Referral Code"}
          className={`w-full h-11 px-4 rounded-xl text-sm outline-none transition-all
            ${
              referralCodeLocked
                ? "bg-[#00d4aa]/10 border border-[#00d4aa]/40 text-[#00d4aa] font-mono font-bold tracking-widest cursor-not-allowed"
                : "bg-[#161b22] border border-[#30363d] text-white focus:border-[#00d4aa]"
            }`}
        />
        {referralCodeLocked && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <Lock size={13} className="text-[#00d4aa]" />
          </div>
        )}
      </div>
      {referralCodeLocked && (
        <p className="text-[#00d4aa]/70 text-[10px] mt-1 flex items-center gap-1">
          <Lock size={9} /> Referral code applied automatically
        </p>
      )}
    </div>
  );

  // Plain render function (NOT a component) — avoids unmount/remount focus loss
  const renderOtpInputRow = (otpArr, setOtpArr, idPrefix = "otp", error) => (
    <div>
      <div
        className="flex gap-2 justify-center"
        onPaste={(e) => handleOtpPaste(e, setOtpArr)}
      >
        {otpArr.map((digit, index) => (
          <input
            key={index}
            id={`${idPrefix}-${index}`}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) =>
              handleOtpChange(
                index,
                e.target.value,
                otpArr,
                setOtpArr,
                idPrefix,
              )
            }
            onKeyDown={(e) => handleOtpKeyDown(index, e, otpArr, idPrefix)}
            className="w-12 h-14 md:w-14 md:h-16 text-center text-xl md:text-2xl font-bold rounded-lg bg-[#161b22] border-2 border-[#30363d] text-white outline-none focus:border-[#00d4aa] transition-colors"
          />
        ))}
      </div>
      {error && (
        <p className="text-red-500 text-xs mt-2 text-center">{error}</p>
      )}
    </div>
  );

  // ════════════════════════════════════════════════════════════════════════
  // FORGOT PASSWORD MODAL CONTENT
  // Renders as an overlay on top of the main modal background
  // ════════════════════════════════════════════════════════════════════════
  // Inline JSX (NOT a nested component) — prevents input focus loss on re-render
  const forgotPasswordJSX = (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-[420px] rounded-2xl bg-[#0d1117] border border-[#30363d] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-[#30363d]">
          <button
            onClick={resetForgotPassword}
            className="flex items-center gap-1.5 text-[#00c99a] hover:text-[#00d4aa] transition-colors text-sm"
          >
            <ArrowLeft size={16} />
            Back to Login
          </button>
          <button
            onClick={() => onOpenChange(false)}
            className="text-[#00c99a] hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ── STEP: forgot_email ── */}
        {step === "forgot_email" && (
          <div className="p-6 space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[#00d4aa]/10 border border-[#00d4aa]/20 flex items-center justify-center">
                <KeyRound className="w-8 h-8 text-[#00d4aa]" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">
                Forgot Password?
              </h3>
              <p className="text-[#8b949e] text-sm">
                Enter your registered email to receive an OTP
              </p>
            </div>

            <div>
              <input
                type="email"
                value={fpEmail}
                onChange={(e) => {
                  setFpEmail(e.target.value);
                  setFpEmailError("");
                }}
                placeholder="Registered Email Address"
                className={`w-full h-12 px-4 bg-[#161b22] border ${fpEmailError ? "border-red-500" : "border-[#30363d]"} rounded-xl text-white outline-none focus:border-[#00d4aa] transition-all`}
              />
              {fpEmailError && (
                <p className="text-red-500 text-xs mt-1">{fpEmailError}</p>
              )}
            </div>

            <button
              onClick={handleForgotPasswordSend}
              disabled={loading}
              className="w-full h-12 rounded-full bg-gradient-to-r from-[#00d4aa] to-[#00c99a] text-black font-bold disabled:opacity-50 hover:brightness-110 transition-all active:scale-95"
            >
              {loading ? "Sending OTP..." : "Send OTP"}
            </button>
          </div>
        )}

        {/* ── STEP: forgot_otp ── */}
        {step === "forgot_otp" && (
          <div className="p-6 space-y-5">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[#00d4aa]/10 border border-[#00d4aa]/20 flex items-center justify-center">
                <KeyRound className="w-8 h-8 text-[#00d4aa]" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">
                Reset Password
              </h3>
              <p className="text-[#8b949e] text-sm">
                OTP sent to{" "}
                <span className="text-white font-medium">{fpEmail}</span>
              </p>
            </div>

            {/* OTP */}
            <div>
              <label className="text-xs text-[#8b949e] mb-2 block">
                Enter 6-digit OTP
              </label>
              {renderOtpInputRow(fpOtp, setFpOtp, "fpotp", fpErrors.otp)}
            </div>

            {/* New Password */}
            <div>
              <label className="text-xs text-[#8b949e] mb-1.5 block">
                New Password
              </label>
              <div className="relative">
                <input
                  type={fpShowNew ? "text" : "password"}
                  value={fpNewPassword}
                  onChange={(e) => {
                    setFpNewPassword(e.target.value);
                    setFpErrors((p) => ({ ...p, newPassword: "" }));
                  }}
                  placeholder="New Password (min 6 chars)"
                  className={`w-full h-12 px-4 pr-10 bg-[#161b22] border ${fpErrors.newPassword ? "border-red-500" : "border-[#30363d]"} rounded-xl text-white outline-none focus:border-[#00d4aa] transition-all`}
                />
                <button
                  type="button"
                  onClick={() => setFpShowNew((p) => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8b949e]"
                >
                  {fpShowNew ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {fpErrors.newPassword && (
                <p className="text-red-500 text-xs mt-1">
                  {fpErrors.newPassword}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="text-xs text-[#8b949e] mb-1.5 block">
                Confirm New Password
              </label>
              <div className="relative">
                <input
                  type={fpShowConfirm ? "text" : "password"}
                  value={fpConfirmPassword}
                  onChange={(e) => {
                    setFpConfirmPassword(e.target.value);
                    setFpErrors((p) => ({ ...p, confirmPassword: "" }));
                  }}
                  placeholder="Confirm New Password"
                  className={`w-full h-12 px-4 pr-10 bg-[#161b22] border ${fpErrors.confirmPassword ? "border-red-500" : "border-[#30363d]"} rounded-xl text-white outline-none focus:border-[#00d4aa] transition-all`}
                />
                <button
                  type="button"
                  onClick={() => setFpShowConfirm((p) => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8b949e]"
                >
                  {fpShowConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {fpErrors.confirmPassword && (
                <p className="text-red-500 text-xs mt-1">
                  {fpErrors.confirmPassword}
                </p>
              )}
            </div>

            <button
              onClick={handleForgotPasswordVerify}
              disabled={loading}
              className="w-full h-12 rounded-full bg-gradient-to-r from-[#00d4aa] to-[#00c99a] text-black font-bold disabled:opacity-50 hover:brightness-110 transition-all active:scale-95"
            >
              {loading ? "Resetting..." : "Reset Password"}
            </button>

            <button
              onClick={() => setStep("forgot_email")}
              className="w-full text-center text-sm text-[#8b949e] hover:text-[#00d4aa] transition-colors"
            >
              ← Change Email
            </button>
          </div>
        )}

        {/* ── STEP: forgot_success ── */}
        {step === "forgot_success" && (
          <div className="p-8 text-center space-y-5">
            <div className="w-20 h-20 mx-auto rounded-full bg-[#00d4aa]/15 border-2 border-[#00d4aa]/40 flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 text-[#00d4aa]" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Password Reset!
              </h3>
              <p className="text-[#8b949e] text-sm">
                Your password has been successfully updated. You can now login
                with your new password.
              </p>
            </div>
            <button
              onClick={resetForgotPassword}
              className="w-full h-12 rounded-full bg-gradient-to-r from-[#00d4aa] to-[#00c99a] text-black font-bold hover:brightness-110 transition-all active:scale-95"
            >
              Go to Login
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* ═══════════════════════════════ FORGOT PASSWORD OVERLAY ════════════ */}
      {(step === "forgot_email" ||
        step === "forgot_otp" ||
        step === "forgot_success") &&
        forgotPasswordJSX}

      {/* ═══════════════════════════════ OTP MODAL ═══════════════════════════════ */}
      {step === "otp" && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-[400px] rounded-2xl bg-[#0d1117] border border-[#30363d] p-6 text-center">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
              Verify OTP
            </h3>
            <p className="text-sm text-[#8b949e] mb-8">
              OTP sent to <span className="text-white">{formData.email}</span>
            </p>
            {renderOtpInputRow(otp, setOtp, "otp")}
            <div className="mt-6">
              <button
                onClick={handleVerifyOtp}
                disabled={loading}
                className="w-full h-12 rounded-full bg-gradient-to-r from-[#00d4aa] to-[#00c99a] text-black font-semibold disabled:opacity-50 hover:shadow-lg transition-all"
              >
                {loading ? "Verifying..." : "Verify OTP"}
              </button>
            </div>
            <button
              onClick={() => {
                setStep("form");
                setOtp(["", "", "", "", "", ""]);
              }}
              className="mt-4 text-sm text-[#8b949e] hover:text-[#00d4aa] transition-colors"
            >
              ← Back to {isLogin ? "Login" : "Signup"}
            </button>
          </div>
        </div>
      )}

      {/* ═══════════════════════════ MAIN AUTH MODAL ════════════════════════════ */}
      {step === "form" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* BACKDROP */}
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
            onClick={() => onOpenChange(false)}
          />

          {/* ──────────────── DESKTOP VIEW (md+) ──────────────── */}
          <div className="hidden md:flex relative w-full max-w-[850px] min-h-[550px] overflow-hidden rounded-2xl bg-[#0d1117] border border-[#30363d] shadow-2xl">
            <button
              onClick={() => onOpenChange(false)}
              className="absolute right-4 top-4 z-40 text-[#8b949e] hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative w-full flex">
              {/* SLIDING OVERLAY PANEL */}
              <div
                className={`absolute top-0 h-full w-1/2 z-30 bg-gradient-to-br from-[#00d4aa] via-[#00c99a] to-[#00ffcc] transition-all duration-700 ease-in-out flex items-center justify-center ${isLogin ? "left-1/2 rounded-l-[100px]" : "left-0 rounded-r-[100px]"}`}
              >
                <div className="px-10 text-center text-white">
                  <h3 className="text-3xl font-bold mb-4">
                    {isLogin ? "New Here?" : "Welcome Back!"}
                  </h3>
                  <p className="text-sm opacity-90 mb-8 leading-relaxed">
                    {isLogin
                      ? "Sign up and start your journey with us today!"
                      : "To keep connected with us please login with your personal info"}
                  </p>
                  <button
                    type="button"
                    onClick={toggleForm}
                    className="rounded-full px-12 py-3 border-2 border-white font-bold hover:bg-white hover:text-[#d97706] transition-all active:scale-95"
                  >
                    {isLogin ? "SIGN UP" : "SIGN IN"}
                  </button>
                </div>
              </div>

              {/* LOGIN FORM SIDE */}
              <div
                className={`w-1/2 flex items-center justify-center p-8 transition-all duration-500 ${isLogin ? "opacity-100" : "opacity-0"}`}
              >
                <form
                  onSubmit={handleSubmit}
                  className="w-full max-w-[320px] space-y-4"
                >
                  <h2 className="text-3xl font-bold text-white text-center mb-6">
                    Sign In
                  </h2>

                  <div>
                    <input
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Email *"
                      className={`w-full h-12 px-4 bg-[#161b22] border ${errors.email ? "border-red-500" : "border-[#30363d]"} rounded-xl text-white focus:border-[#00d4aa] outline-none transition-all`}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <PasswordInput
                    name="password"
                    placeholder="Password *"
                    value={formData.password}
                    show={showPassword}
                    setShow={setShowPassword}
                    onChange={handleInputChange}
                    error={errors.password}
                  />

                  {/* ── FORGOT PASSWORD LINK ── */}
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        setFpEmail(formData.email);
                        setStep("forgot_email");
                      }}
                      className="text-xs text-[#8b949e] hover:text-[#00d4aa] transition-colors underline underline-offset-2"
                    >
                      Forgot Password?
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full h-12 rounded-full bg-gradient-to-r from-[#00d4aa] to-[#00c99a] font-bold text-black hover:brightness-110 transition-all active:scale-95 disabled:opacity-50"
                  >
                    {loading ? "Please wait..." : "SIGN IN"}
                  </button>
                </form>
              </div>

              {/* REGISTER FORM SIDE */}
              <div
                className={`w-1/2 flex items-center justify-center p-8 transition-all duration-500 ${!isLogin ? "opacity-100" : "opacity-0"}`}
              >
                <form
                  onSubmit={handleSubmit}
                  className="w-full max-w-[320px] space-y-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar"
                >
                  <h2 className="text-2xl font-bold text-white text-center mb-4">
                    Create Account
                  </h2>
                  <div className="grid grid-cols-1 gap-3">
                    <div>
                      <input
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Name *"
                        className={`w-full h-11 px-4 bg-[#161b22] border ${errors.name ? "border-red-500" : "border-[#30363d]"} rounded-xl text-white text-sm outline-none focus:border-[#00d4aa]`}
                      />
                      {errors.name && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <input
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Email *"
                        className={`w-full h-11 px-4 bg-[#161b22] border ${errors.email ? "border-red-500" : "border-[#30363d]"} rounded-xl text-white text-sm outline-none focus:border-[#00d4aa]`}
                      />
                      {errors.email && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.email}
                        </p>
                      )}
                    </div>
                    <div>
                      <div
                        className={`flex items-center h-11 bg-[#161b22] border ${errors.mobile ? "border-red-500" : "border-[#30363d]"} rounded-xl overflow-hidden focus-within:border-[#00d4aa]`}
                      >
                        <span className="px-3 text-[#8b949e] text-sm font-medium border-r border-[#30363d] bg-[#1c2128] select-none whitespace-nowrap">
                          +91
                        </span>
                        <input
                          name="mobile"
                          value={formData.mobile}
                          onChange={handleInputChange}
                          onKeyDown={blockNonDigit}
                          inputMode="numeric"
                          maxLength={10}
                          placeholder="WhatsApp Number *"
                          className="flex-1 h-full px-3 bg-transparent text-white text-sm outline-none"
                        />
                      </div>
                      {errors.mobile && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.mobile}
                        </p>
                      )}
                    </div>
                    <PasswordInput
                      name="transactionPin"
                      placeholder="Transaction PIN *"
                      value={formData.transactionPin}
                      show={showTransactionPin}
                      setShow={setShowTransactionPin}
                      onChange={handleInputChange}
                      onKeyDown={blockNonDigit}
                      inputMode="numeric"
                      maxLength={6}
                      error={errors.transactionPin}
                    />
                    <PasswordInput
                      name="password"
                      placeholder="Password *"
                      value={formData.password}
                      show={showPassword}
                      setShow={setShowPassword}
                      onChange={handleInputChange}
                      error={errors.password}
                    />
                    <PasswordInput
                      name="confirmPassword"
                      placeholder="Confirm Password *"
                      value={formData.confirmPassword}
                      show={showConfirmPassword}
                      setShow={setShowConfirmPassword}
                      onChange={handleInputChange}
                      error={errors.confirmPassword}
                    />
                    {renderReferralCodeField()}
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full h-11 mt-4 rounded-full bg-gradient-to-r from-[#00d4aa] to-[#00c99a] font-bold text-black hover:brightness-110 transition-all shadow-lg disabled:opacity-50"
                  >
                    {loading ? "Please wait..." : "SIGN UP"}
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* ──────────────── MOBILE VIEW ──────────────── */}
          <div className="md:hidden relative w-full max-w-[450px] bg-[#0d1117] border border-[#30363d] rounded-2xl flex flex-col max-h-[90vh] shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-[#30363d] bg-[#0d1117] z-10">
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                className="absolute top-4 right-4 text-[#8b949e] p-1"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="flex rounded-full bg-[#161b22] p-1.5 mt-6 border border-[#30363d]">
                <button
                  type="button"
                  onClick={() => setIsLogin(true)}
                  className={`flex-1 py-2.5 rounded-full text-sm font-bold transition-all ${isLogin ? "bg-gradient-to-r from-[#00d4aa] to-[#00c99a] text-black shadow-md" : "text-[#8b949e]"}`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => setIsLogin(false)}
                  className={`flex-1 py-2.5 rounded-full text-sm font-bold transition-all ${!isLogin ? "bg-gradient-to-r from-[#00d4aa] to-[#00c99a] text-black shadow-md" : "text-[#8b949e]"}`}
                >
                  Sign Up
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
              <h2 className="text-2xl font-bold text-white text-center">
                {isLogin ? "Welcome Back" : "Create Account"}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                {!isLogin && (
                  <div>
                    <input
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Full Name *"
                      className={`w-full h-12 px-4 bg-[#161b22] border ${errors.name ? "border-red-500" : "border-[#30363d]"} rounded-xl text-white outline-none focus:border-[#00d4aa]`}
                    />
                    {errors.name && (
                      <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                    )}
                  </div>
                )}
                <div>
                  <input
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Email Address *"
                    className={`w-full h-12 px-4 bg-[#161b22] border ${errors.email ? "border-red-500" : "border-[#30363d]"} rounded-xl text-white outline-none focus:border-[#00d4aa]`}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                  )}
                </div>
                {!isLogin && (
                  <div>
                    <div
                      className={`flex h-11 bg-[#161b22] border ${errors.mobile ? "border-red-500" : "border-[#30363d]"} rounded-xl overflow-hidden focus-within:border-[#00d4aa] transition-all`}
                    >
                      <span className="flex items-center px-3 text-[#8b949e] text-sm font-medium border-r border-[#30363d] bg-[#1c2128] select-none whitespace-nowrap">
                        +91 -
                      </span>
                      <input
                        name="mobile"
                        value={formData.mobile}
                        onChange={handleInputChange}
                        onKeyDown={blockNonDigit}
                        inputMode="numeric"
                        maxLength={10}
                        placeholder="WhatsApp Number"
                        className="flex-1 h-full px-3 bg-transparent text-white text-sm outline-none"
                      />
                    </div>
                    {errors.mobile && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.mobile}
                      </p>
                    )}
                  </div>
                )}

                {isLogin ? (
                  <>
                    <PasswordInput
                      name="password"
                      placeholder="Password *"
                      value={formData.password}
                      show={showPassword}
                      setShow={setShowPassword}
                      onChange={handleInputChange}
                      error={errors.password}
                    />
                    {/* ── FORGOT PASSWORD LINK (mobile) ── */}
                    <div className="flex justify-end -mt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setFpEmail(formData.email);
                          setStep("forgot_email");
                        }}
                        className="text-xs text-[#00c99a] hover:text-[#00d4aa] transition-colors underline underline-offset-2"
                      >
                        Forgot Password?
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <PasswordInput
                      name="transactionPin"
                      placeholder="Transaction PIN *"
                      value={formData.transactionPin}
                      show={showTransactionPin}
                      setShow={setShowTransactionPin}
                      onChange={handleInputChange}
                      onKeyDown={blockNonDigit}
                      inputMode="numeric"
                      maxLength={6}
                      error={errors.transactionPin}
                    />
                    <PasswordInput
                      name="password"
                      placeholder="Create Password *"
                      value={formData.password}
                      show={showPassword}
                      setShow={setShowPassword}
                      onChange={handleInputChange}
                      error={errors.password}
                    />
                    <PasswordInput
                      name="confirmPassword"
                      placeholder="Confirm Password *"
                      value={formData.confirmPassword}
                      show={showConfirmPassword}
                      setShow={setShowConfirmPassword}
                      onChange={handleInputChange}
                      error={errors.confirmPassword}
                    />
                    {renderReferralCodeField("w-full")}
                  </>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-14 mt-4 rounded-xl bg-gradient-to-r from-[#00d4aa] to-[#00c99a] font-extrabold text-black uppercase tracking-wider shadow-lg active:scale-[0.98] transition-transform disabled:opacity-50"
                >
                  {loading
                    ? "Please wait..."
                    : isLogin
                      ? "SIGN IN"
                      : "CREATE ACCOUNT"}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CoinSwitchApp;
