import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  ArrowLeft,
  Clock,
  Copy,
  Upload,
  ShieldCheck,
  HelpCircle,
  CheckCircle2,
  Loader2,
  Smartphone,
  Building2,
} from "lucide-react";
import MobileBottomNav from "../../components/new/MobileBottomNav";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { saveBuyRequest, saveSellRequest, uploadImage } from "../../api/auth";

const theme = {
  bg: "#0B1118",
  card: "#111827",
  neon: "#00D395",
  border: "#1F2937",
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
    <div
      className="border rounded-3xl p-8 text-center max-w-xs mx-4 shadow-2xl"
      style={{ backgroundColor: theme.card, borderColor: theme.border }}
    >
      <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-4">
        <Clock size={32} className="text-red-400" />
      </div>
      <h2 className="text-lg font-black text-white mb-2">
        Payment Time Expired
      </h2>
      <p className="text-sm text-gray-400 mb-6">
        The 15-minute payment window has ended. This order has been
        automatically cancelled.
      </p>
      <button
        onClick={onRedirect}
        className="w-full py-3 rounded-xl font-black uppercase tracking-widest text-sm"
        style={{ backgroundColor: theme.neon, color: theme.bg }}
      >
        Back to P2P List
      </button>
    </div>
  </motion.div>
);

const CompletePayment = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { orderData, txType, selectedMethod, inputAmount, inrTotal } =
    location.state || {};

  const isBuy = txType === "buy";
  const [expired, setExpired] = useState(false);

  const handleExpire = useCallback(() => setExpired(true), []);
  // const { display, isWarning, isUrgent, progress } = useCountdown(handleExpire);

  const { display, isWarning, isUrgent, progress } = useCountdown(
    handleExpire,
    orderData.expiresAt,
  );

  const [hash, setHash] = useState("");
  const [pin, setPin] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef(null);
  const [copiedField, setCopiedField] = useState("");

  // Timer colors
  const timerColor = isWarning ? "#ef4444" : isUrgent ? "#f59e0b" : theme.neon;
  const timerBg = isWarning
    ? "rgba(239,68,68,0.1)"
    : isUrgent
      ? "rgba(245,158,11,0.1)"
      : `${theme.neon}15`;
  const timerBorder = isWarning
    ? "rgba(239,68,68,0.3)"
    : isUrgent
      ? "rgba(245,158,11,0.3)"
      : `${theme.neon}30`;

  // ─── Copy ─────────────────────────────────────────────────────────────
  // const handleCopy = (text) => {
  //   navigator.clipboard.writeText(text).then(() => {
  //     setCopied(true);
  //     setTimeout(() => setCopied(false), 2000);
  //   });
  // };

  const handleCopy = (text, fieldName) => {
    if (!text) return;

    // Clipboard mein copy karein
    navigator.clipboard.writeText(text);

    // Feedback show karne ke liye
    setCopiedField(fieldName);

    // 2 second baad icon reset karein
    setTimeout(() => {
      setCopiedField("");
    }, 2000);
  };

  // ─── Upload image file → get URL ──────────────────────────────────────
  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImagePreview(URL.createObjectURL(file));
    setImageUrl("");
    setError("");
    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await uploadImage(formData);
      const url = res.data?.data?.imageUrl || "";
      if (!url) throw new Error("No URL received");
      setImageUrl(url);
    } catch {
      setError("Image upload failed. Please try again.");
      setImagePreview(null);
    } finally {
      setUploadingImage(false);
    }
  };

  // ─── Submit ───────────────────────────────────────────────────────────
  const handlePaid = async () => {
    setError("");
    setSuccess("");
    if (!hash.trim()) {
      setError("Please enter UTR / Transaction ID.");
      return;
    }

    if (hash.length !== 12) {
      setError("UTR must be exactly 12 digits.");
      return;
    }

    if (!pin.trim()) {
      setError("Please enter your PIN.");
      return;
    }
    if (!imageUrl) {
      setError("Please upload payment screenshot.");
      return;
    }
    if (pin.length !== 6) {
      setError("Transaction PIN must be exactly 6 digits.");
      return;
    }

    setLoading(true);
    try {
      if (isBuy) {
        await saveBuyRequest({
          orderId: orderData._id,
          hash: hash.trim(),
          image: imageUrl,
          pin: pin.trim(),
          methodId: selectedMethod._id,
        });
      } else {
        const formatPaymentMethod = (method) => {
          if (method.methodType === "UPI") {
            return {
              methodType: "UPI",
              label: method.label,
              details: {
                upiId: method.details?.upiId,
              },
              isPrimary: method.isPrimary ?? false,
            };
          }

          if (method.methodType === "BANK_TRANSFER") {
            return {
              methodType: "BANK_TRANSFER",
              label: method.label,
              details: {
                accountNumber: method.details?.accountNumber,
                ifsc: method.details?.ifsc,
                accountHolderName: method.details?.accountHolderName,
              },
              isPrimary: method.isPrimary ?? false,
            };
          }
        };
        await saveSellRequest({
          orderId: orderData._id,
          paymentMethods: [formatPaymentMethod(selectedMethod)], // ✅ ARRAY
          hash: hash.trim(),
          image: imageUrl,
          pin: pin.trim(),
        });
      }
      setSuccess("Request submitted successfully!");
      setTimeout(() => navigate("/p2p-transactions"), 1000);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  // ─── Payment method display ───────────────────────────────────────────
  const isUpiMethod = selectedMethod?.methodType === "UPI";

  const upiId = selectedMethod?.details?.upiId;

  const accountNumber = selectedMethod?.details?.accountNumber;
  const bankName = selectedMethod?.details?.bankName;
  const holderName = selectedMethod?.details?.accountHolderName;
  const ifsc = selectedMethod?.details?.ifsc;

  return (
    <motion.div
      initial={{ x: "100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: "-100%", opacity: 0 }}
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
        className="px-4 py-5 flex items-center justify-between border-b sticky top-0 z-50 shadow-lg"
        style={{ backgroundColor: theme.card, borderColor: theme.border }}
      >
        <div className="flex items-center gap-4">
          <ArrowLeft
            size={22}
            style={{ color: theme.neon }}
            className="cursor-pointer"
            onClick={() => navigate(-1)}
          />
          <h1 className="text-md font-bold">
            {isBuy ? "Complete Payment" : "Confirm Sell"}
          </h1>
        </div>

        {/* Live Timer */}
        <div className="flex items-center gap-3">
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg border"
            style={{ backgroundColor: timerBg, borderColor: timerBorder }}
          >
            <Clock size={14} style={{ color: timerColor }} />
            <span
              className="text-[12px] font-black font-mono tracking-tighter"
              style={{ color: timerColor }}
            >
              {display}
            </span>
            <span
              className="text-[10px] font-bold"
              style={{ color: timerColor }}
            >
              left
            </span>
          </div>
          <HelpCircle size={18} className="text-gray-500 hidden md:block" />
        </div>
      </header>

      {/* Progress bar */}
      <div className="h-0.5 w-full bg-[#1F2937]">
        <div
          className="h-full transition-all duration-1000"
          style={{ width: `${progress}%`, backgroundColor: timerColor }}
        />
      </div>

      <main className="max-w-6xl mx-auto p-4 md:py-10">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* LEFT: Order Summary */}
          <div className="w-full lg:w-1/2 space-y-4">
            <div
              className="p-6 rounded-3xl border"
              style={{
                backgroundColor: theme.card,
                borderColor: theme.border,
              }}
            >
              {/* Merchant */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg"
                  style={{ backgroundColor: theme.neon, color: theme.bg }}
                >
                  {orderData.name?.charAt(0)?.toUpperCase() || "M"}
                </div>
                <div>
                  <h3 className="text-sm font-bold flex items-center gap-1">
                    {orderData.name}
                    <ShieldCheck size={14} className="text-blue-400" />
                    <span className="text-[10px] text-gray-500 ml-1 font-medium">
                      Verified
                    </span>
                  </h3>
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-tight">
                    P2P {isBuy ? "Buy" : "Sell"} Order
                  </p>
                </div>
              </div>

              {/* Summary Box */}
              <div
                className="p-5 rounded-2xl border bg-[#0B1118]"
                style={{ borderColor: theme.border }}
              >
                <div
                  className="flex items-center gap-2 mb-4"
                  style={{ color: theme.neon }}
                >
                  <div
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: theme.neon }}
                  />
                  <span className="text-[10px] font-black uppercase tracking-widest">
                    Order Summary
                  </span>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] text-gray-500 font-medium">
                      {isBuy ? "Amount to Pay" : "Amount to Sell"}
                    </span>
                    <span className="text-base font-black">
                      {isBuy
                        ? `₹${inrTotal}`
                        : `${inputAmount} ${orderData.walletType}`}
                    </span>
                  </div>
                  <div
                    className="flex justify-between items-center border-t border-dashed pt-3"
                    style={{ borderColor: theme.border }}
                  >
                    <span className="text-[11px] text-gray-500 font-medium">
                      {isBuy ? `You Will Receive` : "You Will Receive"}
                    </span>
                    <span
                      className="text-sm font-bold"
                      style={{ color: theme.neon }}
                    >
                      {isBuy
                        ? `${inputAmount} ${orderData.walletType}`
                        : `₹${inrTotal}`}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pt-1">
                    <span className="text-[11px] text-gray-500 font-medium">
                      Rate
                    </span>
                    <span className="text-[11px] font-medium text-gray-300">
                      ₹{orderData.rate} per {orderData.walletType}
                    </span>
                  </div>
                </div>
              </div>

              {/* Payment Method Card */}
              {selectedMethod && (
                <div
                  className="mt-4 p-4 rounded-xl border"
                  style={{
                    borderColor: `${theme.neon}33`,
                    backgroundColor: `${theme.neon}08`,
                  }}
                >
                  <p
                    className="text-[10px] font-black uppercase tracking-widest mb-3"
                    style={{ color: theme.neon }}
                  >
                    {isBuy ? "Pay To" : "Receiving Via"}
                  </p>

                  <div className="flex items-start gap-3">
                    {/* Icon Section */}
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center border flex-shrink-0"
                      style={{
                        borderColor: theme.border,
                        backgroundColor: theme.bg,
                      }}
                    >
                      {isUpiMethod ? (
                        <Smartphone size={15} style={{ color: theme.neon }} />
                      ) : (
                        <Building2 size={15} style={{ color: theme.neon }} />
                      )}
                    </div>

                    {/* Content Section */}
                    <div className="flex-1 min-w-0">
                      {isUpiMethod ? (
                        <div className="flex items-center justify-between gap-2 w-full">
                          {/* Left Content */}
                          <div className="flex flex-col min-w-0 flex-1">
                            {/* <p className="text-sm font-bold truncate">
                              Holder Name: {selectedMethod?.label || "ID"}
                            </p> */}

                            <p className="text-sm font-bold truncate">
                              Name: {selectedMethod?.label || "ID"}
                            </p>

                            <p className="text-sm font-bold truncate">
                              UPI • {upiId}
                            </p>
                          </div>

                          {/* Copy Button */}
                          <button
                            onClick={() => handleCopy(upiId, "upi")}
                            className="flex items-center gap-1 text-[10px] font-bold px-3 py-1.5 rounded-lg border transition-all shrink-0"
                            style={{
                              color: theme.neon,
                              borderColor: `${theme.neon}33`,
                              backgroundColor: `${theme.neon}10`,
                            }}
                          >
                            {copiedField === "upi" ? (
                              <>
                                <CheckCircle2
                                  size={13}
                                  style={{ color: theme.neon }}
                                />
                              </>
                            ) : (
                              <>
                                <Copy
                                  size={13}
                                  className="text-gray-500 opacity-60 hover:opacity-100"
                                />
                              </>
                            )}
                          </button>
                        </div>
                      ) : (
                        /* --- BANK UI: Multiple Copy Buttons --- */
                        <div className="space-y-3">
                          {/* Account Number */}
                          <div className="flex items-center justify-between group">
                            <div>
                              <p className="text-[9px] text-gray-500 uppercase tracking-wider">
                                Bank Name
                              </p>
                              <p className="text-[12px] font-mono font-bold text-gray-200">
                                {bankName}
                              </p>
                            </div>
                            <button
                              onClick={() => handleCopy(bankName, "bank")}
                              className="p-2 hover:bg-white/5 rounded-md transition-colors"
                            >
                              {copiedField === "bank" ? (
                                <CheckCircle2
                                  size={13}
                                  style={{ color: theme.neon }}
                                />
                              ) : (
                                <Copy
                                  size={13}
                                  className="text-gray-500 opacity-60 hover:opacity-100"
                                />
                              )}
                            </button>
                          </div>

                          <div className="flex items-center justify-between group border-t border-white/5 pt-2">
                            <div>
                              <p className="text-[9px] text-gray-500 uppercase tracking-wider">
                                Account Number
                              </p>
                              <p className="text-[12px] font-mono font-bold text-gray-200">
                                {accountNumber}
                              </p>
                            </div>
                            <button
                              onClick={() => handleCopy(accountNumber, "acc")}
                              className="p-2 hover:bg-white/5 rounded-md transition-colors"
                            >
                              {copiedField === "acc" ? (
                                <CheckCircle2
                                  size={13}
                                  style={{ color: theme.neon }}
                                />
                              ) : (
                                <Copy
                                  size={13}
                                  className="text-gray-500 opacity-60 hover:opacity-100"
                                />
                              )}
                            </button>
                          </div>

                          {/* IFSC Code */}
                          <div className="flex items-center justify-between group border-t border-white/5 pt-2">
                            <div>
                              <p className="text-[9px] text-gray-500 uppercase tracking-wider">
                                IFSC Code
                              </p>
                              <p className="text-[12px] font-bold text-gray-200">
                                {ifsc}
                              </p>
                            </div>
                            <button
                              onClick={() => handleCopy(ifsc, "ifsc")}
                              className="p-2 hover:bg-white/5 rounded-md transition-colors"
                            >
                              {copiedField === "ifsc" ? (
                                <CheckCircle2
                                  size={13}
                                  style={{ color: theme.neon }}
                                />
                              ) : (
                                <Copy
                                  size={13}
                                  className="text-gray-500 opacity-60 hover:opacity-100"
                                />
                              )}
                            </button>
                          </div>

                          {/* Holder Name */}
                          <div className="flex items-center justify-between group border-t border-white/5 pt-2">
                            <div>
                              <p className="text-[9px] text-gray-500 uppercase tracking-wider">
                                Beneficiary Name
                              </p>
                              <p className="text-[12px] font-bold text-gray-200">
                                {holderName || "-"}
                              </p>
                            </div>
                            <button
                              onClick={() => handleCopy(holderName, "name")}
                              className="p-2 hover:bg-white/5 rounded-md transition-colors"
                            >
                              {copiedField === "name" ? (
                                <CheckCircle2
                                  size={13}
                                  style={{ color: theme.neon }}
                                />
                              ) : (
                                <Copy
                                  size={13}
                                  className="text-gray-500 opacity-60 hover:opacity-100"
                                />
                              )}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Payment Proof */}
          <div className="w-full lg:w-1/2 space-y-4">
            <div
              className="p-6 rounded-3xl border"
              style={{
                backgroundColor: theme.card,
                borderColor: theme.border,
              }}
            >
              <h4 className="text-[11px] font-black text-gray-500 uppercase tracking-widest mb-5">
                {isBuy ? "Submit Payment Proof" : "Confirm & Submit"}
              </h4>

              <div className="space-y-4">
                {/* UTR */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-500 uppercase ml-1">
                    UTR / Transaction ID
                  </label>
                  <input
                    type="number"
                    placeholder="Enter your UTR / Transaction ID"
                    value={hash}
                    onChange={(e) => {
                      const value = e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 12);
                      setHash(value);
                    }}
                    className="w-full bg-[#0B1118] border p-4 rounded-xl text-sm font-medium outline-none focus:border-[#00D395] transition-all"
                    style={{ borderColor: theme.border }}
                  />
                </div>

                {/* PIN */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-500 uppercase ml-1">
                    Transaction PIN
                  </label>
                  <input
                    type="password"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    placeholder="Enter 6-digit PIN"
                    value={pin}
                    maxLength={6}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, "");
                      setPin(value);
                    }}
                    className="w-full bg-[#0B1118] border p-4 rounded-xl text-sm font-medium outline-none focus:border-[#00D395] transition-all"
                    style={{ borderColor: theme.border }}
                  />
                  {/* Live counter */}
                  <p
                    className="text-[10px] text-right mr-1"
                    style={{ color: pin.length === 6 ? theme.neon : "#6b7280" }}
                  >
                    {pin.length}/6
                  </p>
                </div>

                {/* Screenshot Upload */}
                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase ml-1 block mb-2">
                    Payment Screenshot
                  </label>
                  <div
                    onClick={() =>
                      !uploadingImage && fileInputRef.current?.click()
                    }
                    className="border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all"
                    style={{
                      borderColor: imageUrl ? theme.neon : theme.border,
                      backgroundColor: "#0B1118",
                    }}
                  >
                    <input
                      type="file"
                      accept="image/*"
                      ref={fileInputRef}
                      onChange={handleImageChange}
                      className="hidden"
                    />

                    {!imagePreview && !uploadingImage && (
                      <>
                        <Upload size={22} style={{ color: theme.neon }} />
                        <div className="text-center">
                          <p className="text-[11px] font-bold uppercase">
                            Attach Payment Screenshot
                          </p>
                          <p className="text-[9px] text-gray-500">
                            Tap to select image file
                          </p>
                        </div>
                      </>
                    )}

                    {uploadingImage && (
                      <div className="flex flex-col items-center gap-2">
                        <Loader2
                          size={22}
                          className="animate-spin"
                          style={{ color: theme.neon }}
                        />
                        <p className="text-[10px] text-gray-400">
                          Uploading image...
                        </p>
                      </div>
                    )}

                    {imagePreview && !uploadingImage && (
                      <div className="w-full text-center">
                        <img
                          src={imagePreview}
                          alt="Payment proof"
                          className="h-28 object-contain mx-auto rounded-xl mb-2"
                        />
                        {imageUrl ? (
                          <p
                            className="text-[10px] font-bold flex items-center justify-center gap-1"
                            style={{ color: theme.neon }}
                          >
                            <CheckCircle2 size={12} /> Uploaded — tap to change
                          </p>
                        ) : (
                          <p className="text-[10px] text-red-400">
                            Upload failed — tap to retry
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Error / Success */}
                {error && (
                  <p className="text-xs font-semibold text-red-400 bg-red-400/10 border border-red-400/20 px-4 py-2.5 rounded-xl">
                    ⚠️ {error}
                  </p>
                )}
                {success && (
                  <p
                    className="text-xs font-semibold px-4 py-2.5 rounded-xl"
                    style={{
                      color: theme.neon,
                      backgroundColor: `${theme.neon}10`,
                      border: `1px solid ${theme.neon}30`,
                    }}
                  >
                    ✅ {success}
                  </p>
                )}

                {/* Submit */}
                <button
                  onClick={handlePaid}
                  disabled={loading || uploadingImage || expired}
                  className="w-full py-5 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  style={{ backgroundColor: theme.neon, color: theme.bg }}
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />{" "}
                      Processing...
                    </>
                  ) : isBuy ? (
                    "I HAVE PAID"
                  ) : (
                    "CONFIRM SELL"
                  )}
                </button>

                <p className="text-center text-[9px] text-gray-600 font-medium px-4">
                  {isBuy
                    ? "Complete payment before timer ends to avoid cancellation."
                    : "Your funds will be released once the buyer confirms payment."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <MobileBottomNav />
    </motion.div>
  );
};

export default CompletePayment;
