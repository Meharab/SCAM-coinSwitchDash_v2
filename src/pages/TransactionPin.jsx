import { useState, useEffect } from "react";
import {
  ArrowLeft,
  Lock,
  Eye,
  EyeOff,
  Shield,
  CheckCircle,
  DollarSign,
  Coins,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { setPinToInr, setPinToToken, getProfile } from "../api/auth";
import { motion } from "framer-motion";

const TransactionPin = ({ pinType = "inr" }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState("setup");
  const [pin, setPin] = useState(["", "", "", "", "", ""]);
  const [confirmPin, setConfirmPin] = useState(["", "", "", "", "", ""]);
  const [showPin, setShowPin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({
    show: false,
    title: "",
    description: "",
    variant: "",
  });
  const [isPinSet, setIsPinSet] = useState(false);

  const normalizedPinType = pinType === "usdt" ? "token" : pinType;

  const showToast = (title, description = "", variant = "") => {
    setToast({ show: true, title, description, variant });
    setTimeout(
      () => setToast({ show: false, title: "", description: "", variant: "" }),
      3000,
    );
  };

  const handlePinChange = (index, value, isConfirm = false) => {
    if (value.length > 1 || (value && !/^\d$/.test(value))) return;
    const setter = isConfirm ? setConfirmPin : setPin;
    const current = isConfirm ? confirmPin : pin;
    const newPin = [...current];
    newPin[index] = value;
    setter(newPin);
    if (value && index < 5)
      document
        .getElementById(`pin-${isConfirm ? "confirm-" : ""}${index + 1}`)
        ?.focus();
  };

  const handleKeyDown = (index, e, isConfirm = false) => {
    const current = isConfirm ? confirmPin : pin;
    if (e.key === "Backspace" && !current[index] && index > 0)
      document
        .getElementById(`pin-${isConfirm ? "confirm-" : ""}${index - 1}`)
        ?.focus();
  };

  const handleContinue = async () => {
    if (step === "setup") {
      if (pin.every((d) => d !== "")) setStep("confirm");
    } else if (step === "confirm") {
      if (pin.join("") === confirmPin.join("")) {
        setLoading(true);
        try {
          const apiCall =
            normalizedPinType === "inr" ? setPinToInr : setPinToToken;
          const response = await apiCall({ pin: pin.join("") });
          if (response.data.error === false) {
            setStep("success");
            showToast(
              "PIN Set Successfully!",
              `Your Transaction PIN is now active.`,
            );
          } else
            showToast(
              "Failed to set PIN",
              response.data.message || "Please try again",
              "destructive",
            );
        } catch (error) {
          showToast(
            "Error",
            error.response?.data?.message ||
              "Failed to set PIN. Please try again.",
            "destructive",
          );
        } finally {
          setLoading(false);
        }
      } else {
        showToast(
          "PINs don't match",
          "Please re-enter your PIN",
          "destructive",
        );
        setConfirmPin(["", "", "", "", "", ""]);
      }
    }
  };

  const renderPinInputs = (pinArray, isConfirm = false) => (
    <div className="flex gap-3 justify-center">
      {pinArray.map((digit, index) => (
        <input
          key={index}
          id={`pin-${isConfirm ? "confirm-" : ""}${index}`}
          type={showPin ? "text" : "password"}
          value={digit}
          onChange={(e) => handlePinChange(index, e.target.value, isConfirm)}
          onKeyDown={(e) => handleKeyDown(index, e, isConfirm)}
          maxLength={1}
          disabled={loading}
          className="w-12 h-14 text-center text-xl font-bold bg-[hsl(218,45%,12%)] border border-[hsl(218,30%,22%)] text-white rounded-xl outline-none focus:border-[hsl(160,100%,41%)] disabled:opacity-50 disabled:cursor-not-allowed"
        />
      ))}
    </div>
  );

  const PinIcon = pinType === "inr" ? DollarSign : Coins;

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await getProfile();
        if (!res.data.error) {
          const user = res.data.data.user;
          setIsPinSet(
            normalizedPinType === "inr" ? !!user.inrPin : !!user.tokenPin,
          );
        }
      } catch (err) {
        console.error("Profile fetch error:", err);
      }
    };
    fetchProfile();
  }, [normalizedPinType]);

  return (
    <motion.div
      initial={{ x: "-100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: "-100%", opacity: 0 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="min-h-screen bg-[hsl(218,50%,8%)] flex flex-col text-white"
    >
      {/* Custom Header */}
      <div className="sticky top-0 z-50 flex items-center gap-3 px-4 py-4 border-b border-[hsl(218,30%,22%)] bg-[hsl(218,50%,8%)]">
        <button
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-white/5 rounded-lg transition"
        >
          <ChevronRight
            className="rotate-180"
            size={22}
            color="hsl(160,100%,41%)"
          />
        </button>

        <h1 className="text-lg font-bold tracking-tight">Transaction PIN</h1>
      </div>

      {/* Toast */}
      {toast.show && (
        <div
          className={`fixed top-20 right-5 ${toast.variant === "destructive" ? "bg-[hsl(0,84%,60%)]" : "bg-[hsl(160,100%,41%)]"} text-white px-4 py-4 rounded-xl z-[1000] shadow-lg`}
        >
          <div className="font-semibold">{toast.title}</div>
          {toast.description && (
            <div className="text-sm mt-1">{toast.description}</div>
          )}
        </div>
      )}

      <main className="flex-1">
        <div className="px-4 py-4 max-w-[448px] mx-auto">
          {step === "success" ? (
            <div className="text-center pt-12 pb-12">
              <div className="w-20 h-20 rounded-full bg-[rgba(0,209,178,0.2)] flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-[hsl(160,100%,41%)]" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">
                PIN Set Successfully!
              </h2>
              <p className="text-[hsl(215,20%,65%)] mb-8">
                Your transaction PIN is now active for all secure operations.
              </p>
              <button
                onClick={() => navigate("/profile")}
                className="w-full h-12 rounded-xl bg-[hsl(160,100%,41%)] text-[hsl(218,50%,8%)] border-none font-semibold cursor-pointer text-base"
              >
                Go to Profile
              </button>
            </div>
          ) : (
            <>
              <div className="flex flex-col items-center pt-6 pb-6">
                <div className="w-16 h-16 rounded-full bg-[rgba(0,209,178,0.1)] flex items-center justify-center mb-4">
                  <PinIcon className="w-8 h-8 text-[hsl(160,100%,41%)]" />
                </div>
                <span className="inline-block px-3 py-1 rounded-full bg-[hsl(218,45%,12%)] border border-[hsl(218,30%,22%)] text-[hsl(160,100%,41%)] text-sm font-medium">
                  Transaction PIN
                </span>
              </div>

              <h2 className="text-xl font-bold text-white text-center mb-2">
                {step === "setup"
                  ? `${isPinSet ? "Reset" : "Set"} Your Transaction PIN`
                  : "Confirm Your PIN"}
              </h2>
              <p className="text-[hsl(215,20%,65%)] text-center text-sm mb-8">
                {step === "setup"
                  ? "Create a 6-digit PIN to secure your transactions"
                  : "Re-enter your PIN to confirm"}
              </p>

              <div className="mb-6">
                {step === "setup"
                  ? renderPinInputs(pin)
                  : renderPinInputs(confirmPin, true)}
              </div>

              <button
                onClick={() => setShowPin(!showPin)}
                disabled={loading}
                className="flex items-center gap-2 mx-auto mb-8 text-[hsl(215,20%,65%)] text-sm bg-transparent border-none cursor-pointer"
              >
                {showPin ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
                {showPin ? "Hide PIN" : "Show PIN"}
              </button>

              <div className="bg-[hsl(218,45%,12%)] rounded-xl border border-[hsl(218,30%,22%)] p-4 mb-6">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-[hsl(160,100%,41%)] mt-0.5" />
                  <div>
                    <p className="text-white font-medium text-sm mb-1">
                      Transaction PIN Required For:
                    </p>
                    <ul className="text-[hsl(215,20%,65%)] text-sm list-none p-0">
                      {pinType === "inr" ? (
                        <>
                          <li>• USDT/Token withdrawals</li>
                          <li>• P2P transactions</li>
                          <li>• Adding payment methods</li>
                        </>
                      ) : (
                        <>
                          <li>• USDT/Token withdrawals</li>
                          <li>• Crypto transfers</li>
                          <li>• P2P crypto transactions</li>
                        </>
                      )}
                    </ul>
                  </div>
                </div>
              </div>

              <button
                onClick={handleContinue}
                disabled={
                  loading ||
                  (step === "setup"
                    ? !pin.every((d) => d !== "")
                    : !confirmPin.every((d) => d !== ""))
                }
                className={`w-full h-12 rounded-xl border-none font-semibold text-base ${
                  loading ||
                  (step === "setup"
                    ? !pin.every((d) => d !== "")
                    : !confirmPin.every((d) => d !== ""))
                    ? "bg-[hsl(218,35%,20%)] text-[hsl(215,20%,65%)] cursor-not-allowed"
                    : "bg-[hsl(160,100%,41%)] text-[hsl(218,50%,8%)] cursor-pointer"
                }`}
              >
                {loading
                  ? "Processing..."
                  : step === "setup"
                    ? "Continue"
                    : isPinSet
                      ? "Reset PIN"
                      : "Set PIN"}
              </button>
            </>
          )}
        </div>
      </main>
    </motion.div>
  );
};

export default TransactionPin;
