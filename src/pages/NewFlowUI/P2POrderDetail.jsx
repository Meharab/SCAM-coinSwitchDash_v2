import React, { useState, useEffect, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Smartphone, Building2, Clock } from "lucide-react";
import MobileBottomNav from "../../components/new/MobileBottomNav";
import { motion, AnimatePresence } from "framer-motion";
import {
  cancelP2PTransaction,
  getOrCreateP2PTransaction,
  saveSellRequest,
} from "../../api/auth";

const theme = {
  bg: "#080C10",
  card: "#121820",
  neon: "#00FF9D",
  border: "#1F2937",
  textMuted: "#94A3B8",
};

// ─── 15-min Countdown Hook ────────────────────────────────────────────────────
const TOTAL_SECONDS = 15 * 60;

const useCountdown = (onExpire, expiresAt) => {
  const getInitialSeconds = () => {
    if (!expiresAt) return 0;

    const remaining = Math.floor((expiresAt - Date.now()) / 1000);
    return remaining > 0 ? remaining : 0;
  };

  const [secondsLeft, setSecondsLeft] = useState(getInitialSeconds);

  useEffect(() => {
    if (!expiresAt) return;

    const interval = setInterval(() => {
      const remaining = Math.floor((expiresAt - Date.now()) / 1000);

      if (remaining <= 0) {
        clearInterval(interval);
        setSecondsLeft(0);
        onExpire();
      } else {
        setSecondsLeft(remaining);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [expiresAt, onExpire]);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  return {
    display: `${mm}:${ss}`,
    isWarning: secondsLeft <= 60,
    isUrgent: secondsLeft <= 180,
    progress: (secondsLeft / TOTAL_SECONDS) * 100,
  };
};

// ─── Expired Overlay ──────────────────────────────────────────────────────────
const ExpiredOverlay = ({ onRedirect }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-sm"
  >
    <div className="bg-[#121820] border border-[#1F2937] rounded-3xl p-8 text-center max-w-xs mx-4 shadow-2xl">
      <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-4">
        <Clock size={32} className="text-red-400" />
      </div>
      <h2 className="text-lg font-black text-white mb-2">Order Expired</h2>
      <p className="text-sm text-gray-400 mb-6">
        The 15-minute window has ended. This order has been automatically
        cancelled.
      </p>
      <button
        onClick={onRedirect}
        className="w-full py-3 rounded-xl font-black uppercase tracking-widest text-sm"
        style={{ backgroundColor: theme.neon, color: "#000" }}
      >
        Back to P2P List
      </button>
    </div>
  </motion.div>
);

// ─── Timer Badge Component ────────────────────────────────────────────────────
const TimerBadge = ({ display, isWarning, isUrgent }) => {
  const color = isWarning ? "#ef4444" : isUrgent ? "#f59e0b" : "#00FF9D";
  const bg = isWarning
    ? "rgba(239,68,68,0.1)"
    : isUrgent
      ? "rgba(245,158,11,0.1)"
      : "rgba(0,255,157,0.08)";
  const border = isWarning
    ? "rgba(239,68,68,0.25)"
    : isUrgent
      ? "rgba(245,158,11,0.25)"
      : "rgba(0,255,157,0.2)";

  return (
    <div
      className="flex items-center gap-2 px-3 py-1.5 rounded-full border"
      style={{ backgroundColor: bg, borderColor: border }}
    >
      <Clock size={13} style={{ color }} />
      <span
        className="text-xs font-mono font-black tracking-tighter"
        style={{ color }}
      >
        {display}
      </span>
    </div>
  );
};

// ─── BUY FLOW ────────────────────────────────────────────────────────────────
const BuyDetail = ({ order, onProceed, onCancel }) => {
  console.log("order", order);
  const [selectedMethodId, setSelectedMethodId] = useState(
    order.paymentMethods?._id || order.paymentMethods?.[0]?._id || null,
  );
  console.log("selectedMethodId", selectedMethodId);
  const [inputAmount, setInputAmount] = useState(order?.amount ?? 0);

  const selectedMethod = order.paymentMethods?.find(
    (pm) => pm._id === selectedMethodId,
  );
  const inrTotal = inputAmount
    ? (parseFloat(inputAmount) * parseFloat(order.rate)).toFixed(2)
    : "";

  return (
    <div className="space-y-5">
      {/* Amount Input */}
      {/* <div className="space-y-2">
        <label
          className="text-[11px] font-bold uppercase tracking-wider ml-1"
          style={{ color: theme.textMuted }}
        >
          Enter Amount ({order.walletType})
        </label>
        <div className="relative">
          <div className="w-full bg-black/40 border border-white/10 p-4 rounded-xl text-lg font-black text-white focus:border-[#00FF9D] outline-none transition-all">
            {inputAmount}
          </div>
          <span
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold uppercase"
            style={{ color: theme.textMuted }}
          >
            {order.walletType}
          </span>
        </div>
        {inrTotal && (
          <p className="text-xs ml-1" style={{ color: theme.textMuted }}>
            ≈ ₹{inrTotal}
          </p>
        )}
      </div> */}

      {/* Payment Methods from order */}
      {order.paymentMethods?.length > 0 && (
        <div className="space-y-2">
          <label
            className="text-[11px] font-bold uppercase tracking-wider ml-1"
            style={{ color: theme.textMuted }}
          >
            Select Payment Method
          </label>
          {order.paymentMethods.map((pm) => {
            const isUpi = pm.methodType === "UPI";
            const isSelected = selectedMethodId === pm._id;
            return (
              <div
                key={pm._id}
                onClick={() => setSelectedMethodId(pm._id)}
                className="flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all"
                style={{
                  borderColor: isSelected ? theme.neon : theme.border,
                  backgroundColor: isSelected
                    ? "rgba(0,255,157,0.05)"
                    : "rgba(0,0,0,0.3)",
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center border"
                    style={{
                      borderColor: theme.border,
                      backgroundColor: theme.card,
                    }}
                  >
                    {isUpi ? (
                      <Smartphone size={16} style={{ color: theme.neon }} />
                    ) : (
                      <Building2 size={16} style={{ color: theme.neon }} />
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase">
                      {isUpi ? `UPI` : "BANK"}
                    </p>
                    <p
                      className="text-[10px]"
                      style={{ color: theme.textMuted }}
                    >
                      {/* {isUpi
                        ? pm.details?.upiId
                        : `A/C: ${pm.details?.accountNumber} • ${pm.details?.ifsc}`} */}
                    </p>
                  </div>
                </div>
                <div
                  className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                  style={{
                    borderColor: isSelected ? theme.neon : "#374151",
                    backgroundColor: isSelected ? theme.neon : "transparent",
                  }}
                >
                  {isSelected && (
                    <div className="w-2 h-2 rounded-full bg-[#080C10]" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Total */}
      <div
        className="flex justify-between items-center py-3 px-4 rounded-xl border"
        style={{
          borderColor: theme.border,
          backgroundColor: "rgba(0,0,0,0.3)",
        }}
      >
        <span
          className="text-xs font-medium"
          style={{ color: theme.textMuted }}
        >
          Payable Amount
        </span>
        <span className="text-sm font-black text-white">
          {inrTotal ? `₹${inrTotal}` : "—"}
        </span>
      </div>

      <button
        onClick={() => {
          if (!selectedMethod) return;
          onProceed({ selectedMethod, inputAmount, inrTotal });
        }}
        disabled={!selectedMethodId}
        className="w-full py-4 rounded-xl font-black text-lg uppercase tracking-widest active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
        style={{ backgroundColor: theme.neon, color: "#000" }}
      >
        Proceed to Buy
      </button>
      <button
        onClick={onCancel}
        className="w-full py-3 rounded-xl font-bold text-sm uppercase tracking-widest border mt-3"
        style={{
          borderColor: "#ef4444",
          color: "#ef4444",
          backgroundColor: "rgba(239,68,68,0.05)",
        }}
      >
        Cancel Order
      </button>
      <p
        className="text-center text-[10px] font-medium"
        style={{ color: theme.textMuted }}
      >
        Complete within the timer to avoid cancellation.
      </p>
    </div>
  );
};

// ─── SELL FLOW ────────────────────────────────────────────────────────────────
const SellDetail = ({ order, onProceed, onCancel }) => {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [inputAmount, setInputAmount] = useState(order?.amount ?? 0);
  const [upiId, setUpiId] = useState("");
  const [upiName, setUpiName] = useState("");
  const [upiHolderName, setUpiHolderName] = useState("");
  const [bankForm, setBankForm] = useState({
    bankName: "",
    accountNumber: "",
    accountHolderName: "",
    ifscCode: "",
    branchName: "",
  });

  const inrTotal = inputAmount
    ? (parseFloat(inputAmount) * parseFloat(order.rate)).toFixed(2)
    : "";

  const handleProceed = async () => {
    setError("");
    setLoading(true);

    try {
      let savedMethod = null;

      if (paymentMethod === "upi") {
        if (!upiId.trim()) {
          setError("Please enter UPI ID.");
          setLoading(false);
          return;
        }
        if (upiHolderName.length < 3) {
          setError("UPI holder name must be at least 3 characters long.");
          setLoading(false);
          return;
        }
        savedMethod = {
          methodType: "UPI",
          label: upiHolderName || "UPI",
          details: {
            upiId: upiId.trim(),
            holderName: upiHolderName,
          },
          isPrimary: true,
        };
      } else {
        if (
          !bankForm.bankName ||
          !bankForm.accountNumber ||
          !bankForm.ifscCode
        ) {
          setError("Please fill all required bank fields.");
          setLoading(false);
          return;
        }

        if (bankForm.ifscCode.length !== 11) {
          setError("IFSC Code must be exactly 11 characters.");
          setLoading(false);
          return;
        }

        if (bankForm.bankName.length < 3) {
          setError("Bank name must be at least 3 characters long.");
          setLoading(false);
          return;
        }

        if (bankForm.branchName.length < 3) {
          setError("Branch name must be at least 3 characters long.");
          setLoading(false);
          return;
        }

        if (bankForm.accountHolderName.length < 3) {
          setError("Account holder name must be at least 3 characters long.");
          setLoading(false);
          return;
        }

        savedMethod = {
          methodType: "BANK_TRANSFER",
          label: bankForm.bankName,
          details: {
            bankName: bankForm.bankName,
            accountNumber: bankForm.accountNumber,
            ifscCode: bankForm.ifscCode,
            branchName: bankForm.branchName,
            accountHolderName: bankForm.accountHolderName,
          },
          isPrimary: true,
        };
      }

      const payload = {
        orderId: order._id,
        paymentMethods: [savedMethod],
      };

      await saveSellRequest(payload);
      setTimeout(() => {
        navigate("/p2p-transactions", {
          state: {
            tab: "sell",
          },
        });
      }, 1000);
    } catch (err) {
      console.log("err", err);
      setError(
        err?.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Amount */}
      {/* <div className="space-y-2">
        <label
          className="text-[11px] font-bold uppercase tracking-wider ml-1"
          style={{ color: theme.textMuted }}
        >
          Amount to Sell ({order.walletType})
        </label>
        <div className="relative">
          <div
            // type="number"
            // placeholder={`Max: ${order.amount}`}

            // onChange={(e) => setInputAmount(e.target.value)}
            className="w-full bg-black/40 border border-white/10 p-4 rounded-xl text-lg font-black text-white focus:border-[#00FF9D] outline-none transition-all"
          >
            {order?.amount}
          </div>
          <span
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold uppercase"
            style={{ color: theme.textMuted }}
          >
            {order.walletType}
          </span>
        </div>
        {inrTotal && (
          <p className="text-xs ml-1" style={{ color: theme.textMuted }}>
            You Receive ≈ ₹{inrTotal}
          </p>
        )}
      </div> */}

      {/* Payment Method Tabs */}
      <div>
        <label
          className="text-[11px] font-bold uppercase tracking-wider ml-1 block mb-3"
          style={{ color: theme.textMuted }}
        >
          Your Payment Method (to receive INR)
        </label>
        <div className="grid grid-cols-2 gap-3 mb-4">
          {[
            { key: "upi", Icon: Smartphone, label: "UPI" },
            { key: "bank", Icon: Building2, label: "Bank" },
          ].map(({ key, Icon, label }) => (
            <button
              key={key}
              onClick={() => {
                setPaymentMethod(key);
                setError("");
              }}
              className="flex items-center justify-center gap-2 py-3 rounded-xl border-2 transition-all"
              style={{
                borderColor:
                  paymentMethod === key ? theme.neon : "rgba(255,255,255,0.05)",
                backgroundColor:
                  paymentMethod === key
                    ? "rgba(0,255,157,0.05)"
                    : "rgba(0,0,0,0.2)",
              }}
            >
              <Icon
                size={16}
                style={{
                  color: paymentMethod === key ? theme.neon : theme.textMuted,
                }}
              />
              <span
                className={`font-bold text-sm ${paymentMethod === key ? "text-white" : "text-gray-500"}`}
              >
                {label}
              </span>
            </button>
          ))}
        </div>

        {paymentMethod === "upi" && (
          <div className="space-y-3">
            {[
              {
                label: "Account Holder's Name",
                placeholder: "Account Holder's Name",
                value: upiHolderName,
                onChange: setUpiHolderName,
              },
              {
                label: "UPI ID",
                placeholder: "example@upi",
                value: upiId,
                onChange: setUpiId,
              },
            ].map(({ label, placeholder, value, onChange }) => (
              <div key={label} className="space-y-1">
                <label
                  className="text-xs font-bold ml-1"
                  style={{ color: theme.textMuted }}
                >
                  {label}
                </label>
                <input
                  type="text"
                  placeholder={placeholder}
                  value={value}
                  onChange={(e) => onChange(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 p-3.5 rounded-xl focus:border-[#00FF9D] outline-none font-medium text-white"
                />
              </div>
            ))}
          </div>
        )}

        {paymentMethod === "bank" && (
          <div className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                {
                  label: "Bank Name",
                  placeholder: "Bank Name",
                  key: "bankName",
                },
                {
                  label: "Account Number",
                  placeholder: "Account Number",
                  key: "accountNumber",
                },
                {
                  label: "IFSC Code",
                  placeholder: "IFSC Code",
                  key: "ifscCode",
                },
                {
                  label: "Branch Name",
                  placeholder: "Branch Name",
                  key: "branchName",
                },
              ].map(({ label, placeholder, key }) => (
                <div key={key} className="space-y-1">
                  <label
                    className="text-xs font-bold ml-1"
                    style={{ color: theme.textMuted }}
                  >
                    {label}
                  </label>
                  {/* <input
                    type="text"
                    placeholder={placeholder}
                    value={bankForm[key]}
                    onChange={(e) =>
                      setBankForm({ ...bankForm, [key]: e.target.value })
                    }
                    className="w-full bg-black/40 border border-white/10 p-3.5 rounded-xl focus:border-[#00FF9D] outline-none text-white"
                  /> */}
                  <input
                    type="text"
                    placeholder={placeholder}
                    value={bankForm[key]}
                    maxLength={key === "ifscCode" ? 11 : undefined}
                    onChange={(e) => {
                      let value = e.target.value;

                      if (key === "ifscCode") {
                        value = value.toUpperCase().replace(/[^A-Z0-9]/g, "");
                      }

                      setBankForm({ ...bankForm, [key]: value });
                    }}
                    className={`w-full bg-black/40 p-3.5 rounded-xl outline-none text-white ${
                      key === "ifscCode" &&
                      bankForm.ifscCode.length > 0 &&
                      bankForm.ifscCode.length !== 11
                        ? "border border-red-500"
                        : "border border-white/10 focus:border-[#00FF9D]"
                    }`}
                  />
                </div>
              ))}
            </div>
            <div className="space-y-1">
              <label
                className="text-xs font-bold ml-1"
                style={{ color: theme.textMuted }}
              >
                Account Holder's Name
              </label>
              <input
                type="text"
                placeholder="Account Holder's Name"
                value={bankForm.accountHolderName}
                onChange={(e) =>
                  setBankForm({
                    ...bankForm,
                    accountHolderName: e.target.value,
                  })
                }
                className="w-full bg-black/40 border border-white/10 p-3.5 rounded-xl focus:border-[#00FF9D] outline-none font-medium text-white"
              />
            </div>
          </div>
        )}
      </div>

      {/* Summary */}
      <div
        className="flex justify-between items-center py-3 px-4 rounded-xl border"
        style={{
          borderColor: theme.border,
          backgroundColor: "rgba(0,0,0,0.3)",
        }}
      >
        <span
          className="text-xs font-medium"
          style={{ color: theme.textMuted }}
        >
          You Will Receive
        </span>
        <span className="text-lg font-black" style={{ color: theme.neon }}>
          {/* {inrTotal ? `₹${inrTotal}` : "—"} */}
          {(order?.rate * order?.amount).toFixed(2)}
        </span>
      </div>

      {error && (
        <p className="text-xs font-semibold text-red-400 bg-red-400/10 border border-red-400/20 px-4 py-2 rounded-xl">
          ⚠️ {error}
        </p>
      )}

      <button
        onClick={handleProceed}
        disabled={loading}
        className="w-full py-4 mt-2 rounded-xl font-black text-lg uppercase tracking-widest active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        style={{ backgroundColor: theme.neon, color: "black" }}
      >
        {loading ? "Processing..." : "Proceed to Sell"}
      </button>
      <button
        onClick={onCancel}
        className="w-full py-3 rounded-xl font-bold text-sm uppercase tracking-widest border mt-3"
        style={{
          borderColor: "#ef4444",
          color: "#ef4444",
          backgroundColor: "rgba(239,68,68,0.05)",
        }}
      >
        Cancel Order
      </button>
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
const P2POrderDetail = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { order, txType } = location.state || {
    order: {
      _id: "",
      name: "BTCX India",
      rate: "105.6",
      amount: "1500",
      walletType: "USDT",
      paymentMethods: [],
    },
    txType: "buy",
  };

  const [orderData, setOrderData] = useState(order);
  const [loadingOrder, setLoadingOrder] = useState(true);

  useEffect(() => {
    const initOrder = async () => {
      try {
        const oppositeType = txType === "sell" ? "SELL" : "BUY";
        const res = await getOrCreateP2PTransaction({
          id: order._id,
          type: oppositeType,
        });

        if (res?.data?.data) {
          setOrderData(res.data.data);
        }
      } catch (err) {
        console.log("initOrder error", err);
      } finally {
        setLoadingOrder(false);
      }
    };

    if (order?._id) {
      initOrder();
    }
  }, [order?._id]);

  const isBuy = txType === "buy";
  const [expired, setExpired] = useState(false);

  const handleExpire = useCallback(() => {
    setExpired(true);
  }, []);

  // const { display, isWarning, isUrgent, progress } = useCountdown(handleExpire);

  const { display, isWarning, isUrgent, progress } = useCountdown(
    handleExpire,
    orderData?.expiresAt,
  );

  const handleProceed = ({ selectedMethod, inputAmount, inrTotal }) => {
    navigate("/complete-payment", {
      state: { orderData, txType, selectedMethod, inputAmount, inrTotal },
    });
  };

  const handleCancelOrder = async () => {
    const confirm = window.confirm(
      "Are you sure you want to cancel this order?",
    );

    if (!confirm) return;

    try {
      await cancelP2PTransaction({ id: orderData._id });

      navigate("/p2p-list");
    } catch (err) {
      console.log("cancel error", err);
      alert("Failed to cancel order");
    }
  };

  return (
    <motion.div
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "-100%" }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="min-h-screen text-white pb-24 md:pb-6 font-sans"
      style={{ backgroundColor: theme.bg }}
    >
      {/* Expired Overlay */}
      <AnimatePresence>
        {expired && <ExpiredOverlay onRedirect={() => navigate("/p2p-list")} />}
      </AnimatePresence>

      {/* Header */}
      <header
        className="px-4 py-4 flex items-center justify-between border-b sticky top-0 z-50"
        style={{ backgroundColor: theme.card, borderColor: theme.border }}
      >
        <div className="flex items-center gap-4">
          <button onClick={handleCancelOrder}>
            <ArrowLeft size={22} style={{ color: theme.neon }} />
          </button>
          <h1 className="text-md font-bold tracking-tight">
            P2P {isBuy ? "Buy" : "Sell"} Order
          </h1>
        </div>
        <TimerBadge
          display={display}
          isWarning={isWarning}
          isUrgent={isUrgent}
        />
      </header>

      {/* Progress bar */}
      <div className="h-0.5 w-full bg-[#1F2937]">
        <div
          className="h-full transition-all duration-1000"
          style={{
            width: `${progress}%`,
            backgroundColor: isWarning
              ? "#ef4444"
              : isUrgent
                ? "#f59e0b"
                : theme.neon,
          }}
        />
      </div>

      <main className="max-w-6xl mx-auto p-4 md:p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Left: Order Summary */}
          <div className="w-full lg:w-5/12 space-y-3 lg:sticky lg:top-20 h-fit">
            <div
              className="p-4 rounded-2xl border"
              style={{ backgroundColor: theme.card, borderColor: theme.border }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center border font-bold text-lg"
                  style={{
                    backgroundColor: "rgba(0,255,157,0.1)",
                    borderColor: "rgba(0,255,157,0.2)",
                    color: theme.neon,
                  }}
                >
                  {orderData.name?.charAt(0)?.toUpperCase() || "M"}
                </div>
                <div>
                  <h3 className="text-base font-bold flex items-center gap-2">
                    {orderData.name}
                    <span
                      className="text-[10px] px-1.5 py-0.5 rounded font-black uppercase"
                      style={{ backgroundColor: theme.neon, color: "#000" }}
                    >
                      Verified
                    </span>
                  </h3>
                  <p
                    className="text-xs font-medium"
                    style={{ color: theme.textMuted }}
                  >
                    {isBuy ? "Seller" : "Buyer"}: {orderData.name}
                  </p>
                </div>
              </div>
              <div
                className="space-y-2 p-3 rounded-xl border"
                style={{
                  backgroundColor: "rgba(0,0,0,0.4)",
                  borderColor: "rgba(255,255,255,0.05)",
                }}
              >
                <div className="flex justify-between">
                  <span
                    className="text-sm font-medium"
                    style={{ color: theme.textMuted }}
                  >
                    {isBuy ? "Buying" : "Selling"}
                  </span>
                  <span className="font-bold">
                    {orderData.amount} {orderData.walletType}
                  </span>
                </div>
                <div
                  className="flex justify-between border-t pt-2"
                  style={{ borderColor: "rgba(255,255,255,0.05)" }}
                >
                  <span
                    className="text-sm font-medium"
                    style={{ color: theme.textMuted }}
                  >
                    Rate
                  </span>
                  <span className="font-bold">₹{orderData.rate}</span>
                </div>
                <div
                  className="flex justify-between border-t pt-2"
                  style={{ borderColor: "rgba(255,255,255,0.05)" }}
                >
                  <span
                    className="text-sm font-medium"
                    style={{ color: theme.textMuted }}
                  >
                    Total Value
                  </span>
                  <span
                    className="text-xl font-black"
                    style={{ color: theme.neon }}
                  >
                    ₹
                    {(
                      parseFloat(orderData.amount) * parseFloat(orderData.rate)
                    ).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="w-full lg:w-7/12">
            <div
              className="p-5 md:p-7 rounded-[2rem] border shadow-2xl"
              style={{ backgroundColor: theme.card, borderColor: theme.border }}
            >
              {isBuy ? (
                <BuyDetail
                  order={orderData}
                  onProceed={handleProceed}
                  onCancel={handleCancelOrder}
                />
              ) : (
                <SellDetail
                  order={orderData}
                  onProceed={handleProceed}
                  onCancel={handleCancelOrder}
                />
              )}
            </div>
          </div>
        </div>
      </main>
      <MobileBottomNav />
    </motion.div>
  );
};

export default P2POrderDetail;
