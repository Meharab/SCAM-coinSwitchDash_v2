import React, { useState } from "react";
import MobileBottomNav from "../../components/new/MobileBottomNav";

const theme = {
  bg: "#080C10",
  card: "#121820",
  neon: "#00FF9D",
  border: "#1F2937",
  textMuted: "#94A3B8",
};

const SellInterface = () => {
  const [step, setStep] = useState(1); // 1: Selection, 2: Confirmation
  const [amount, setAmount] = useState("1500");
  const [selectedMethod, setSelectedMethod] = useState("IMPS");

  const paymentMethods = [
    {
      id: "UPI",
      rate: 100,
      label: "Instant Transfer",
      gradient: "linear-gradient(90deg, #4CAF50, #2E7D32)",
      disabled: true,
    },
    {
      id: "CDM",
      rate: 98,
      label: "High Liquidity",
      gradient: "linear-gradient(90deg, #FF9800, #F57C00)",
      disabled: false,
    },
    {
      id: "IMPS",
      rate: 103,
      label: "Instant Transfer",
      gradient: "linear-gradient(90deg, #2196F3, #1976D2)",
      disabled: false,
    },
    {
      id: "RTGS",
      rate: 106,
      label: "Standard Transfer",
      gradient: "linear-gradient(90deg, #546E7A, #37474F)",
      disabled: true,
    },
  ];

  const activeMethod = paymentMethods.find((m) => m.id === selectedMethod);

  return (
    <div
      className="min-h-screen p-4 md:p-10 pb-24 md:pb-6 font-sans flex justify-center items-start"
      style={{ background: theme.bg, color: "white" }}
    >
      <div className="w-full max-w-6xl">
        {step === 1 ? (
          /* --- STEP 1: SELECTION (WEB DASHBOARD LAYOUT) --- */
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Left Column: Input & Preview (Web side) */}
            <div className="md:col-span-5 space-y-6">
              <div
                className="p-8 rounded-3xl border shadow-xl"
                style={{ background: theme.card, borderColor: theme.border }}
              >
                <h2 className="text-xl font-bold mb-6 text-center md:text-left">
                  Sell USDT
                </h2>

                <div className="space-y-6">
                  <div>
                    <div
                      className="flex justify-between text-xs mb-2"
                      style={{ color: theme.textMuted }}
                    >
                      <span>Available Balance</span>
                      <span className="text-white">2,450 USDT</span>
                    </div>
                    <div className="relative">
                      <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full bg-black/40 border-2 border-zinc-800 rounded-2xl p-4 text-2xl font-bold outline-none focus:border-blue-500 transition-all"
                      />
                      <button
                        className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-sm"
                        style={{ color: theme.neon }}
                      >
                        MAX
                      </button>
                    </div>
                  </div>

                  <div
                    className="p-4 rounded-2xl border-l-4"
                    style={{ background: theme.bg, borderColor: theme.neon }}
                  >
                    <p
                      className="text-xs uppercase tracking-widest"
                      style={{ color: theme.textMuted }}
                    >
                      You Will Receive
                    </p>
                    <p className="text-3xl font-black">
                      ₹{" "}
                      {(amount * (activeMethod?.rate || 0)).toLocaleString(
                        "en-IN",
                      )}
                    </p>
                  </div>

                  {/* Desktop Only "Proceed" helper */}
                  <button
                    onClick={() => setStep(2)}
                    className="hidden md:block w-full py-4 rounded-xl font-black uppercase tracking-wider transition-all hover:opacity-90 active:scale-95"
                    style={{ background: theme.neon, color: "#000" }}
                  >
                    Continue to Confirm
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Payment Methods (Exact SS Colors) */}
            <div className="md:col-span-7 space-y-4">
              <p
                className="text-sm font-bold md:mb-2 px-2"
                style={{ color: theme.textMuted }}
              >
                Select Payment Method
              </p>
              {paymentMethods.map((m) => (
                <div
                  key={m.id}
                  onClick={() => !m.disabled && setSelectedMethod(m.id)}
                  className={`relative p-5 rounded-2xl cursor-pointer border-2 transition-all ${m.disabled ? "opacity-40 grayscale" : "hover:scale-[1.01]"}`}
                  style={{
                    background: m.gradient,
                    borderColor:
                      selectedMethod === m.id ? "white" : "transparent",
                    boxShadow:
                      selectedMethod === m.id
                        ? `0 10px 20px -5px ${m.gradient.split(",")[0].slice(15)}`
                        : "none",
                  }}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-2xl font-black tracking-tighter text-white">
                        {m.id} <span className="text-sm opacity-70">▶</span>
                      </h3>
                      <p className="text-xs font-bold text-white/80">
                        {m.label}
                      </p>
                    </div>
                    <div className="text-right text-white">
                      <p className="text-[10px] font-bold uppercase opacity-80">
                        Rate: ₹{m.rate}
                      </p>
                      <button className="mt-2 px-6 py-1 bg-black/20 border border-white/20 rounded-lg text-[10px] font-black uppercase">
                        {m.disabled
                          ? "Disabled"
                          : selectedMethod === m.id
                            ? "Selected"
                            : "Select"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {/* Mobile Only Sticky Button */}
              <button
                onClick={() => setStep(2)}
                className="md:hidden w-full py-4 rounded-2xl font-black uppercase tracking-widest mt-6"
                style={{
                  background: "linear-gradient(to right, #3b82f6, #2563eb)",
                  color: "white",
                }}
              >
                Sell USDT
              </button>
            </div>
          </div>
        ) : (
          /* --- STEP 2: CONFIRMATION (MATCHING SECOND SS) --- */
          <div
            className="max-w-md mx-auto p-6 rounded-[2rem] border animate-in fade-in zoom-in duration-300"
            style={{ background: theme.card, borderColor: theme.border }}
          >
            <div className="flex items-center mb-6">
              <button onClick={() => setStep(1)} className="text-xl mr-4">
                ←
              </button>
              <h2 className="flex-1 text-center font-bold text-lg">
                Confirm Sell
              </h2>
            </div>

            <div className="text-center mb-8">
              <div className="w-12 h-12 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-2 text-2xl">
                ✓
              </div>
              <p className="font-semibold">Please Confirm Your Sell Order</p>
            </div>

            <div className="bg-black/30 rounded-2xl p-4 border border-zinc-800 space-y-4 mb-6">
              <div className="flex justify-between text-sm">
                <span style={{ color: theme.textMuted }}>Selling</span>
                <span className="font-bold">{amount} USDT</span>
              </div>
              <div className="flex justify-between text-sm">
                <span style={{ color: theme.textMuted }}>Rate</span>
                <span className="font-bold">
                  ₹{activeMethod?.rate} per USDT
                </span>
              </div>
              <div className="flex justify-between border-t border-zinc-800 pt-3">
                <span className="font-bold">You Will Receive</span>
                <span
                  className="text-xl font-black"
                  style={{ color: theme.neon }}
                >
                  ₹{(amount * (activeMethod?.rate || 0)).toFixed(2)}
                </span>
              </div>
            </div>

            <div className="space-y-2 mb-6">
              <label
                className="text-xs font-bold"
                style={{ color: theme.textMuted }}
              >
                Transaction Pin
              </label>
              <input
                type="password"
                placeholder="● ● ● ●"
                className="w-full bg-black/40 border border-zinc-800 p-4 rounded-xl text-center tracking-[1em]"
              />
            </div>

            <button
              className="w-full py-4 rounded-2xl font-black uppercase tracking-widest shadow-lg shadow-blue-500/20"
              style={{
                background: "linear-gradient(to right, #3b82f6, #2563eb)",
                color: "white",
              }}
            >
              Confirm & Process Sell
            </button>
          </div>
        )}
      </div>
      <MobileBottomNav />
    </div>
  );
};

export default SellInterface;
