import React, { useState } from "react";
import { ArrowLeft, Copy, UploadCloud, CheckCircle2, Hash } from "lucide-react";
import MobileBottomNav from "../../components/new/MobileBottomNav";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { submitInrDepositProof, uploadImage } from "../../api/auth";

const NewINRDeposit = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Data from DepositPage: { orderId, amount }
  const { orderId, amount } = location.state || {};

  const [hash, setHash] = useState("");
  const [transferPin, setTransferPin] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const theme = {
    bg: "#0B0E14",
    cardBg: "#161D26",
    accent: "#00D395",
    border: "#242F3E",
    textGray: "#8A939F",
  };

  // ── Upload Screenshot ─────────────────────────────────────────────────────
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
      setError("Image upload failed. Please try again.");
    } finally {
      setImageLoading(false);
    }
  };

  // ── Submit INR Deposit Proof ──────────────────────────────────────────────
  const handleSubmit = async () => {
    setError("");
    if (!hash || !transferPin || !imageUrl) {
      setError("Please fill all fields and upload screenshot.");
      return;
    }

    try {
      setLoading(true);
      await submitInrDepositProof({
        orderId, // from location.state
        hash,
        image: imageUrl,
        pin: transferPin,
      });
      setSuccess("Deposit proof submitted successfully!");
      setTimeout(() => navigate("/dashboard"), 1500);
    } catch (err) {
      console.error(err);
      setError(
        err?.response?.data?.message || "Submission failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ x: "100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: "-100%", opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="min-h-screen text-white"
      style={{ backgroundColor: theme.bg }}
    >
      <div className="max-w-6xl mx-auto md:p-6 lg:p-10 pb-24">
        {/* Header */}
        <header
          className="flex items-center justify-between p-5 border-b sticky top-0 z-50"
          style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
        >
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)}>
              <ArrowLeft size={22} />
            </button>
            <h1 className="text-lg font-semibold">INR Deposit Proof</h1>
          </div>
          {/* Amount badge */}
          {amount && (
            <div
              className="px-4 py-1.5 rounded-full text-sm font-black"
              style={{
                backgroundColor: `${theme.accent}20`,
                color: theme.accent,
                border: `1px solid ${theme.accent}40`,
              }}
            >
              ₹{amount} INR
            </div>
          )}
        </header>

        <div
          className="flex flex-col lg:flex-row mt-4 border"
          style={{
            borderColor: theme.border,
            backgroundColor: theme.cardBg + "80",
          }}
        >
          {/* FORM */}
          <div className="flex-1 p-6 md:p-10">
            <div className="max-w-md mx-auto space-y-6">
              {/* Order Info */}
              <div
                className="bg-[#1B232E] p-5 rounded-2xl border"
                style={{ borderColor: theme.border }}
              >
                <div className="flex justify-between text-sm">
                  <span style={{ color: theme.textGray }}>Order ID:</span>
                  <span className="font-mono text-xs truncate ml-4 max-w-[200px]">
                    {orderId}
                  </span>
                </div>
                <div className="flex justify-between mt-3">
                  <span style={{ color: theme.textGray }}>Amount:</span>
                  <span className="font-bold" style={{ color: theme.accent }}>
                    ₹{amount} INR
                  </span>
                </div>
              </div>

              {/* Transaction Hash */}
              <div className="space-y-1">
                <label
                  className="text-xs font-bold uppercase tracking-widest px-1"
                  style={{ color: theme.textGray }}
                >
                  Transaction Hash
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={hash}
                    onChange={(e) => setHash(e.target.value)}
                    placeholder="Enter Transaction Hash"
                    className="w-full bg-[#1B232E] p-4 rounded-xl border text-sm outline-none focus:border-[#00D395] transition-all pr-10"
                    style={{ borderColor: theme.border }}
                  />
                  <Hash
                    size={16}
                    className="absolute right-4 top-4"
                    style={{ color: theme.textGray }}
                  />
                </div>
              </div>

              {/* Upload Screenshot */}
              <div className="space-y-1">
                <label
                  className="text-xs font-bold uppercase tracking-widest px-1"
                  style={{ color: theme.textGray }}
                >
                  Payment Screenshot
                </label>
                <label
                  className="w-full cursor-pointer py-4 rounded-xl bg-[#1B232E] border flex items-center justify-center gap-2 transition-all hover:border-[#00D395]/50"
                  style={{
                    borderColor: imageUrl ? theme.accent : theme.border,
                  }}
                >
                  <UploadCloud
                    size={18}
                    style={{ color: imageUrl ? theme.accent : theme.textGray }}
                  />
                  <span
                    className="text-sm font-medium"
                    style={{ color: imageUrl ? theme.accent : theme.textGray }}
                  >
                    {imageLoading
                      ? "Uploading..."
                      : imageUrl
                        ? "✓ Screenshot Uploaded"
                        : "Upload Screenshot"}
                  </span>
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
                    className="mt-3 rounded-xl w-full h-40 object-cover border"
                    style={{ borderColor: theme.border }}
                  />
                )}
              </div>

              {/* Transfer PIN */}
              <div className="space-y-1">
                <label
                  className="text-xs font-bold uppercase tracking-widest px-1"
                  style={{ color: theme.textGray }}
                >
                  Transaction PIN
                </label>
                <input
                  type="password"
                  value={transferPin}
                  onChange={(e) => setTransferPin(e.target.value)}
                  placeholder="Enter PIN"
                  maxLength={6}
                  className="w-full bg-[#1B232E] p-4 rounded-xl border text-center tracking-[0.4em] text-lg outline-none focus:border-[#00D395] transition-all"
                  style={{ borderColor: theme.border }}
                />
              </div>

              {/* Error / Success */}
              {error && (
                <p className="text-xs font-semibold text-red-400 bg-red-400/10 border border-red-400/20 px-4 py-3 rounded-xl">
                  ⚠️ {error}
                </p>
              )}
              {success && (
                <p
                  className="text-xs font-semibold bg-[#00D395]/10 border border-[#00D395]/20 px-4 py-3 rounded-xl"
                  style={{ color: theme.accent }}
                >
                  ✅ {success}
                </p>
              )}

              {/* Submit */}
              <button
                onClick={handleSubmit}
                disabled={loading || imageLoading}
                className="w-full py-4 rounded-xl font-black text-base uppercase tracking-widest transition-all active:scale-[0.98] disabled:opacity-50"
                style={{ backgroundColor: theme.accent, color: "#000" }}
              >
                {loading ? "Submitting..." : "Submit Deposit Proof"}
              </button>
            </div>
          </div>

          {/* Desktop Guidelines */}
          <div
            className="hidden lg:block w-[360px] p-8 bg-black/10 border-l"
            style={{ borderColor: theme.border }}
          >
            <h4
              className="text-xs font-black uppercase tracking-widest mb-6"
              style={{ color: theme.accent }}
            >
              How It Works
            </h4>
            <div className="space-y-5 text-xs text-gray-400">
              {[
                "Make INR payment via your preferred method.",
                "Enter the exact transaction hash from your bank.",
                "Upload a clear screenshot of the payment.",
                "Enter your PIN to confirm the submission.",
                "Your balance will be credited after verification.",
              ].map((text, i) => (
                <div key={i} className="flex gap-3">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black flex-shrink-0 mt-0.5"
                    style={{
                      backgroundColor: `${theme.accent}20`,
                      color: theme.accent,
                    }}
                  >
                    {i + 1}
                  </div>
                  <span className="leading-relaxed">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <MobileBottomNav />
    </motion.div>
  );
};

export default NewINRDeposit;
