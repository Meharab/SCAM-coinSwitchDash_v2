import React, { useState, useEffect } from "react";
import MobileBottomNav from "../../components/new/MobileBottomNav";
import { useNavigate } from "react-router-dom";
import { getFoundTransferOptions, getProfile } from "../../api/auth";

const theme = {
  bg: "#080C10",
  card: "#121820",
  neon: "#00FF9D",
  border: "#1F2937",
  textMuted: "#94A3B8",
};

const METHOD_COLORS = {
  UPI: "#1cb11cff",
  CDM: "#1cb11cff",
  IMPS: "#1cb11cff",
  RTGS: "#1cb11cff",
};
const METHOD_LABELS = {
  upi: "Unified Payments Interface",
  cdm: "Cash Deposit Machine",
  imps: "Immediate Payment Service",
  rtgs: "Real-Time Gross Settlement",
};
const METHOD_TIMING = {
  upi: "20 minutes to 1 hour",
  cdm: "1 hour to 2 hours",
  imps: "30 minutes to 1 hour",
  rtgs: "10 minutes to 30 minutes",
};

const LIMITS = {
  USDT: {
    small: 1000,
    medium: 2000,
  },
  TOKEN: {
    small: 100000,
    medium: 200000,
  },
};

const isMethodEnabled = (methodId, amount, assetType) => {
  const n = Number(amount);
  if (!n || n <= 0) return false;

  const limits = LIMITS[assetType];
  if (!limits) return false;

  if (n <= limits.small) return methodId === "UPI";
  if (n <= limits.medium) return methodId === "IMPS" || methodId === "CDM";
  return methodId === "RTGS";
};

const SellCrypto = () => {
  const navigate = useNavigate();

  const [assetType, setAssetType] = useState(() => {
    return localStorage.getItem("sell_active_tab") || "USDT";
  });
  // const [activeTab, setActiveTab] = useState(() => {
  //   return localStorage.getItem("deposit_active_tab") || "USDT";
  // });
  const [amount, setAmount] = useState("");
  const [newAmount, setNewAmount] = useState("");
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    localStorage.setItem("sell_active_tab", assetType);
  }, [assetType]);

  // Profile se balance
  const [balance, setBalance] = useState({ usdt: 0, token: 0 });

  // ── Fetch Profile ─────────────────────────────────────────────────────────
  useEffect(() => {
    getProfile()
      .then((res) => {
        const wallet = res.data?.data?.wallet || {};
        // API response: wallet.usdt = USDT balance, wallet.token = Token balance
        setBalance({
          usdt: wallet.usdt || 0,
          token: wallet.token || 0,
        });
      })
      .catch((err) => console.error("Profile error:", err));
  }, []);

  // ── Fetch transfer options ────────────────────────────────────────────────
  useEffect(() => {
    getFoundTransferOptions()
      .then((res) => {
        const data = res.data?.data || {};
        const methods = Object.entries(data)
          .filter(([_, rate]) => Number(rate) > 0)
          .map(([key, rate]) => ({
            id: key.toUpperCase(),
            key,
            rate: assetType === "USDT" ? Number(rate) : 1,
            label: METHOD_LABELS[key.toLowerCase()] || key,
            timing: METHOD_TIMING[key.toLowerCase()] || key,
            color: METHOD_COLORS[key.toUpperCase()] || "#3B5998",
          }));
        setPaymentMethods(methods);
      })
      .catch((err) => console.error("Transfer options error:", err))
      .finally(() => setLoading(false));
  }, [assetType]);

  const currentBalance = assetType === "USDT" ? balance.usdt : balance.token;

  useEffect(() => {
    if (
      selectedMethod &&
      !isMethodEnabled(selectedMethod, currentBalance, assetType)
    ) {
      setSelectedMethod(null);
    }
  }, [assetType, currentBalance]);

  // Sab methods dikhao, bas enabled/disabled state alag hogi
  const visibleMethods = paymentMethods;

  const activeRate =
    paymentMethods.find((m) => m.id === selectedMethod)?.rate || 0;

  const handleMaxClick = () => {
    setAmount(String(currentBalance.toFixed(2)));
    setNewAmount(String(currentBalance));
  };

  // Method select – sirf select karo, navigate nahi
  const handleSelectMethod = (method) => {
    setSelectedMethod(method.id);
  };

  // Sell button click – tab navigate karo
  const handleSell = () => {
    const method = paymentMethods.find((m) => m.id === selectedMethod);
    if (!method || !amount) return;
    navigate("/confirm-sell", {
      state: {
        method: method.id,
        methodKey: method.key,
        rate: method.rate,
        amount: Number(newAmount),
        assetType,
      },
    });
  };

  return (
    <div
      className="min-h-screen font-sans pb-24 md:pb-6 flex flex-col"
      style={{ background: theme.bg, color: "white" }}
    >
      {/* ===== HEADER ===== */}
      <header
        className="w-full px-4 md:px-16 py-4 flex justify-between items-center border-b md:bg-transparent bg-[#0B1118]"
        style={{ borderColor: theme.border }}
      >
        <h2 className="md:hidden flex-1 text-center text-lg font-bold">Sell</h2>
        <div className="hidden md:flex items-center gap-8 text-sm">
          <span style={{ color: theme.textMuted }}>
            Balance: {currentBalance.toFixed(2)} {assetType}
          </span>
          <button className="px-4 py-1 rounded-lg bg-[#00FF9D]/10 text-[#00FF9D] border border-[#00FF9D]/30 text-xs font-bold">
            Wallet
          </button>
        </div>
      </header>

      {/* ===== MAIN ===== */}
      <div className="flex items-center justify-center p-0 md:p-10">
        <div className="w-full max-w-6xl">
          {/* ASSET TOGGLE */}
          <div className="flex justify-center md:justify-start gap-0 p-4 md:p-0 bg-[#080C10] md:bg-transparent">
            <div className="flex bg-[#121820] p-1 rounded-2xl w-full border border-[#1F2937]">
              {["USDT", "TOKEN"].map((t) => (
                <button
                  key={t}
                  onClick={() => {
                    setAssetType(t);
                    setAmount("");
                    setSelectedMethod(null);
                  }}
                  className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all ${assetType === t ? "bg-[#3B5998] text-white shadow-lg" : "text-gray-500"}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div
            className="flex flex-col md:flex-row md:rounded-2xl overflow-hidden md:border md:bg-[#121820]"
            style={{ borderColor: theme.border }}
          >
            {/* LEFT: Amount Input */}
            <div className="flex-1 p-6 md:p-8 space-y-6">
              <div className="flex justify-between items-center bg-[#1F2937]/40 p-4 rounded-2xl md:bg-transparent md:p-0">
                <span className="text-sm text-gray-400">Available Balance</span>
                <span className="font-bold text-sm">
                  {currentBalance.toFixed(2)} {assetType}
                  <button
                    onClick={handleMaxClick}
                    className="ml-3 text-[10px] px-3 py-1 rounded-lg bg-[#3B5998] text-white uppercase font-black"
                  >
                    Max
                  </button>
                </span>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                  Enter Amount
                </label>
                <div className="relative">
                  <input
                    // type="number"
                    // value={amount}
                    // placeholder="0"
                    // onChange={(e) => {
                    //   const value = e.target.value;
                    //   const numericValue = Number(value);

                    //   if (value === "") {
                    //     setAmount("");
                    //     return;
                    //   }

                    //   if (numericValue < 0) return;

                    //   if (numericValue > currentBalance) {
                    //     setAmount(String(currentBalance));
                    //     return;
                    //   }

                    //   setAmount(value);
                    // }}
                    type="number"
                    value={amount}
                    placeholder="0.00"
                    onChange={(e) => {
                      const value = e.target.value;

                      // Empty allow
                      if (value === "") {
                        setAmount("");
                        setNewAmount("");
                        return;
                      }

                      const numericValue = Number(value);

                      // Negative block
                      if (numericValue < 0) return;

                      // Max balance limit
                      if (numericValue > currentBalance) {
                        setAmount(currentBalance.toFixed(2));
                        setNewAmount(currentBalance);
                        return;
                      }

                      setAmount(value);
                      setNewAmount(value);
                    }}
                    onBlur={() => {
                      if (amount !== "") {
                        setAmount(Number(amount).toFixed(2));
                        setNewAmount(Number(amount));
                      }
                    }}
                    className="w-full bg-[#0D1218] border border-[#1F2937] rounded-2xl p-5 text-2xl font-black outline-none focus:border-[#00FF9D] transition-all"
                  />
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 font-black text-[#00FF9D]">
                    {assetType}
                  </div>
                </div>
                <p className="text-sm font-bold text-gray-400">
                  You Will Receive:{" "}
                  <span className="text-white text-xl ml-1">
                    ₹{(Number(amount || 0) * activeRate).toFixed(2)}
                  </span>
                </p>
              </div>
            </div>

            {/* RIGHT: Payment Methods */}
            <div className="flex-1 p-4 md:p-8 space-y-4">
              {loading ? (
                [1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="rounded-3xl p-5 h-24 animate-pulse"
                    style={{ backgroundColor: "#1F2937" }}
                  />
                ))
              ) : paymentMethods.length === 0 ? (
                <p className="text-center text-gray-500 py-10">
                  No payment methods available
                </p>
              ) : (
                visibleMethods.map((method) => {
                  const isActive = selectedMethod === method.id;
                  const enabled = isMethodEnabled(method.id, amount, assetType);
                  return (
                    <div
                      key={method.id}
                      onClick={() => enabled && handleSelectMethod(method)}
                      className={`rounded-3xl p-5 border transition-all flex justify-between items-center ${enabled ? "cursor-pointer active:scale-95" : "cursor-not-allowed opacity-40 grayscale"}`}
                      style={{
                        background: method.color,
                        borderColor: isActive ? "white" : "transparent",
                        boxShadow: isActive
                          ? `0 10px 25px ${method.color}66`
                          : "none",
                      }}
                    >
                      <div className="space-y-1">
                        <h3 className="text-2xl font-black text-white tracking-tighter">
                          {method.id}
                        </h3>
                        <p className="text-xs font-bold text-white/90">
                          Rate: ₹{method.rate} per {assetType}
                        </p>
                        <p className="text-[10px] font-medium text-white/70 uppercase tracking-widest">
                          {method.label}
                        </p>
                        <p className="text-[10px] font-medium text-white/70 uppercase tracking-widest">
                          {method.timing}
                        </p>
                      </div>
                      <button
                        disabled={!enabled}
                        className={`px-6 py-2 rounded-2xl text-[11px] font-black uppercase tracking-wider ${isActive ? "bg-white/30 border border-white text-white" : "bg-black/20 text-white/80"}`}
                      >
                        {isActive ? "Selected" : enabled ? "Select" : "N/A"}
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Bottom Action */}
          <div className="p-6">
            <button
              disabled={!selectedMethod || !amount || Number(amount) <= 0}
              onClick={handleSell}
              className="w-full bg-[#3B5998] text-white font-black py-4 rounded-2xl text-base uppercase tracking-[0.2em] shadow-xl active:translate-y-1 transition-all disabled:opacity-40"
            >
              Sell {assetType}
            </button>
          </div>
        </div>
      </div>
      <MobileBottomNav />
    </div>
  );
};

export default SellCrypto;
