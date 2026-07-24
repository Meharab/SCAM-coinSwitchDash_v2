import React from "react";
import { Home, Repeat, Download, Wallet, TrendingUp } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const MobileBottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const theme = {
    bg: "#080C10",
    card: "#121820",
    neon: "#00FF9D",
    border: "#1F2937",
    textMuted: "#94A3B8",
  };

  const menus = [
    { name: "Home", icon: Home, path: "/dashboard" },
    { name: "P2P", icon: Repeat, path: "/p2p-list" },
    { name: "Deposit", icon: Download, path: "/deposit-page" },
    { name: "Sell", icon: TrendingUp, path: "/sell-crypto" },
    { name: "Wallet", icon: Wallet, path: "/wallet-dashboard" },
  ];

  const handleManu = (item) => {
    if (item.name === "Deposit") {
      localStorage.setItem("deposit_active_tab", "USDT");
    }
    if (item.name === "P2P") {
      localStorage.setItem("p2p_active_tab", "buy");
    }
    if (item.name === "Sell") {
      localStorage.setItem("sell_active_tab", "USDT");
    }
    navigate(item.path);
  };

  return (
    <div
      className="fixed bottom-0 left-0 right-0 border-t backdrop-blur-xl z-50"
      style={{
        backgroundColor: theme.card,
        borderColor: theme.border,
      }}
    >
      <div className="flex justify-around items-center py-3">
        {menus.map((item, index) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <button
              key={index}
              onClick={() => handleManu(item)}
              className="flex flex-col items-center text-xs transition-all"
              style={{
                color: isActive ? theme.neon : theme.textMuted,
              }}
            >
              <Icon
                size={20}
                style={{
                  color: isActive ? theme.neon : theme.textMuted,
                }}
                className={isActive ? "drop-shadow-lg" : ""}
              />
              <span
                className="mt-1 font-medium"
                style={{
                  color: isActive ? theme.neon : theme.textMuted,
                }}
              >
                {item.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default MobileBottomNav;
