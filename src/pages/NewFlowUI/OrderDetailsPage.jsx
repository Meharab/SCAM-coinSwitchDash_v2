import React, { useState, useEffect, useRef } from "react";
import {
  ArrowLeft,
  Clock,
  Copy,
  UploadCloud,
  Info,
  CheckCircle2,
  FileText,
  Smartphone,
} from "lucide-react";
import MobileBottomNav from "../../components/new/MobileBottomNav";
import { useNavigate, useLocation } from "react-router-dom";
import {
  cancelBuyInrDeposit,
  processBuyInrDeposit,
  submitInrDepositProof,
  uploadImage,
} from "../../api/auth";

const TIMER_SECONDS = 15 * 60;

const OrderDetailsPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state;
  // const hasCalled = useRef(false);
  const hasFetched = useRef(false);
  const timerRef = useRef(null);
  const cancelCalledRef = useRef(false);

  const storedOrderId = localStorage.getItem("activeOrderId");

  const orderId = state?.orderId || storedOrderId;

  const savedOrder =
    orderId && JSON.parse(localStorage.getItem(`orderDetails_${orderId}`));

  const orderData = state || savedOrder || {};

  // const
  // console.log("orderId", orderId);

  const theme = {
    bg: "#0B1118",
    card: "#111827",
    border: "#1F2937",
    primary: "#00D395",
  };

  // ---------------- TIMER ----------------
  const [timeLeft, setTimeLeft] = useState(0);
  const [newData, setNewData] = useState({});
  const isExpired = timeLeft === 0;

  useEffect(() => {
    if (!orderId) return;

    if (hasFetched.current) return; // prevents double call
    hasFetched.current = true;

    const fetchOrderDetails = async () => {
      try {
        console.log("orderId", orderData.orderId);

        const response = await processBuyInrDeposit({
          orderId: orderData.orderId,
        });

        const data = response?.data?.data;
        if (data && Object.keys(data).length > 0) {
          setNewData(data);
        }
      } catch (error) {
        console.error("Failed to fetch order details", error);
        setError("Failed to load order details.");
      }
    };

    fetchOrderDetails();
  }, [orderId]);

  useEffect(() => {
    if (typeof newData.expiresAt !== "number") return;

    const updateTimer = () => {
      const now = Date.now();
      const difference = Math.max(
        0,
        Math.floor((newData.expiresAt - now) / 1000),
      );

      setTimeLeft(difference);

      if (difference === 0 && !cancelCalledRef.current) {
        cancelCalledRef.current = true;
        cancelBuyInrDeposit({ orderId });
      }
    };

    updateTimer(); // run immediately

    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [newData?.expiresAt, orderId]);

  const formatTime = (secs) => {
    const m = String(Math.floor(secs / 60)).padStart(2, "0");
    const s = String(secs % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  // ---------------- EXIT POPUP ----------------
  const [showExitPopup, setShowExitPopup] = useState(false);
  const [pendingPath, setPendingPath] = useState(null);

  const safeNavigate = (path) => {
    if (isExpired || success) {
      navigate(path);
      return;
    }
    setPendingPath(path);
    setShowExitPopup(true);
  };

  const handleBackClick = () => {
    safeNavigate(-1);
  };

  const confirmLeave = async () => {
    setShowExitPopup(false);

    if (!cancelCalledRef.current) {
      cancelCalledRef.current = true;
      try {
        await cancelBuyInrDeposit({ orderId });
      } catch (err) {
        console.error(err);
      }
    }

    navigate("/deposit-page");
  };

  const stayOnPage = () => {
    setShowExitPopup(false);
    setPendingPath(null);
  };

  // ---------------- FORM STATE ----------------
  const [utr, setUtr] = useState("");
  const [transferPin, setTransferPin] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!newData?.upiId && !newData?.name) return;

    const textToCopy = `${newData?.name || ""} - ${newData?.upiId || ""}`;
    navigator.clipboard.writeText(textToCopy);

    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleImageUpload = async (file) => {
    try {
      setImageLoading(true);
      setError("");
      const formData = new FormData();
      formData.append("file", file);
      const res = await uploadImage(formData);
      const url = res?.data?.data?.imageUrl;
      setImageUrl(url);
      setImagePreview(url);
    } catch {
      setError("Image upload failed. Please try again.");
    } finally {
      setImageLoading(false);
    }
  };

  const handleSubmit = async () => {
    setError("");

    if (!utr || !transferPin || !imageUrl) {
      setError("Please fill all fields and upload screenshot.");
      return;
    }

    if (utr.length !== 12) {
      setError("UTR must be exactly 12 digits.");
      return;
    }

    if (isExpired) {
      setError("Payment time has expired.");
      return;
    }

    try {
      setLoading(true);
      await submitInrDepositProof({
        orderId,
        hash: utr,
        upi: newData?.upiId,
        upiHolder: newData?.name,
        rate: newData?.percentage,
        realAmount: newData?.amount,
        image: imageUrl,
        pin: transferPin,
      });

      setSuccess("Payment proof submitted successfully!");
      cancelCalledRef.current = true;

      setTimeout(() => navigate("/deposit-page"), 1500);
    } catch (err) {
      setError(
        err?.response?.data?.message || "Submission failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitDepositCancel = async () => {
    if (!orderId) return;

    try {
      setLoading(true);

      await cancelBuyInrDeposit({
        orderId: orderId,
      });

      navigate("/deposit-page");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const handlePopState = (e) => {
      if (!isExpired && !success) {
        e.preventDefault();
        setShowExitPopup(true);
        window.history.pushState(null, "", window.location.pathname);
      }
    };

    window.history.pushState(null, "", window.location.pathname);
    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [isExpired, success]);

  // ---------------- UI ----------------
  const timerColor = isExpired
    ? "#6B7280"
    : timeLeft <= 60
      ? "#ef4444"
      : timeLeft <= 180
        ? "#f59e0b"
        : "#ef4444";

  const timerBg = isExpired ? "rgba(107,114,128,0.1)" : "rgba(239,68,68,0.1)";

  const timerBorder = isExpired
    ? "rgba(107,114,128,0.2)"
    : "rgba(239,68,68,0.2)";

  return (
    <div
      className="min-h-screen text-white pb-24 md:pb-6"
      style={{ backgroundColor: theme.bg }}
    >
      {/* ✅ Header - Screenshot jaisa design */}
      <header
        className="sticky top-0 z-[100] px-4 py-4 flex items-center justify-between border-b shadow-xl"
        style={{ backgroundColor: theme.card, borderColor: theme.border }}
      >
        <div className="flex items-center gap-3">
          <button
            className="p-1 hover:bg-white/5 rounded-full"
            // onClick={() => navigate(-1)}
            onClick={handleBackClick}
          >
            <ArrowLeft size={24} style={{ color: theme.primary }} />
          </button>
          <h1 className="text-lg font-black uppercase tracking-tight">
            Order Details
          </h1>
        </div>

        {/* ✅ Timer - Screenshot jaisa red badge */}
        <div
          className="flex items-center gap-2 px-3 py-1.5 rounded-full border"
          style={{ backgroundColor: timerBg, borderColor: timerBorder }}
        >
          <Clock size={13} style={{ color: timerColor }} />
          <span
            className="text-[11px] font-black font-mono tracking-tight"
            style={{ color: timerColor }}
          >
            {isExpired ? "EXPIRED" : formatTime(timeLeft)}
          </span>
        </div>
      </header>

      {/* Progress bar */}
      <div className="h-0.5 w-full bg-[#1F2937]">
        <div
          className="h-full transition-all duration-1000"
          style={{
            width: `${(timeLeft / TIMER_SECONDS) * 100}%`,
            backgroundColor: timerColor,
          }}
        />
      </div>

      <main className="max-w-6xl mx-auto p-3 md:p-8 lg:p-12">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* LEFT: Order & Payment Form */}
          <div className="flex-1 space-y-4">
            {/* ✅ Order Summary Card */}
            <div
              className="rounded-2xl p-5 border"
              style={{ backgroundColor: theme.card, borderColor: theme.border }}
            >
              <div className="flex items-center gap-2 mb-4 pb-2 border-b border-[#1F2937]">
                <FileText size={16} style={{ color: theme.primary }} />
                <h3 className="text-sm font-extrabold uppercase tracking-wide text-[#00D395]">
                  Order Summary
                </h3>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold  tracking-wide text-gray-300">
                    Order Amount:
                  </span>
                  <span className="text-lg font-black tracking-tight">
                    ₹{newData?.amount || "—"}
                  </span>
                </div>

                {/* ✅ income aur percentage dono show karo */}
                {orderData?.income !== undefined && (
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-semibold  tracking-wide text-gray-300">
                      Percentage:
                    </span>
                    <span className="text-xs font-bold text-[#00D395]">
                      {newData?.percentage}%
                    </span>
                  </div>
                )}

                {orderData?.quota !== undefined && (
                  <div className="flex justify-between items-center pt-2 border-t border-[#1F2937]">
                    <span className="text-xs font-semibold  tracking-wide text-gray-300 font-bold uppercase">
                      Total Quota:
                    </span>
                    <span className="text-sm font-black text-[#00D395]">
                      {" "}
                      ₹
                      {(
                        (newData?.amount * newData?.percentage) / 100 +
                        newData?.amount
                      ).toFixed(2)}
                    </span>
                  </div>
                )}

                <div className="flex justify-between items-center text-[10px] pt-1">
                  <span className="text-xs font-semibold  tracking-wide text-gray-300">
                    Order ID: #{orderId?.slice(-8)?.toUpperCase() || "—"}
                  </span>
                  <span className="flex items-center gap-1 text-amber-500 font-bold">
                    ● Pending Payment
                  </span>
                </div>
              </div>
            </div>

            {/* ✅ Payment Details Card */}
            <div
              className="rounded-2xl p-6 border shadow-xl"
              style={{ backgroundColor: theme.card, borderColor: theme.border }}
            >
              {/* Header Section */}
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-xs font-black uppercase tracking-widest text-[#00D395]">
                  Payment Details
                </h3>
                <div className="h-1.5 w-12 bg-[#00D395]/20 rounded-full overflow-hidden">
                  <div className="h-full bg-[#00D395] w-1/3" />
                </div>
              </div>

              <div className="space-y-3">
                {/* Main Container */}
                <div className="bg-[#0B1118] p-5 rounded-2xl border border-[#1F2937] transition-all hover:border-[#2563EB]/40">
                  {/* Name Row */}
                  <div className="flex flex-col mb-4">
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter mb-1">
                      Receiver Name
                    </span>
                    <span className="text-sm font-semibold text-white tracking-wide">
                      {newData?.name || "Not Available"}
                    </span>
                  </div>

                  {/* Separator Line */}
                  <div className="h-[1px] w-full bg-gray-800 mb-4" />

                  {/* UPI Row + Button Side by Side */}
                  <div className="flex items-end justify-between gap-4">
                    <div className="flex flex-col flex-1 min-w-0">
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter mb-1">
                        UPI ID / VPA
                      </span>
                      <span className="text-base font-black text-[#00D395] break-all leading-tight">
                        {newData?.upiId || "—"}
                      </span>
                    </div>

                    {/* Copy Button - Modern & Compact */}
                    <button
                      onClick={handleCopy}
                      className={`flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black transition-all active:scale-90 shadow-lg ${
                        copied
                          ? "bg-[#00D395] text-black shadow-[#00D395]/20"
                          : "bg-[#2563EB] text-white shadow-[#2563EB]/20"
                      }`}
                    >
                      {copied ? (
                        <CheckCircle2 size={14} strokeWidth={3} />
                      ) : (
                        <Copy size={14} strokeWidth={3} />
                      )}
                      {copied ? "COPIED" : "COPY"}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Important Note */}
            <div
              className="w-full rounded-xl sm:rounded-2xl p-4 sm:p-5 border"
              style={{ backgroundColor: "#1a1200", borderColor: "#92400e55" }}
            >
              <h3 className="text-[11px] sm:text-xs font-bold uppercase text-amber-500 mb-3 tracking-widest">
                ⚠ IMPORTANT GUIDE (INR)
              </h3>

              <ul className="space-y-2">
                {[
                  "Verify UPI ID & receiver name before payment.",
                  "Confirmation usually takes 5–10 minutes.",
                  "You can pay using any UPI app.",
                  "Send the exact order amount only.",
                  "Tokens will be credited after successful payment.",
                ].map((text, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-[11px] sm:text-xs text-amber-200/80 leading-relaxed"
                  >
                    <span className="text-amber-500 mt-[2px]">•</span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 pt-3 border-t border-amber-500/20">
                <p className="text-[11px] sm:text-xs font-semibold text-amber-400">
                  ⚠ Double-check all details. Transactions are non-reversible.
                </p>
              </div>
            </div>

            {/* ── Input Form ── */}
            <div className="space-y-3">
              {/* UTR */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-500 uppercase px-1">
                  Enter UTR / Transaction ID
                </label>
                <input
                  type="number"
                  placeholder="Enter 12 digit UTR number"
                  value={utr}
                  onChange={(e) => {
                    let value = e.target.value.toString();

                    // remove minus and decimals
                    value = value.replace(/[^0-9]/g, "");

                    // limit to 12 digits
                    if (value.length > 12) {
                      value = value.slice(0, 12);
                    }

                    setUtr(value);
                  }}
                  className="w-full bg-[#111827] border border-[#1F2937] p-4 rounded-xl text-sm outline-none focus:border-[#00D395] transition-all"
                />
              </div>

              {/* Screenshot Upload */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-500 uppercase px-1">
                  Proof of Payment
                </label>
                <label
                  className={`w-full py-4 rounded-xl bg-[#111827] border-2 border-dashed flex items-center justify-center gap-2 text-xs font-bold cursor-pointer transition-all ${imageUrl ? "border-[#00D395] text-[#00D395]" : "border-[#1F2937] text-gray-400 hover:border-[#00D395]"}`}
                >
                  <UploadCloud size={18} style={{ color: theme.primary }} />
                  {imageLoading
                    ? "Uploading..."
                    : imageUrl
                      ? "✓ Screenshot Uploaded"
                      : "Upload Screenshot"}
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
                  <img
                    src={imagePreview}
                    alt="preview"
                    className="mt-2 rounded-xl w-full h-40 object-cover border border-[#1F2937]"
                  />
                )}
              </div>

              {/* PIN */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-500 uppercase px-1">
                  Transaction Pin
                </label>
                <input
                  type="password"
                  placeholder="••••••"
                  inputMode="numeric"
                  maxLength={6}
                  value={transferPin}
                  onChange={(e) => setTransferPin(e.target.value)}
                  className="w-full bg-[#111827] border border-[#1F2937] p-4 rounded-xl text-center text-xl tracking-[1.5em] font-black outline-none focus:border-[#00D395]"
                />
              </div>

              {/* Error / Success */}
              {error && (
                <p className="text-xs font-semibold text-red-400 bg-red-400/10 border border-red-400/20 px-4 py-3 rounded-xl">
                  ⚠️ {error}
                </p>
              )}
              {success && (
                <p className="text-xs font-semibold bg-[#00D395]/10 border border-[#00D395]/20 px-4 py-3 rounded-xl text-[#00D395]">
                  ✅ {success}
                </p>
              )}

              <div className="flex flex-row gap-3 pt-2">
                {/* Cancel Button */}
                <button
                  onClick={handleSubmitDepositCancel}
                  disabled={loading || imageLoading}
                  className="flex-1 py-4 rounded-xl font-semibold transition-all duration-200 active:scale-95 disabled:opacity-50"
                  style={{
                    backgroundColor: "#2A3442",
                    color: "#F87171",
                    border: "1px solid #374151",
                  }}
                >
                  {loading ? "Cancelling..." : "Cancel Deposit"}
                </button>

                {/* <button
                  onClick={handleSubmit}
                  disabled={loading || imageLoading || isExpired}
                  className="w-full py-5 rounded-2xl font-black text-sm shadow-[0_10px_30px_rgba(0,211,149,0.2)] hover:translate-y-[-2px] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:translate-y-0"
                  style={{ backgroundColor: theme.primary, color: theme.bg }}
                >
                  {loading
                    ? "SUBMITTING..."
                    : isExpired
                      ? "ORDER EXPIRED"
                      : "CONFIRM PAYMENT"}
                </button> */}

                {/* Submit Button */}
                <button
                  onClick={handleSubmit}
                  disabled={loading || imageLoading || isExpired}
                  className="flex-1 py-4 rounded-xl font-bold transition-all duration-200 active:scale-95 disabled:opacity-50"
                  style={{
                    backgroundColor: isExpired ? "#374151" : theme.primary,
                    color: isExpired ? "#9CA3AF" : "#000",
                  }}
                >
                  {isExpired
                    ? "Deposit Expired"
                    : loading
                      ? "Submitting..."
                      : "Submit Deposit"}
                </button>
              </div>

              {!success && !error && !isExpired && (
                <p className="text-center text-[10px] text-gray-600">
                  Waiting for verification...
                </p>
              )}
            </div>
          </div>

          {/* RIGHT: Web Instruction Panel (desktop only) */}
          <div className="hidden lg:block w-[380px] space-y-6">
            <div className="p-8 rounded-[2.5rem] bg-[#111827] border border-[#1F2937]">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-[#00D395]/10 rounded-2xl text-[#00D395]">
                  <Info size={24} />
                </div>
                <h4 className="font-black text-xs uppercase tracking-tight">
                  Important
                  <br />
                  Note
                </h4>
              </div>
              <ul className="space-y-5">
                {[
                  "Transfer the exact order amount only.",
                  "Do not change the reference or remarks.",
                  "Payment validity is strictly 15 minutes.",
                  "Wrong UTR entry may delay processing.",
                ].map((text, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-xs text-gray-400 leading-relaxed"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-[#00D395] flex-shrink-0 mt-0.5"
                    />
                    {text}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-[2rem] bg-gradient-to-br from-[#111827] to-[#0B1118] border border-[#1F2937] flex items-center gap-4">
              <div className="p-3 bg-blue-500/10 rounded-full text-blue-500">
                <Smartphone size={20} />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase text-blue-400">
                  Need Help?
                </p>
                <p className="text-[10px] text-gray-500">
                  Contact support for payment issues.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {showExitPopup && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[999]">
          <div className="bg-[#111827] p-6 rounded-2xl w-[90%] max-w-sm border border-[#1F2937]">
            <h3 className="text-lg font-bold mb-3 text-white">
              Leave this page?
            </h3>
            <p className="text-sm text-gray-400 mb-6">
              Your deposit will be cancelled if you leave.
            </p>

            <div className="flex gap-3">
              <button
                onClick={stayOnPage}
                className="flex-1 py-3 rounded-xl bg-[#2A3442] text-white"
              >
                Stay
              </button>

              <button
                onClick={confirmLeave}
                className="flex-1 py-3 rounded-xl bg-red-500 text-white font-bold"
              >
                Leave
              </button>
            </div>
          </div>
        </div>
      )}
      <MobileBottomNav />
    </div>
  );
};

export default OrderDetailsPage;
