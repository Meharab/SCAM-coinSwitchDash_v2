import React, { useState, useEffect, useRef } from "react";
import {
  ChevronDown,
  RefreshCw,
  CheckCircle2,
  ShieldCheck,
  Trophy,
} from "lucide-react";
import MobileBottomNav from "../../components/new/MobileBottomNav";
import { useNavigate } from "react-router-dom";
import { createUsdtDeposit, getBuyInrDeposit } from "../../api/auth";
import { getBuyInrDepositList } from "../../api/socketRes";
import socket from "../../api/socket";

const NETWORKS = ["TRC20", "ERC20", "BEP20"];

const DepositPage = () => {
  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem("deposit_active_tab") || "USDT";
  });
  const [network, setNetwork] = useState("TRC20");
  const [networkDropdownOpen, setNetworkDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const [amount, setAmount] = useState("");
  const [pin, setPin] = useState("");
  const [loading, setLoading] = useState(false);

  // INR state
  const [inrList, setInrList] = useState([]);
  const [inr, setInr] = useState({});
  const [inrLoading, setInrLoading] = useState(false);
  const [inrError, setInrError] = useState(null);
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    localStorage.setItem("deposit_active_tab", activeTab);
  }, [activeTab]);

  const theme = {
    bg: "#0B1118",
    card: "#111827",
    border: "#1F2937",
    primary: "#00D395",
    secondary: "#6366F1",
    textMuted: "#9CA3AF",
  };

  const guideContent =
    activeTab === "USDT"
      ? [
          "🟢 IMPORTANT GUIDE (USDT)",
          "✓ Minimum deposit is 10 USDT.",
          "Transactions below this limit will not be credited.",
          "✓ Blockchain confirmation typically requires 5–10 minutes depending on network congestion.",
          "✓ Supported Networks:",
          "• TRC20 — TRON Network",
          "• ERC20 — Ethereum Network",
          "• BEP20 — BNB Smart Chain Network",
          "⚠ Please ensure the correct network is selected.",
          "Incorrect network selection may lead to permanent loss of funds.",
          "Cryptocurrency transactions are final and irreversible once confirmed on the blockchain.",
        ]
      : [];

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setNetworkDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    socket.on("buyInrDepositListUpdated", (data) => {
      let sorted = [...data];

      if (sortOrder === "asc") {
        sorted.sort((a, b) => a.amount - b.amount);
      } else {
        sorted.sort((a, b) => b.amount - a.amount);
      }

      setInrList(sorted);
    });

    return () => {
      socket.off("buyInrDepositListUpdated");
    };
  }, [sortOrder]);

  useEffect(() => {
    fetchInrList();
  }, [sortOrder]);

  const fetchInrList = async (order = sortOrder) => {
    try {
      setInrLoading(true);
      setInrError(null);

      const [res, resData] = await Promise.all([
        getBuyInrDepositList(order), // socket
        getBuyInrDeposit(), // api
      ]);

      setInrList(res.data?.data || []);
      setInr(resData.data?.data || {});
    } catch (err) {
      setInrError("Failed to load deposit options. Please try again.");
      console.error(err);
    } finally {
      setInrLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === "INR") fetchInrList(sortOrder);
  }, [activeTab]);

  const handleSortToggle = () => {
    const newOrder = sortOrder === "asc" ? "desc" : "asc";
    setSortOrder(newOrder);
    fetchInrList(newOrder);
  };

  const handleUsdtDeposit = async () => {
    if (!amount || !pin) return;
    if (pin.length !== 6) return;
    try {
      setLoading(true);
      const res = await createUsdtDeposit({
        network,
        pin,
        amount: Number(amount),
      });
      const depositData = res.data.data;
      navigate("/usdt-deposits", { state: depositData });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleBuyInr = (item) => {
    const incomeAmount = Math.floor((item.amount * item.percentage) / 100);
    const totalQuota = item.amount + incomeAmount;

    const orderData = {
      orderId: item._id,
      amount: item.amount,
      upiId: item.upiId,
      upiName: item.name,
      percentage: item.percentage,
      income: incomeAmount,
      quota: totalQuota,
    };

    // Save full order data
    localStorage.setItem(`orderDetails_${item._id}`, JSON.stringify(orderData));

    // Save active order id (VERY IMPORTANT)
    localStorage.setItem("activeOrderId", item._id);

    navigate("/order-detail");
  };
  return (
    <div
      className="min-h-screen text-white pb-24 md:pb-6"
      style={{ backgroundColor: theme.bg }}
    >
      <div className="max-w-6xl mx-auto md:pt-10 md:px-6">
        {/* Header */}
        <div
          className="flex items-center justify-between p-6 bg-[#111827]/80 backdrop-blur-md sticky top-0 z-50 md:rounded-t-[2rem] border-b md:border md:border-b-0"
          style={{ borderColor: theme.border }}
        >
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-white/5 rounded-full transition-all"
            />
            <h1 className="text-xl md:text-2xl font-bold tracking-tight">
              Deposit Funds
            </h1>
          </div>
          <div className="hidden md:flex items-center gap-2 text-[10px] uppercase tracking-widest text-emerald-500 font-bold">
            <ShieldCheck size={16} /> Secure Protocol
          </div>
        </div>

        {/* ── IMPORTANT GUIDE — header ke niche, full width ── */}

        {/* Content Area */}
        <div
          className="flex flex-col lg:flex-row gap-0 lg:gap-6 bg-[#111827]/30 md:border md:border-t-0 md:rounded-b-[2rem] overflow-hidden"
          style={{ borderColor: theme.border }}
        >
          {/* LEFT SIDE */}
          <div
            className="flex-1 p-6 md:p-10 border-r"
            style={{ borderColor: `${theme.border}55` }}
          >
            {/* Tab Switcher */}
            <div
              className="flex p-1.5 rounded-2xl mb-6 max-w-sm mx-auto lg:mx-0"
              style={{
                backgroundColor: theme.bg,
                border: `1px solid ${theme.border}`,
              }}
            >
              {["USDT", "INR"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-3 rounded-xl font-black text-sm transition-all duration-300 ${activeTab === tab ? "shadow-xl scale-[1.02]" : "text-gray-500 hover:text-white"}`}
                  style={{
                    backgroundColor:
                      activeTab === tab ? theme.primary : "transparent",
                    color: activeTab === tab ? theme.bg : "",
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>

            {activeTab === "USDT" ? (
              <div className="space-y-6 max-w-xl animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Amount */}
                  <div className="space-y-2">
                    <label
                      className="text-[10px] font-bold uppercase tracking-widest px-1"
                      style={{ color: theme.textMuted }}
                    >
                      Amount
                    </label>
                    <div className="relative group">
                      <input
                        type="text"
                        inputMode="numeric"
                        placeholder="0.00"
                        value={amount}
                        // onChange={(e) => {
                        //   const value = e.target.value.replace(/\D/g, "");
                        //   setAmount(value);
                        // }}
                        onChange={(e) => {
                          let value = e.target.value;

                          // sirf numbers aur ek decimal allow karega
                          value = value.replace(/[^0-9.]/g, "");

                          // multiple dots remove
                          const parts = value.split(".");
                          if (parts.length > 2) {
                            value = parts[0] + "." + parts.slice(1).join("");
                          }

                          setAmount(value);
                        }}
                        className="w-full bg-[#0B1118] border-2 rounded-2xl p-4 outline-none"
                        style={{ borderColor: theme.border }}
                      />
                      <span
                        className="absolute right-4 top-4 font-black text-sm"
                        style={{ color: theme.primary }}
                      >
                        USDT
                      </span>
                    </div>
                  </div>

                  {/* Network Dropdown */}
                  <div className="space-y-2" ref={dropdownRef}>
                    <label
                      className="text-[10px] font-bold uppercase tracking-widest px-1"
                      style={{ color: theme.textMuted }}
                    >
                      Network
                    </label>
                    <div className="relative">
                      <div
                        onClick={() =>
                          setNetworkDropdownOpen(!networkDropdownOpen)
                        }
                        className="w-full bg-[#0B1118] border-2 rounded-2xl p-4 flex justify-between items-center cursor-pointer hover:border-emerald-500/40 transition-all"
                        style={{
                          borderColor: networkDropdownOpen
                            ? theme.primary
                            : theme.border,
                        }}
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className="text-[10px] font-black px-2 py-0.5 rounded-full"
                            style={{
                              backgroundColor: `${theme.primary}20`,
                              color: theme.primary,
                            }}
                          >
                            {network}
                          </span>
                          <span className="font-bold text-sm text-gray-300">
                            {network}
                          </span>
                        </div>
                        <ChevronDown
                          size={18}
                          style={{ color: theme.primary }}
                          className={`transition-transform duration-300 ${networkDropdownOpen ? "rotate-180" : ""}`}
                        />
                      </div>

                      {networkDropdownOpen && (
                        <div
                          className="absolute top-full left-0 right-0 mt-2 rounded-2xl overflow-hidden z-50 shadow-2xl"
                          style={{
                            backgroundColor: "#0d1520",
                            border: `1px solid ${theme.border}`,
                          }}
                        >
                          {NETWORKS.map((net) => (
                            <div
                              key={net}
                              onClick={() => {
                                setNetwork(net);
                                setNetworkDropdownOpen(false);
                              }}
                              className="flex items-center justify-between px-4 py-3.5 cursor-pointer transition-all hover:bg-white/5"
                              style={{
                                backgroundColor:
                                  network === net
                                    ? `${theme.primary}10`
                                    : "transparent",
                              }}
                            >
                              <div className="flex items-center gap-3">
                                <span
                                  className="text-[9px] font-black px-2 py-0.5 rounded-full"
                                  style={{
                                    backgroundColor:
                                      network === net
                                        ? `${theme.primary}25`
                                        : "#ffffff10",
                                    color:
                                      network === net
                                        ? theme.primary
                                        : "#9CA3AF",
                                  }}
                                >
                                  {net}
                                </span>
                                <span
                                  className={`text-sm font-bold ${network === net ? "text-white" : "text-gray-400"}`}
                                >
                                  {net}
                                </span>
                              </div>
                              {network === net && (
                                <CheckCircle2
                                  size={15}
                                  style={{ color: theme.primary }}
                                />
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* 6-digit Transaction PIN */}
                <div className="space-y-2">
                  <label
                    className="text-[10px] font-bold uppercase tracking-widest px-1"
                    style={{ color: theme.textMuted }}
                  >
                    Transaction Pin{" "}
                    <span className="text-gray-600 normal-case">
                      (6 digits)
                    </span>
                  </label>
                  <input
                    type="password"
                    inputMode="numeric"
                    placeholder="••••••"
                    value={pin}
                    maxLength={6}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, "");
                      setPin(val);
                    }}
                    className="w-full bg-[#0B1118] border-2 rounded-2xl p-4 outline-none text-center tracking-[0.5em] text-lg"
                    style={{
                      borderColor:
                        pin.length === 6 ? theme.primary : theme.border,
                    }}
                  />
                  {pin.length > 0 && pin.length < 6 && (
                    <p className="text-[10px] text-amber-500 px-1">
                      {6 - pin.length} more digit{6 - pin.length > 1 ? "s" : ""}{" "}
                      required
                    </p>
                  )}
                </div>

                <button
                  onClick={handleUsdtDeposit}
                  disabled={loading || pin.length !== 6 || !amount}
                  className="w-full py-5 rounded-[1.5rem] font-black text-lg transition-all active:scale-95"
                  style={{
                    backgroundColor: theme.primary,
                    color: theme.bg,
                    opacity: loading || pin.length !== 6 || !amount ? 0.5 : 1,
                  }}
                >
                  {loading ? "Processing..." : "CONFIRM DEPOSIT"}
                </button>

                <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-dashed border-emerald-500/30 bg-emerald-500/5">
                  <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                    {guideContent.map((text, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-[11px] sm:text-xs leading-relaxed text-gray-400"
                      >
                        {text}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="space-y-6 animate-in fade-in duration-500">
                <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                    <Trophy size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-indigo-300">
                      Complete a task to earn
                    </p>
                    <p className="text-[11px] text-gray-500 font-medium">
                      Commission and Bonus rewards daily
                    </p>
                  </div>
                </div>

                {/* Sort + Refresh */}
                <div className="flex items-center justify-between px-2">
                  <button
                    onClick={handleSortToggle}
                    disabled={inrLoading}
                    className="flex items-center gap-2 text-gray-500 text-xs font-bold hover:text-gray-300 transition-colors disabled:opacity-50"
                  >
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-300 ${sortOrder === "desc" ? "rotate-180" : ""}`}
                    />
                    <span>
                      {sortOrder === "asc" ? "Low to High" : "High to Low"}
                    </span>
                  </button>
                  {inr?.status && (
                    <button
                      onClick={() => handleBuyInr(inr?.lastData)}
                      disabled={inrLoading}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600/90 text-white text-xs font-black shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 transition-all active:scale-95 disabled:opacity-60"
                    >
                      <RefreshCw
                        size={14}
                        className={inrLoading ? "animate-spin" : ""}
                      />
                      Processing
                    </button>
                  )}
                </div>

                {inrError && (
                  <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium">
                    {inrError}
                  </div>
                )}

                {inrLoading && inrList.length === 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="bg-[#0B1118] border-2 rounded-[1.5rem] p-6 animate-pulse"
                        style={{ borderColor: theme.border }}
                      >
                        <div className="h-6 bg-gray-800 rounded mb-3 w-1/2" />
                        <div className="h-4 bg-gray-800 rounded mb-2 w-3/4" />
                        <div className="h-4 bg-gray-800 rounded w-1/2" />
                      </div>
                    ))}
                  </div>
                )}

                {(!inrLoading || inrList.length > 0) && !inrError && (
                  <div
                    className={`grid grid-cols-1 md:grid-cols-2 gap-4 transition-opacity duration-300 ${inrLoading ? "opacity-50 pointer-events-none" : "opacity-100"}`}
                  >
                    {inrList.map((item) => {
                      const incomeAmt = Math.floor(
                        (item.amount * item.percentage) / 100,
                      );
                      const totalQuota = item.amount + incomeAmt;
                      return (
                        <div
                          key={item._id}
                          className="bg-[#0B1118] border-2 rounded-[1.5rem] p-6 hover:border-indigo-500/50 transition-all group relative overflow-hidden"
                          style={{ borderColor: theme.border }}
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="text-xl font-black mb-1 group-hover:text-indigo-400 transition-colors">
                                ₹{item.amount} INR
                              </h3>
                              <div className="flex flex-col gap-1">
                                <p className="text-xs font-bold text-gray-500">
                                  Income{" "}
                                  <span className="text-indigo-400 ml-1">
                                    ₹{incomeAmt} ({item.percentage}%)
                                  </span>
                                </p>
                                <p className="text-xs font-bold text-[#00D395]">
                                  Quota +₹{totalQuota}
                                </p>
                              </div>
                            </div>
                            <button
                              onClick={() => handleBuyInr(item)}
                              className="px-8 py-2.5 rounded-xl bg-[#00D395] text-white text-sm font-black shadow-lg shadow-indigo-600/20 hover:scale-105 transition-all active:scale-95"
                            >
                              Buy
                            </button>
                          </div>
                        </div>
                      );
                    })}

                    {inrList.length === 0 && (
                      <div className="col-span-2 text-center text-gray-500 py-12 text-sm">
                        No deposit options available.
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      <MobileBottomNav />
    </div>
  );
};

export default DepositPage;
