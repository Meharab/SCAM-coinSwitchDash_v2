import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { X, Send } from "lucide-react";
import axios from "axios";
import logo from "../../public/image/logo.png";
import logoname from "../../public/image/namelogo.png";

// ════════════════════════════════════════════════════════════════════════════
// HEADER COMPONENT
// ════════════════════════════════════════════════════════════════════════════

export const Header = ({ setAuthModalOpen }) => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setIsLoggedIn(false);
      return;
    }

    axios
      .get("https://api.coinswitchpay.in/api/v1/user/getProfile", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        if (!res.data.error) {
          setIsLoggedIn(true);
        } else {
          // Token invalid — clear it, stay on current page
          localStorage.removeItem("token");
          setIsLoggedIn(false);
        }
      })
      .catch(() => {
        // Network error or 401 — clear token, stay on current page
        localStorage.removeItem("token");
        setIsLoggedIn(false);
      });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    window.location.href = "/";
  };

  const handleDashboard = () => {
    navigate("/dashboard");
  };

  const navLinks = [];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[100] bg-[#0f1419]/90 backdrop-blur-lg border-b border-[#30363d]">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <img src={logo} alt="Logo" className="h-10 w-10" />
              <img src={logoname} alt="coinswitchpay" className="h-9 lg:h-10" />
            </Link>

            {/* Desktop Navigation */}
            {isLoggedIn && (
              <nav className="hidden lg:flex items-center gap-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.path}
                    className="text-white/80 hover:text-white text-sm"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            )}

            {/* Right Side Buttons */}
            <div className="flex items-center gap-3">
              {!isLoggedIn && (
                <button
                  onClick={() => setAuthModalOpen(true)}
                  className="bg-gradient-to-r from-[#00D395] to-[#00D395] text-black font-semibold rounded-full px-4 py-2 text-sm"
                >
                  Login
                </button>
              )}

              {isLoggedIn && (
                <button
                  onClick={handleDashboard}
                  className="bg-[#00D395] hover:bg-[#026849ff] text-white font-semibold rounded-full px-4 py-2 text-sm"
                >
                  Dashboard
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[90] lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Sidebar Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-[280px] bg-[#0f1419] border-l border-[#30363d] shadow-2xl z-[100] lg:hidden transform transition-transform duration-300 ease-in-out ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-[#30363d]">
          <div className="flex items-center gap-2">
            <img src={logo} alt="Logo" className="h-10 w-10" />
            <img src={logoname} alt="coinswitchpay" className="h-9" />
          </div>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="text-white/80 hover:text-white"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="h-[calc(100vh-80px)] overflow-y-auto p-4">
          <div className="flex flex-col gap-1">
            {isLoggedIn ? (
              <>
                <div className="mb-2">
                  <div className="text-xs text-[#8b949e] font-semibold uppercase tracking-wider mb-2 px-3">
                    Menu
                  </div>
                  {navLinks.map((link) => (
                    <Link
                      key={link.label}
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block text-white/80 hover:text-[#00d4aa] hover:bg-[#1c2128] py-3 px-3 rounded-lg transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold rounded-full px-6 py-3 text-sm mt-4"
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  setAuthModalOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-gradient-to-r from-[#00d4aa] to-[#00c99a] text-black font-semibold rounded-full px-6 py-3 text-sm"
              >
                Login
              </button>
            )}
          </div>
        </nav>
      </div>
    </>
  );
};

// ════════════════════════════════════════════════════════════════════════════
// FOOTER COMPONENT
// ════════════════════════════════════════════════════════════════════════════

export const Footer = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const socialLinks = [
    {
      icon: Send,
      href: "https://t.me/coinswitchpayofficial",
      label: "Telegram",
      subText: "Channel",
    },
  ];

  return (
    <footer className="bg-[#0f1419] border-t border-[#30363d]">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-5">
              <img
                src={logo}
                alt="coinswitchpay Logo"
                className="h-11 w-11 object-contain"
              />
              <img
                src={logoname}
                alt="coinswitchpay"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-[#8b949e] text-sm leading-relaxed mb-6 max-w-xs">
              India's most trusted crypto platform with 1.5 Lakh + users.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label, subText }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-2 group" // Added group for hover effects
                >
                  {/* Icon Circle */}
                  <div className="w-10 h-10 rounded-full bg-[#229ED9] flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white">
                      <path d="M9.036 16.569 8.64 20.1c.57 0 .816-.245 1.113-.54l2.67-2.556 5.535 4.047c1.015.56 1.735.267 1.995-.94l3.615-16.92.001-.001c.314-1.463-.529-2.036-1.52-1.67L1.64 9.53c-1.414.55-1.393 1.337-.24 1.69l5.46 1.704 12.67-7.98c.596-.395 1.14-.176.694.22" />
                    </svg>
                  </div>

                  {/* Text Labels */}
                  <div className="flex flex-col items-center">
                    <span className="text-xs font-bold text-white group-hover:text-white">
                      {label}
                    </span>
                    <span className="text-xs font-bold text-white group-hover:text-white">
                      {subText}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Download App Strip */}
        <div className="rounded-2xl bg-gradient-to-r from-[#1c2128] to-[#161b22] border border-[#30363d] p-6 mb-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-white font-semibold mb-1">
              Download the coinswitchpay App
            </p>
            <p className="text-[#8b949e] text-sm">
              Start your crypto journey on mobile
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <a
              href="https://coinswitchpay.in/coin-switch-pay.apk"
              download
              className="inline-flex items-center gap-2 bg-[#0d1117] border border-[#30363d] text-white px-4 py-2.5 rounded-xl hover:border-[#00d4aa] transition-all text-sm"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              App Store
            </a>
            <a
              href="https://coinswitchpay.in/coin-switch-pay.apk"
              download
              className="inline-flex items-center gap-2 bg-[#0d1117] border border-[#30363d] text-white px-4 py-2.5 rounded-xl hover:border-[#00d4aa] transition-all text-sm"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
              </svg>
              Google Play
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        {/* <div className="border-t border-[#30363d] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#8b949e] text-sm text-center md:text-left">
            © {new Date().getFullYear()} Coin Switch Pay. India's USDT Exchange
            App
          </p>
        </div> */}

        {/* Bottom Links */}
        <div className="border-t border-[#30363d] pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#8b949e] text-sm text-center md:text-left">
            © {new Date().getFullYear()} Coin Switch Pay. India's USDT Exchange
            App
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
            <Link
              to="/privacy-policy"
              className="text-[#8b949e] hover:text-[#00D395] transition-colors"
            >
              Privacy Policy
            </Link>

            <span className="text-[#30363d]">|</span>

            <Link
              to="/terms-and-conditions"
              className="text-[#8b949e] hover:text-[#00D395] transition-colors"
            >
              Terms & Conditions
            </Link>

            <span className="text-[#30363d]">|</span>

            <Link
              to="/refund-policy"
              className="text-[#8b949e] hover:text-[#00D395] transition-colors"
            >
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
