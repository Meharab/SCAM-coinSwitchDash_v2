import React, { useState } from "react";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import MobileBottomNav from "../../components/new/MobileBottomNav";
import { changePin, forgotPin, forgotPinVerify } from "../../api/auth";

// ── helper ──
const blockNonDigit = (e) => {
  const allowed = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab"];
  if (!/^\d$/.test(e.key) && !allowed.includes(e.key)) e.preventDefault();
};

// ── OTP BOX COMPONENT ──
const OtpBoxes = ({ value, setValue, length = 6, prefix = "box" }) => {
  const handleChange = (index, val) => {
    if (!/^\d*$/.test(val)) return;
    const newOtp = [...value];
    newOtp[index] = val.slice(-1);
    setValue(newOtp);
    if (val && index < length - 1) {
      document.getElementById(`${prefix}-${index + 1}`)?.focus();
    }
  };
  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !value[index] && index > 0) {
      document.getElementById(`${prefix}-${index - 1}`)?.focus();
    }
  };
  return (
    <div className="flex gap-2 justify-center">
      {value.map((digit, index) => (
        <input
          key={index}
          id={`${prefix}-${index}`}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digit}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onChange={(e) => handleChange(index, e.target.value)}
          className="w-12 h-14 text-center text-xl font-bold rounded-lg bg-[#161b22] border-2 border-[#30363d] text-white outline-none focus:border-[#00d4aa] transition-colors"
        />
      ))}
    </div>
  );
};

// ── PIN INPUT ──
const PinInput = ({ label, value, setValue, show, setShow, error }) => (
  <div>
    <label className="text-sm text-[#8b949e] mb-1 block">{label}</label>
    <div className="relative">
      <input
        type={show ? "text" : "password"}
        value={value}
        maxLength={6}
        inputMode="numeric"
        onKeyDown={blockNonDigit}
        onChange={(e) => setValue(e.target.value.replace(/\D/g, ""))}
        className={`w-full h-12 px-4 pr-10 bg-[#161b22] border ${error ? "border-red-500" : "border-[#30363d]"} rounded-lg text-white outline-none focus:border-[#00d4aa] transition-colors`}
        placeholder="Enter 6 digit PIN"
      />
      <button
        type="button"
        onClick={() => setShow(!show)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8b949e]"
      >
        {show ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
    {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
  </div>
);

// ═══════════════════════════════════════
// MAIN PAGE
// ═══════════════════════════════════════
const ChangePinPage = () => {
  const navigate = useNavigate();

  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [oldPin, setOldPin] = useState("");
  const [newPin, setNewPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  // ── Forgot flow state ──
  const [openForgot, setOpenForgot] = useState(false);
  const [forgotStep, setForgotStep] = useState(""); // "otp" | "reset"
  const [forgotToken, setForgotToken] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [forgotNewPin, setForgotNewPin] = useState("");
  const [forgotConfPin, setForgotConfPin] = useState("");
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotError, setForgotError] = useState("");
  const [forgotSuccess, setForgotSuccess] = useState("");

  // ─────────────────────────────────────
  // Change PIN submit
  // ─────────────────────────────────────
  const handleSubmit = async () => {
    const errs = {};
    if (!oldPin || oldPin.length !== 6) errs.oldPin = "Enter 6 digit old PIN";
    if (!newPin || newPin.length !== 6) errs.newPin = "Enter 6 digit new PIN";
    if (!confirmPin || confirmPin.length !== 6)
      errs.confirmPin = "Enter 6 digit confirm PIN";
    if (newPin && confirmPin && newPin !== confirmPin)
      errs.confirmPin = "PINs do not match";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    try {
      setLoading(true);
      setSuccess("");
      await changePin({ oldPin, newPin, confirmPin });
      setSuccess("PIN changed successfully!");
      setOldPin("");
      setNewPin("");
      setConfirmPin("");
    } catch (err) {
      setErrors({
        api: err?.response?.data?.message || "Something went wrong",
      });
    } finally {
      setLoading(false);
    }
  };

  // ─────────────────────────────────────
  // Forgot PIN — Step 1: call forgotPin API → get token
  // ─────────────────────────────────────
  const handleForgotOpen = () => {
    setForgotError("");
    setForgotSuccess("");
    setOtp(["", "", "", "", "", ""]);
    setForgotNewPin("");
    setForgotConfPin("");
    setForgotStep("send"); // first step
    setForgotToken("");
    setOpenForgot(true);
  };

  const forgotPinSubmit = async () => {
    setForgotError("");
    setForgotSuccess("");

    try {
      setForgotLoading(true);

      const res = await forgotPin();
      const token = res?.data?.data?.token || res?.data?.token || "";

      setForgotToken(token);
      setForgotStep("otp"); // move to OTP step
    } catch (err) {
      setForgotError(err?.response?.data?.message || "Failed to send OTP");
    } finally {
      setForgotLoading(false);
    }
  };

  const handleForgotVerify = async () => {
    const otpStr = otp.join("");

    if (otpStr.length !== 6) {
      setForgotError("Enter complete 6 digit OTP");
      return;
    }

    if (!forgotNewPin || forgotNewPin.length !== 6) {
      setForgotError("Enter 6 digit new PIN");
      return;
    }

    if (forgotNewPin !== forgotConfPin) {
      setForgotError("PINs do not match");
      return;
    }

    try {
      setForgotLoading(true);
      setForgotError("");

      await forgotPinVerify({
        token: forgotToken,
        otp: otpStr,
        newPin: forgotNewPin,
        confirmPin: forgotConfPin,
      });

      setForgotSuccess("PIN reset successfully!");

      setTimeout(() => {
        setOpenForgot(false);
      }, 1500);
    } catch (err) {
      setForgotError(err?.response?.data?.message || "Verification failed");
    } finally {
      setForgotLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ x: "100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: "-100%", opacity: 0 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="min-h-screen bg-[#0f1419] text-white p-4 pb-24 md:pb-6"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <button onClick={() => navigate(-1)}>
          <ArrowLeft />
        </button>
        <h1 className="text-xl font-bold">Change Transaction PIN</h1>
      </div>

      {/* Change PIN Card */}
      <div className="max-w-md mx-auto bg-[#0d1117] border border-[#30363d] rounded-2xl p-6 space-y-4">
        <PinInput
          label="Old PIN"
          value={oldPin}
          setValue={setOldPin}
          show={showOld}
          setShow={setShowOld}
          error={errors.oldPin}
        />
        <PinInput
          label="New PIN"
          value={newPin}
          setValue={setNewPin}
          show={showNew}
          setShow={setShowNew}
          error={errors.newPin}
        />
        <PinInput
          label="Confirm PIN"
          value={confirmPin}
          setValue={setConfirmPin}
          show={showConfirm}
          setShow={setShowConfirm}
          error={errors.confirmPin}
        />

        {errors.api && (
          <p className="text-red-400 text-xs text-center bg-red-400/10 border border-red-400/20 px-3 py-2 rounded-lg">
            ⚠️ {errors.api}
          </p>
        )}
        {success && (
          <p className="text-[#00d4aa] text-xs text-center bg-[#00d4aa]/10 border border-[#00d4aa]/20 px-3 py-2 rounded-lg">
            ✅ {success}
          </p>
        )}

        <div className="text-right">
          <button
            onClick={handleForgotOpen}
            className="text-sm text-[#00d4aa] hover:underline"
          >
            Forgot PIN?
          </button>
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full h-12 rounded-full bg-gradient-to-r from-[#00d4aa] to-[#00c99a] text-black font-semibold disabled:opacity-50 transition-all"
        >
          {loading ? "Updating..." : "Update PIN"}
        </button>
      </div>

      {/* ── FORGOT PIN MODAL ── */}
      {openForgot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-[420px] rounded-2xl bg-[#0d1117] border border-[#30363d] p-6">
            <h3 className="text-xl font-bold text-center mb-1">FORGOT PIN</h3>
            <p className="text-xs text-[#8b949e] text-center mb-6">
              OTP has been sent to your registered email.
            </p>

            {/* OTP boxes */}
            {forgotStep === "otp" && (
              <>
                <OtpBoxes value={otp} setValue={setOtp} prefix="otp" />

                <div className="mt-5 space-y-3">
                  <ForgotPinInput
                    label="New PIN"
                    value={forgotNewPin}
                    setValue={setForgotNewPin}
                  />
                  <ForgotPinInput
                    label="Confirm New PIN"
                    value={forgotConfPin}
                    setValue={setForgotConfPin}
                  />
                </div>
              </>
            )}

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setOpenForgot(false)}
                className="flex-1 h-12 rounded-full border border-[#30363d] text-[#8b949e] font-semibold hover:bg-white/5"
              >
                Cancel
              </button>

              {forgotStep === "send" ? (
                <button
                  onClick={forgotPinSubmit}
                  disabled={forgotLoading}
                  className="flex-1 h-12 rounded-full bg-gradient-to-r from-[#00d4aa] to-[#00c99a] text-black font-semibold"
                >
                  {forgotLoading ? "Sending..." : "Send OTP"}
                </button>
              ) : (
                <button
                  onClick={handleForgotVerify}
                  disabled={forgotLoading}
                  className="flex-1 h-12 rounded-full bg-gradient-to-r from-[#00d4aa] to-[#00c99a] text-black font-semibold"
                >
                  {forgotLoading ? "Verifying..." : "Verify & Reset"}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <MobileBottomNav />
    </motion.div>
  );
};

// ── Forgot modal PIN input (no eye toggle needed) ──
const ForgotPinInput = ({ label, value, setValue }) => {
  const [show, setShow] = useState(false);
  return (
    <div>
      <label className="text-sm text-[#8b949e] mb-1 block">{label}</label>
      <div className="relative">
        <input
          type={show ? "text" : "password"}
          value={value}
          maxLength={6}
          inputMode="numeric"
          onKeyDown={blockNonDigit}
          onChange={(e) => setValue(e.target.value.replace(/\D/g, ""))}
          className="w-full h-12 px-4 pr-10 bg-[#161b22] border border-[#30363d] rounded-lg text-white outline-none focus:border-[#00d4aa] text-center tracking-[0.4em] transition-colors"
          placeholder="——————"
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8b949e]"
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  );
};

export default ChangePinPage;
