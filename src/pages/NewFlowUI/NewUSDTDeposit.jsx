import React, { useState, useEffect, useRef } from "react";
import {
  ArrowLeft,
  Copy,
  UploadCloud,
  CheckCircle2,
  Clock,
  Info,
  ShieldCheck,
} from "lucide-react";
import MobileBottomNav from "../../components/new/MobileBottomNav";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import {
  cancelUsdtDeposit,
  submitUsdtDepositProof,
  uploadImage,
} from "../../api/auth";

const NewUSDTDeposit = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const deposit = location.state;
  const [hash, setHash] = useState("");
  const [transferPin, setTransferPin] = useState("");
  const [pinError, setPinError] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState("");
  const [copied, setCopied] = useState(false);
  const cancelCalledRef = useRef(false);

  const theme = {
    bg: "#0B0E14",
    cardBg: "#161D26",
    accent: "#00D395",
    border: "#242F3E",
    textGray: "#8A939F",
    inputBg: "#1B232E",
  };

  const isExpired = timeLeft === 0;
  const timerColor = isExpired
    ? "#6B7280"
    : timeLeft <= 60
      ? "#ef4444"
      : timeLeft <= 180
        ? "#f59e0b"
        : "#00D395";
  const timerBg = isExpired ? "rgba(107,114,128,0.1)" : "rgba(0,211,149,0.1)";
  const timerBorder = isExpired
    ? "rgba(107,114,128,0.2)"
    : "rgba(0,211,149,0.3)";

  const handleCopy = async () => {
    if (!deposit?.walletAddress) return;
    await navigator.clipboard.writeText(deposit.walletAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatTime = (secs) => {
    const m = String(Math.floor(secs / 60)).padStart(2, "0");
    const s = String(secs % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  const handlePinChange = (e) => {
    const val = e.target.value.replace(/\D/g, "");
    if (val.length <= 6) {
      setTransferPin(val);
      setPinError(
        val.length > 0 && val.length < 6
          ? `${6 - val.length} more digit${6 - val.length > 1 ? "s" : ""} required`
          : "",
      );
    }
  };

  const handleImageUpload = async (file) => {
    try {
      setImageLoading(true);
      const formData = new FormData();
      formData.append("file", file);
      const res = await uploadImage(formData);
      const url = res?.data?.data?.imageUrl;
      setImageUrl(url);
      setImagePreview(url);
    } catch (err) {
      console.error("Image upload failed", err);
    } finally {
      setImageLoading(false);
    }
  };

  const handleSubmitDeposit = async () => {
    if (!hash || transferPin.length !== 6 || !imageUrl) return;
    try {
      setLoading(true);
      await submitUsdtDepositProof({
        depositId: deposit?.depositId,
        hash,
        image: imageUrl,
        pin: transferPin,
      });
      navigate("/deposit-page");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitDepositCancel = async () => {
    if (!deposit?.depositId) return;
    try {
      setLoading(true);
      await cancelUsdtDeposit({ depositId: deposit.depositId });
      navigate("/deposit-page");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!deposit?.expiresAt) return;
    const updateTimer = () => {
      const now = Date.now();
      const diff = deposit.expiresAt - now;
      if (diff <= 0) {
        setTimeLeft(0);
        if (!cancelCalledRef.current) {
          cancelCalledRef.current = true;
          handleSubmitDepositCancel();
        }
        return false;
      }
      setTimeLeft(Math.floor(diff / 1000));
      return true;
    };
    updateTimer();
    const interval = setInterval(() => {
      const shouldContinue = updateTimer();
      if (!shouldContinue) clearInterval(interval);
    }, 1000);
    return () => clearInterval(interval);
  }, [deposit?.expiresAt]);

  const guideItems = [
    `🔹 Send the fixed USDT deposit amount from your wallet. Add extra for blockchain gas fees.`,
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen pb-20 md:pb-10"
      style={{ backgroundColor: theme.bg, color: "white" }}
    >
      {/* Header - Sticky for better UX */}
      <header
        className="sticky top-0 z-30 flex items-center justify-between p-4 border-b md:px-8"
        style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-1 hover:bg-white/5 rounded-full transition-colors"
          >
            <ArrowLeft size={22} />
          </button>
          <h1 className="text-base md:text-lg font-bold">Deposit USDT</h1>
        </div>
        <div
          className="flex items-center gap-2 px-3 py-1.5 rounded-full border"
          style={{ backgroundColor: timerBg, borderColor: timerBorder }}
        >
          <Clock size={14} style={{ color: timerColor }} />
          <span
            className="text-xs font-black font-mono"
            style={{ color: timerColor }}
          >
            {isExpired ? "EXPIRED" : formatTime(timeLeft)}
          </span>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Instructions & QR */}
          <div className="lg:col-span-5 space-y-6">
            {/* Guide Card */}
            <div className="p-4 rounded-2xl border border-dashed border-emerald-500/30 bg-emerald-500/5">
              <div className="flex items-center gap-2 mb-2">
                <Info size={16} className="text-emerald-400" />
                <h4 className="font-black text-[10px] uppercase tracking-widest text-emerald-400">
                  Important Guide
                </h4>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                {guideItems[0]}
              </p>
            </div>

            {/* Payment Details Card */}
            <div
              className="rounded-3xl border p-6 md:p-8 space-y-6"
              style={{
                backgroundColor: theme.cardBg,
                borderColor: theme.border,
              }}
            >
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-4 border-b border-white/5">
                  <span className="text-sm text-gray-400 font-medium">
                    Network
                  </span>
                  <span className="text-sm font-bold bg-white/10 px-3 py-1 rounded-lg">
                    {deposit?.network}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-400 font-medium">
                    Amount
                  </span>
                  <span
                    className="text-xl font-black"
                    style={{ color: theme.accent }}
                  >
                    {deposit?.amount} USDT
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center py-4 space-y-4">
                <div className="bg-white p-3 rounded-2xl">
                  <QRCodeSVG value={deposit?.walletAddress || ""} size={160} />
                </div>
                <p className="text-[11px] text-gray-500 font-medium">
                  Scan QR or copy address below
                </p>
              </div>

              <div className="relative group">
                <div className="absolute -top-2.5 left-4 px-2 text-[10px] font-bold bg-[#161D26] text-gray-500 uppercase">
                  Wallet Address
                </div>
                <div
                  className="flex items-center gap-2 p-4 rounded-xl border transition-all"
                  style={{
                    backgroundColor: theme.inputBg,
                    borderColor: theme.border,
                  }}
                >
                  <span className="text-xs break-all flex-1 font-mono">
                    {deposit?.walletAddress}
                  </span>
                  <button
                    onClick={handleCopy}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all active:scale-95 ${copied ? "bg-emerald-500 text-black" : "bg-white/5 text-white hover:bg-white/10"}`}
                  >
                    {copied ? <CheckCircle2 size={14} /> : <Copy size={14} />}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form Submission */}
          <div className="lg:col-span-7">
            <div
              className="rounded-3xl border p-6 md:p-8 h-full space-y-6"
              style={{
                backgroundColor: theme.cardBg,
                borderColor: theme.border,
              }}
            >
              <h3 className="text-sm font-bold flex items-center gap-2 uppercase tracking-wider text-gray-400">
                <ShieldCheck size={18} className="text-emerald-500" />
                Transaction Proof
              </h3>

              <div className="space-y-5">
                {/* Hash Input */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-500 uppercase ml-1">
                    Transaction Hash
                  </label>
                  <input
                    type="text"
                    value={hash}
                    onChange={(e) => setHash(e.target.value)}
                    placeholder="Enter TXID / Hash"
                    className="w-full bg-[#1B232E] p-4 rounded-xl border border-[#242F3E] text-sm focus:border-[#00D395] outline-none transition-all"
                  />
                </div>

                {/* Upload Section */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-500 uppercase ml-1">
                    Payment Screenshot
                  </label>
                  <label className="w-full cursor-pointer group">
                    <div className="flex flex-col items-center justify-center p-6 rounded-xl border-2 border-dashed border-[#242F3E] bg-[#1B232E] group-hover:border-[#00D395]/50 transition-all">
                      <UploadCloud
                        size={24}
                        className="mb-2 text-gray-500 group-hover:text-[#00D395]"
                      />
                      <span className="text-sm font-medium text-gray-400">
                        {imageLoading
                          ? "Uploading..."
                          : imageUrl
                            ? "Change Screenshot ✓"
                            : "Click to Upload Screenshot"}
                      </span>
                    </div>
                    <input
                      type="file"
                      hidden
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) handleImageUpload(file);
                      }}
                    />
                  </label>
                  {imagePreview && (
                    <motion.img
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      src={imagePreview}
                      alt="preview"
                      className="mt-3 rounded-xl w-full h-44 object-cover border border-[#242F3E]"
                    />
                  )}
                </div>

                {/* Pin Section */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-500 uppercase ml-1">
                    Transfer PIN{" "}
                    <span className="normal-case opacity-60">(6 digits)</span>
                  </label>
                  <input
                    type="password"
                    inputMode="numeric"
                    placeholder="••••••"
                    value={transferPin}
                    maxLength={6}
                    onChange={handlePinChange}
                    className="w-full bg-[#1B232E] p-4 rounded-xl border text-center tracking-[0.5em] text-xl font-bold outline-none transition-all"
                    style={{
                      borderColor:
                        transferPin.length === 6 ? theme.accent : theme.border,
                    }}
                  />
                  {pinError && (
                    <p className="text-[10px] text-red-400 font-medium">
                      {pinError}
                    </p>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              {/* <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <button
                  onClick={handleSubmitDepositCancel}
                  disabled={loading || imageLoading}
                  className="flex-1 py-4 rounded-xl font-bold border border-red-500/20 bg-red-500/5 text-red-400 hover:bg-red-500/10 transition-all active:scale-95 disabled:opacity-50"
                >
                  {loading ? "Processing..." : "Cancel Deposit"}
                </button>
                <button
                  onClick={handleSubmitDeposit}
                  disabled={
                    loading ||
                    imageLoading ||
                    isExpired ||
                    transferPin.length !== 6
                  }
                  className="flex-1 py-4 rounded-xl font-black transition-all active:scale-95 disabled:opacity-40 disabled:grayscale"
                  style={{
                    backgroundColor: isExpired ? "#374151" : theme.accent,
                    color: isExpired ? "#9CA3AF" : "#000",
                  }}
                >
                  {isExpired
                    ? "EXPIRED"
                    : loading
                      ? "SUBMITTING..."
                      : "SUBMIT DEPOSIT"}
                </button>
              </div> */}

              {/* Buttons - Fixed for Mobile (Side-by-Side) */}
              <div className="flex flex-row gap-3 pt-2">
                <button
                  onClick={handleSubmitDepositCancel}
                  disabled={loading}
                  className="flex-1 py-4 rounded-xl text-xs font-bold border border-red-500/20 bg-red-500/5 text-red-500 active:scale-95 disabled:opacity-50"
                >
                  {loading ? "..." : "CANCEL"}
                </button>
                <button
                  onClick={handleSubmitDeposit}
                  disabled={
                    loading ||
                    isExpired ||
                    transferPin.length !== 6 ||
                    !imageUrl
                  }
                  className="flex-1 py-4 rounded-xl text-xs font-black active:scale-95 disabled:grayscale"
                  style={{
                    backgroundColor: isExpired ? "#374151" : theme.accent,
                    color: "#000",
                  }}
                >
                  {loading ? "SUBMITTING..." : "SUBMIT DEPOSIT"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <div className="md:hidden">
        <MobileBottomNav />
      </div>
    </motion.div>
  );
};

export default NewUSDTDeposit;
