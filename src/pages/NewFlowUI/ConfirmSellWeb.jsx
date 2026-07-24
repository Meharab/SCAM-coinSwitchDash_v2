import React, { useState, useEffect } from "react";
import {
  CheckCircle,
  ShieldCheck,
  ChevronDown,
  ChevronRight,
  ArrowLeft,
  Clock,
} from "lucide-react";
import MobileBottomNav from "../../components/new/MobileBottomNav";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { getBank, getUpi, submitSellOrder } from "../../api/auth";

const ConfirmSellWeb = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    method = "IMPS",
    methodKey = "imps",
    rate = 103,
    amount = 1500,
    assetType = "USDT",
  } = location.state || {};

  console.log("amount", amount);

  const isUpiMethod = method === "UPI";

  const theme = {
    bg: "#080C10",
    card: "#121820",
    neon: "#00FF9D",
    border: "#1F2937",
    textMuted: "#94A3B8",
  };

  // UPI ke liye
  const [upiList, setUpiList] = useState([]);
  const [selectedUpi, setSelectedUpi] = useState(null);
  const [upiDropdown, setUpiDropdown] = useState(false);

  // Bank ke liye
  const [banks, setBanks] = useState([]);
  const [selectedBank, setSelectedBank] = useState(null);
  const [bankDropdown, setBankDropdown] = useState(false);

  const [pin, setPin] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [timing, setTiming] = useState("");

  // ── Fetch based on method ─────────────────────────────────────────────────
  useEffect(() => {
    console.log("methodKey", methodKey);
    const time =
      methodKey === "upi"
        ? "20 minutes to 1 hour"
        : methodKey === "imps"
          ? "30 minutes to 1 hour"
          : methodKey === "cdm"
            ? "1 hour to 2 hours"
            : methodKey === "rtgs"
              ? "10 minutes to 30 minutes"
              : null;

    setTiming(time);
    if (isUpiMethod) {
      // UPI list fetch karo
      getUpi()
        .then((res) => {
          const raw = res?.data?.data;

          const list = Array.isArray(raw)
            ? raw
            : Array.isArray(raw?.upiList)
              ? raw.upiList
              : [];

          // const filtered = list.filter(
          //   (u) => u && !u.isDisable && !u.isDeleted,
          // );

          setUpiList(list);

          if (list.length > 0) {
            setSelectedUpi(list[0]);
          }
        })
        .catch((err) => console.error("Get UPI error:", err))
        .finally(() => setLoading(false));
    } else {
      // Bank list fetch karo
      getBank()
        .then((res) => {
          const raw = res?.data?.data || res?.data;

          const list = Array.isArray(raw)
            ? raw
            : Array.isArray(raw?.bankList)
              ? raw.bankList
              : [];

          // const filtered = list.filter(
          //   (b) => b && !b.isDisable && !b.isDeleted,
          // );

          setBanks(list);

          if (list.length > 0) {
            setSelectedBank(list[0]);
          }
        })
        .catch((err) => console.error("Get bank error:", err))
        .finally(() => setLoading(false));
    }
  }, [isUpiMethod]);

  const handleSubmit = async () => {
    setError("");
    setSuccess("");

    if (isUpiMethod && !selectedUpi) {
      setError("Please select a UPI ID.");
      return;
    }
    if (!isUpiMethod && !selectedBank) {
      setError("Please select a bank account.");
      return;
    }

    setSubmitting(true);
    try {
      // UPI ke liye alag payload, bank ke liye alag
      const paymentPayload = isUpiMethod
        ? {
            methodType: "UPI",
            label: selectedUpi?.name,
            details: {
              upiId: selectedUpi?.upi,
            },
            isPrimary: true,
          }
        : {
            methodType: "BANK_TRANSFER",
            label: selectedBank.bankName,
            details: {
              accountNumber: selectedBank.accountNumber,
              ifsc: selectedBank.ifscCode,
              accountHolderName: selectedBank.accountHolderName,
            },
            isPrimary: true,
          };

      await submitSellOrder({
        amount,
        pin: pin,
        walletType: assetType,
        assetSymbol: methodKey,
        paymentMethods: paymentPayload,
      });

      setSuccess("Sell order submitted successfully!");
      setTimeout(() => navigate("/dashboard"), 2000);
    } catch (err) {
      console.error("Sell order error:", err);
      setError(
        err?.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const totalReceive = (amount.toFixed(2) * rate).toFixed(2);

  return (
    <motion.div
      initial={{ x: "100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: "-100%", opacity: 0 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      style={{ backgroundColor: theme.bg }}
      className="min-h-screen font-sans text-white pb-24 md:pb-6"
    >
      {/* MOBILE HEADER */}
      <div className="md:hidden flex items-center p-4 border-b border-gray-800">
        <ArrowLeft
          size={20}
          className="mr-4 cursor-pointer"
          onClick={() => navigate(-1)}
        />
        <h1 className="text-lg font-bold">Confirm Sell</h1>
      </div>

      <div className="max-w-6xl mx-auto md:pt-10 px-4 md:px-16">
        {/* WEB TITLE */}
        <div className="hidden md:block mb-6">
          <h2 className="text-lg font-bold tracking-wider text-[#00FF9D]">
            CONFIRM SELL ORDER
          </h2>
        </div>

        <div
          style={{ backgroundColor: theme.card, borderColor: theme.border }}
          className="rounded-2xl shadow-xl border flex flex-col md:flex-row overflow-hidden"
        >
          {/* ── LEFT: Order Summary ── */}
          <div
            style={{ borderColor: theme.border }}
            className="md:w-1/2 p-6 md:p-8 border-b md:border-b-0 md:border-r"
          >
            <div className="flex flex-col md:flex-row items-center md:items-start gap-3 mb-8 md:mb-6 text-center md:text-left">
              <div className="bg-[#00FF9D]/10 p-3 rounded-full mb-2 md:mb-0">
                <CheckCircle
                  style={{ color: theme.neon }}
                  className="w-8 h-8 md:w-5 md:h-5"
                />
              </div>
              <div>
                <h1 className="text-xl md:text-lg font-bold">
                  Confirm Your Sell Order
                </h1>
                <p className="md:hidden text-xs text-gray-500 font-bold mt-1 uppercase tracking-tighter flex items-center justify-center gap-1">
                  <ShieldCheck size={12} className="text-[#00FF9D]" /> Order
                  Summary
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex justify-between items-center md:block border-b border-gray-800/50 pb-4 md:border-0 md:pb-0">
                <p
                  style={{ color: theme.textMuted }}
                  className="text-sm md:text-xs uppercase flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-blue-500 md:hidden"></span>{" "}
                  Selling
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl md:text-4xl font-black">
                    {Number(amount).toFixed(2)}
                  </span>
                  <span
                    style={{ color: theme.neon }}
                    className="text-sm md:text-lg font-bold"
                  >
                    {assetType}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center md:block border-b border-gray-800/50 pb-4 md:border-0 md:pb-0">
                <p
                  style={{ color: theme.textMuted }}
                  className="text-sm md:text-xs uppercase"
                >
                  Rate
                </p>
                <p className="text-xl font-bold ">
                  ₹{rate}.00{" "}
                  <span className="text-xs font-normal text-gray-400">
                    ({method})
                  </span>
                </p>
              </div>

              <div className="flex justify-between items-center md:block pt-2">
                <p
                  style={{ color: theme.textMuted }}
                  className="text-sm md:text-xs font-bold md:mb-1"
                >
                  Total Receive:
                </p>
                <p
                  style={{ color: theme.neon }}
                  className="text-2xl md:text-3xl font-black"
                >
                  ₹{totalReceive}
                </p>
              </div>
            </div>
          </div>

          {/* ── RIGHT: UPI / Bank + PIN + Submit ── */}
          <div className="md:w-1/2 p-6 md:p-8 bg-black/20">
            {/* ── UPI METHOD ── */}
            {isUpiMethod ? (
              <>
                <label className="text-xs font-bold mb-3 uppercase tracking-widest text-gray-400 block">
                  Transfer via UPI:
                </label>
                <div className="relative mb-6">
                  {loading ? (
                    <div
                      className="h-16 rounded-xl animate-pulse"
                      style={{ backgroundColor: "#1A232E" }}
                    />
                  ) : upiList.length === 0 ? (
                    <div className="p-4 rounded-xl border border-gray-700 bg-[#1A232E] text-sm text-gray-400">
                      No UPI IDs found.{" "}
                      <span
                        className="text-[#00FF9D] cursor-pointer underline"
                        onClick={() =>
                          navigate("/payment-methods", {
                            state: { type: "upi" },
                          })
                        }
                      >
                        Add one
                      </span>
                    </div>
                  ) : (
                    <>
                      <div
                        onClick={() => setUpiDropdown(!upiDropdown)}
                        className="cursor-pointer p-4 rounded-xl border border-gray-700 flex justify-between items-center bg-[#1A232E]"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-green-900/30 flex items-center justify-center">
                            <span className="text-green-400 font-black text-xs">
                              UPI
                            </span>
                          </div>
                          <div>
                            <p className="font-bold text-sm">
                              {selectedUpi?.name}
                            </p>
                            <p className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">
                              {selectedUpi?.upi}
                            </p>
                          </div>
                        </div>
                        <ChevronDown size={18} className="text-gray-500" />
                      </div>

                      {upiDropdown && (
                        <div className="absolute w-full mt-2 rounded-xl border border-gray-700 bg-[#121820] shadow-2xl z-20 overflow-hidden">
                          {upiList.map((upiItem, idx) => (
                            <div
                              key={upiItem._id || idx}
                              onClick={() => {
                                setSelectedUpi(upiItem);
                                setUpiDropdown(false);
                              }}
                              className="p-4 cursor-pointer hover:bg-green-600/10 border-b border-gray-800 last:border-0 flex items-center gap-3"
                            >
                              <div className="w-7 h-7 rounded-lg bg-green-900/30 flex items-center justify-center flex-shrink-0">
                                <span className="text-green-400 font-black text-[10px]">
                                  UPI
                                </span>
                              </div>
                              <div>
                                <p className="font-bold text-sm">
                                  {upiItem?.name}
                                </p>
                                <p className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">
                                  {upiItem?.upi}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              </>
            ) : (
              /* ── BANK METHOD ── */
              <>
                <label className="text-xs font-bold mb-3 uppercase tracking-widest text-gray-400 block">
                  Transfer to Bank:
                </label>
                <div className="relative mb-6">
                  {loading ? (
                    <div
                      className="h-16 rounded-xl animate-pulse"
                      style={{ backgroundColor: "#1A232E" }}
                    />
                  ) : banks.length === 0 ? (
                    <div className="p-4 rounded-xl border border-gray-700 bg-[#1A232E] text-sm text-gray-400">
                      No bank accounts found.{" "}
                      <span
                        className="text-[#00FF9D] cursor-pointer underline"
                        onClick={() =>
                          navigate("/payment-methods", {
                            state: { type: "bank" },
                          })
                        }
                      >
                        Add one
                      </span>
                    </div>
                  ) : (
                    <>
                      <div
                        onClick={() => setBankDropdown(!bankDropdown)}
                        className="cursor-pointer p-4 rounded-xl border border-gray-700 flex justify-between items-center bg-[#1A232E]"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-green-900/30 flex items-center justify-center">
                            <ShieldCheck size={16} className="text-green-500" />
                          </div>
                          <div>
                            <p className="font-bold text-sm">
                              {selectedBank?.bankName}
                            </p>
                            <p className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">
                              A/c • {selectedBank?.accountNumber?.slice(-4)}
                            </p>
                          </div>
                        </div>
                        <ChevronDown size={18} className="text-gray-500" />
                      </div>

                      {bankDropdown && (
                        <div className="absolute w-full mt-2 rounded-xl border border-gray-700 bg-[#121820] shadow-2xl z-20 overflow-hidden">
                          {banks.map((bank, idx) => (
                            <div
                              key={idx}
                              onClick={() => {
                                setSelectedBank(bank);
                                setBankDropdown(false);
                              }}
                              className="p-4 cursor-pointer hover:bg-blue-600/10 border-b border-gray-800 last:border-0"
                            >
                              <p className="font-bold text-sm">
                                {bank.bankName}
                              </p>
                              <p className="text-xs text-gray-500">
                                A/c • {bank.accountNumber?.slice(-4)} |{" "}
                                {bank.accountHolderName}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              </>
            )}

            {/* PIN Input */}
            <div className="mb-8">
              <label className="block text-xs font-bold uppercase mb-3 text-gray-400">
                Enter Transaction PIN
              </label>

              <input
                type="password"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength="6"
                placeholder="Enter PIN"
                value={pin}
                onChange={(e) => {
                  const val = e.target.value;
                  if (/^\d*$/.test(val)) {
                    setPin(val);
                  }
                }}
                className="w-full h-14 px-4 text-center tracking-[8px] text-xl font-black rounded-xl border border-gray-700 bg-black/40 focus:border-[#00FF9D] outline-none transition-all"
              />
            </div>

            {/* Error / Success */}
            {error && (
              <p className="mb-4 text-xs font-semibold text-red-400 bg-red-400/10 border border-red-400/20 px-4 py-2 rounded-xl">
                ⚠️ {error}
              </p>
            )}
            {success && (
              <p className="mb-4 text-xs font-semibold bg-[#00FF9D]/10 border border-[#00FF9D]/20 px-4 py-2 rounded-xl text-[#00FF9D]">
                ✅ {success}
              </p>
            )}

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={submitting || !!success}
              style={{ backgroundColor: theme.neon }}
              className="w-full py-4 text-black font-black rounded-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 uppercase tracking-widest text-sm shadow-lg shadow-[#00FF9D]/10 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? "Processing..." : "Submit Sell Order"}
              {!submitting && <ChevronRight size={18} />}
            </button>

            <div className="mt-6 overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-br from-[#1A232E] to-[#121820] p-4 shadow-xl">
              <div className="flex items-center gap-3">
                {/* Animated Radar Icon */}
                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00FF9D]/10">
                  <div className="absolute h-2 w-2 animate-ping rounded-full bg-[#00FF9D]"></div>
                  <Clock size={18} className="text-[#00FF9D]" />
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-black uppercase tracking-[0.15em] text-gray-500">
                      Estimated Settlement
                    </p>
                    <span className="rounded-full bg-blue-500/10 px-2 py-0.5 text-[9px] font-bold uppercase text-blue-400">
                      {methodKey}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm font-bold text-white">
                    Approx. <span className="text-[#00FF9D]">{timing}</span>
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-2 border-t border-gray-800/50 pt-3">
                <ShieldCheck size={12} className="text-gray-500" />
                <p className="text-[10px] text-gray-500">
                  Secure transfer via encrypted gateway
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <MobileBottomNav />
    </motion.div>
  );
};

export default ConfirmSellWeb;
