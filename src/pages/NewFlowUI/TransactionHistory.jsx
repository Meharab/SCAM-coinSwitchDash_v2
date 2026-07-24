import React, { useState, useEffect } from "react";
import { ArrowLeft, Smartphone, Building2 } from "lucide-react";
import MobileBottomNav from "../../components/new/MobileBottomNav";
import {
  createUpi,
  createBank,
  getAllUpi,
  getAllBank,
  updateUpiStatus,
  updateBankStatus,
} from "../../api/auth";
import { useNavigate, useLocation } from "react-router-dom";

const TransactionHistory = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [paymentMethod, setPaymentMethod] = useState(
    location.state?.type || "upi",
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // 🔹 list states
  const [upiList, setUpiList] = useState([]);
  const [bankList, setBankList] = useState([]);
  const [listLoading, setListLoading] = useState(false);

  // toggle loading per item
  const [togglingId, setTogglingId] = useState(null);

  // UPI form state
  const [upiId, setUpiId] = useState("");
  const [upiHolderName, setUpiHolderName] = useState("");

  // Bank form state
  const [bankForm, setBankForm] = useState({
    bankName: "",
    accountNumber: "",
    accountHolderName: "",
    ifscCode: "",
    branchName: "",
  });

  const theme = {
    bg: "#080C10",
    card: "#121820",
    neon: "#00FF9D",
    border: "#1F2937",
    textMuted: "#94A3B8",
  };

  // ───────────── Fetch Lists ─────────────
  const fetchUpiList = async () => {
    try {
      setListLoading(true);
      const res = await getAllUpi();
      setUpiList(res?.data?.data || []);
    } catch (err) {
      console.error("UPI list error:", err);
    } finally {
      setListLoading(false);
    }
  };

  const fetchBankList = async () => {
    try {
      setListLoading(true);
      const res = await getAllBank();
      setBankList(res?.data?.data || []);
    } catch (err) {
      console.error("Bank list error:", err);
    } finally {
      setListLoading(false);
    }
  };

  useEffect(() => {
    fetchUpiList();
    fetchBankList();
  }, []);

  // ───────────── Toggle Handlers ─────────────
  const handleUpiToggle = async (item) => {
    setTogglingId(item._id);
    try {
      await updateUpiStatus({ upiId: item._id, isDisable: !item.isDisable });
      setUpiList((prev) =>
        prev.map((u) =>
          u._id === item._id ? { ...u, isDisable: !u.isDisable } : u,
        ),
      );
    } catch (err) {
      console.error("UPI toggle error:", err);
    } finally {
      setTogglingId(null);
    }
  };

  const handleBankToggle = async (item) => {
    setTogglingId(item._id);
    try {
      await updateBankStatus({ bankId: item._id, isDisable: !item.isDisable });
      setBankList((prev) =>
        prev.map((b) =>
          b._id === item._id ? { ...b, isDisable: !b.isDisable } : b,
        ),
      );
    } catch (err) {
      console.error("Bank toggle error:", err);
    } finally {
      setTogglingId(null);
    }
  };

  // ─── Submit Handler ───────────────────
  const handleConfirm = async () => {
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      if (paymentMethod === "upi") {
        if (upiHolderName.length < 3) {
          setError("UPI holder name must be at least 3 characters long.");
          setLoading(false);
          return;
        }
        if (!upiHolderName) {
          setError("Please enter UPI holder name.");
          setLoading(false);
          return;
        }
        if (!upiId.trim()) {
          setError("Please enter your UPI ID.");
          setLoading(false);
          return;
        }

        await createUpi({ upi: upiId.trim(), name: upiHolderName });
        setUpiId("");
        setUpiHolderName("");
        await fetchUpiList();
      } else {
        if (bankForm.accountHolderName.length < 3) {
          setError("Bank holder name must be at least 3 characters long.");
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
        if (
          !bankForm.bankName ||
          !bankForm.accountNumber ||
          !bankForm.ifscCode
        ) {
          setError("Please fill all required bank fields.");
          setLoading(false);
          return;
        }

        const ifsc = bankForm.ifscCode.toUpperCase().trim();
        if (ifsc.length !== 11) {
          setError("IFSC Code must be exactly 11 characters.");
          setLoading(false);
          return;
        }

        await createBank({
          accountHolderName: bankForm.accountHolderName,
          bankName: bankForm.bankName,
          accountNumber: bankForm.accountNumber,
          ifscCode: bankForm.ifscCode,
          branchName: bankForm.branchName,
        });

        setBankForm({
          bankName: "",
          accountNumber: "",
          accountHolderName: "",
          ifscCode: "",
          branchName: "",
        });
        await fetchBankList();
      }

      setSuccess("Payment details submitted successfully!");
    } catch (err) {
      console.error("Payment submission error:", err);
      setError(
        err?.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  // ─── Toggle Switch UI Component ───────
  const ToggleSwitch = ({ isEnabled, onToggle, isLoading }) => (
    <button
      onClick={onToggle}
      disabled={isLoading}
      title={isEnabled ? "Click to Disable" : "Click to Enable"}
      style={{
        position: "relative",
        width: 44,
        height: 24,
        borderRadius: 12,
        backgroundColor: isLoading
          ? "#374151"
          : isEnabled
            ? "#00FF9D"
            : "#374151",
        border: "none",
        cursor: isLoading ? "not-allowed" : "pointer",
        transition: "background-color 0.3s ease",
        flexShrink: 0,
        outline: "none",
      }}
    >
      <span
        style={{
          position: "absolute",
          top: 3,
          left: isEnabled ? 23 : 3,
          width: 18,
          height: 18,
          borderRadius: "50%",
          backgroundColor: isLoading ? "#9CA3AF" : "white",
          transition: "left 0.3s ease",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 9,
        }}
      >
        {isLoading ? "⟳" : ""}
      </span>
    </button>
  );

  return (
    <div
      className="min-h-screen text-white pb-24 md:pb-6 font-sans"
      style={{ backgroundColor: theme.bg }}
    >
      {/* --- HEADER --- */}
      <header
        className="sticky top-0 z-50 px-4 py-3 flex items-center justify-between border-b"
        style={{ backgroundColor: theme.card, borderColor: theme.border }}
      >
        <div className="flex items-center gap-3">
          <button
            className="p-1.5 hover:bg-white/5 rounded-lg transition"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft
              size={24}
              className="cursor-pointer hover:text-[#00FF9D]"
            />
          </button>
          <h1 className="text-lg font-bold tracking-tight">Payment Methods</h1>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-3 md:p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* --- FORM --- */}
          <div className="w-full lg:w-7/12">
            <div
              className="p-5 md:p-7 rounded-[2rem] border shadow-2xl"
              style={{
                backgroundColor: theme.card,
                borderColor: theme.border,
              }}
            >
              <h4 className="text-sm font-bold mb-4">Select Payment Method</h4>

              {/* Tabs */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <button
                  onClick={() => {
                    setPaymentMethod("upi");
                    setError("");
                    setSuccess("");
                  }}
                  className={`flex items-center justify-center gap-2 py-3 rounded-xl border-2 transition-all ${
                    paymentMethod === "upi"
                      ? "border-[#00FF9D] bg-[#00FF9D]/5"
                      : "border-white/5 bg-black/20"
                  }`}
                >
                  <Smartphone
                    size={18}
                    style={{
                      color:
                        paymentMethod === "upi" ? theme.neon : theme.textMuted,
                    }}
                  />
                  <span
                    className={`font-bold ${
                      paymentMethod === "upi" ? "text-white" : "text-gray-500"
                    }`}
                  >
                    UPI
                  </span>
                </button>

                <button
                  onClick={() => {
                    setPaymentMethod("bank");
                    setError("");
                    setSuccess("");
                  }}
                  className={`flex items-center justify-center gap-2 py-3 rounded-xl border-2 transition-all ${
                    paymentMethod === "bank"
                      ? "border-[#00FF9D] bg-[#00FF9D]/5"
                      : "border-white/5 bg-black/20"
                  }`}
                >
                  <Building2
                    size={18}
                    style={{
                      color:
                        paymentMethod === "bank" ? theme.neon : theme.textMuted,
                    }}
                  />
                  <span
                    className={`font-bold ${
                      paymentMethod === "bank" ? "text-white" : "text-gray-500"
                    }`}
                  >
                    Bank
                  </span>
                </button>
              </div>

              {/* Form Fields */}
              <div className="space-y-4">
                {paymentMethod === "upi" ? (
                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Account Holder's Name"
                      value={upiHolderName}
                      onChange={(e) => setUpiHolderName(e.target.value)}
                      className="w-full bg-black/40 border border-white/10 p-3.5 rounded-xl focus:border-[#00FF9D] outline-none font-medium"
                    />
                    <input
                      type="text"
                      placeholder="example@upi"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="w-full bg-black/40 border border-white/10 p-3.5 rounded-xl focus:border-[#00FF9D] outline-none font-medium"
                    />
                  </div>
                ) : (
                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Bank Name"
                      value={bankForm.bankName}
                      onChange={(e) =>
                        setBankForm({ ...bankForm, bankName: e.target.value })
                      }
                      className="w-full bg-black/40 border border-white/10 p-3.5 rounded-xl"
                    />
                    <input
                      type="text"
                      placeholder="Account Number"
                      value={bankForm.accountNumber}
                      onChange={(e) =>
                        setBankForm({
                          ...bankForm,
                          accountNumber: e.target.value,
                        })
                      }
                      className="w-full bg-black/40 border border-white/10 p-3.5 rounded-xl"
                    />
                    <input
                      type="text"
                      placeholder="IFSC Code"
                      maxLength={11}
                      value={bankForm.ifscCode}
                      onChange={(e) =>
                        setBankForm({
                          ...bankForm,
                          ifscCode: e.target.value.toUpperCase(),
                        })
                      }
                      className="w-full bg-black/40 border border-white/10 p-3.5 rounded-xl uppercase"
                    />
                    <input
                      type="text"
                      placeholder="Branch Name"
                      value={bankForm.branchName}
                      onChange={(e) =>
                        setBankForm({
                          ...bankForm,
                          branchName: e.target.value,
                        })
                      }
                      className="w-full bg-black/40 border border-white/10 p-3.5 rounded-xl"
                    />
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
                      className="w-full bg-black/40 border border-white/10 p-3.5 rounded-xl"
                    />
                  </div>
                )}

                {error && (
                  <p className="text-xs font-semibold text-red-400 bg-red-400/10 border border-red-400/20 px-4 py-2 rounded-xl">
                    ⚠️ {error}
                  </p>
                )}
                {success && (
                  <p
                    className="text-xs font-semibold bg-[#00FF9D]/10 border border-[#00FF9D]/20 px-4 py-2 rounded-xl"
                    style={{ color: theme.neon }}
                  >
                    ✅ {success}
                  </p>
                )}

                <button
                  onClick={handleConfirm}
                  disabled={loading}
                  className="w-full py-4 mt-2 rounded-xl font-black text-lg uppercase tracking-widest shadow-[0_0_20px_-5px_rgba(0,255,157,0.4)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  style={{ backgroundColor: theme.neon, color: "black" }}
                >
                  {loading
                    ? "Processing..."
                    : paymentMethod === "upi"
                      ? "Add UPI"
                      : "Add Bank"}
                </button>

                {/* ─── SAVED LIST ─── */}
                <div className="mt-6 space-y-3">
                  <h4 className="text-sm font-bold">
                    Saved {paymentMethod === "upi" ? "UPI" : "Bank"} Accounts
                  </h4>

                  {listLoading ? (
                    <p className="text-xs text-gray-400">Loading...</p>
                  ) : paymentMethod === "upi" ? (
                    upiList.filter((i) => !i.isDeleted).length === 0 ? (
                      <p className="text-xs text-gray-500">No UPI added yet.</p>
                    ) : (
                      upiList
                        .filter((i) => !i.isDeleted)
                        .map((item) => (
                          <div
                            key={item._id}
                            className="p-3 rounded-xl border flex items-center justify-between gap-3"
                            style={{
                              borderColor: item.isDisable
                                ? "#EF444440"
                                : "#00FF9D30",
                              background: item.isDisable
                                ? "rgba(239,68,68,0.04)"
                                : "rgba(0,255,157,0.03)",
                            }}
                          >
                            {/* Info */}
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-bold truncate">
                                {item.name}
                              </p>
                              <p className="text-xs text-gray-400 truncate">
                                {item.upi}
                              </p>
                              <span
                                className="text-[10px] font-semibold mt-1 inline-block"
                                style={{
                                  color: item.isDisable
                                    ? "#EF4444"
                                    : theme.neon,
                                }}
                              >
                                {item.isDisable ? "● Disabled" : "● Active"}
                              </span>
                            </div>

                            {/* Toggle */}
                            <div className="flex flex-col items-center gap-1 flex-shrink-0">
                              <span className="text-[10px] text-gray-500">
                                {item.isDisable ? "Off" : "On"}
                              </span>
                              <ToggleSwitch
                                isEnabled={!item.isDisable}
                                onToggle={() => handleUpiToggle(item)}
                                isLoading={togglingId === item._id}
                              />
                            </div>
                          </div>
                        ))
                    )
                  ) : bankList.filter((i) => !i.isDeleted).length === 0 ? (
                    <p className="text-xs text-gray-500">No Bank added yet.</p>
                  ) : (
                    bankList
                      .filter((i) => !i.isDeleted)
                      .map((item) => (
                        <div
                          key={item._id}
                          className="p-3 rounded-xl border flex items-center justify-between gap-3"
                          style={{
                            borderColor: item.isDisable
                              ? "#EF444440"
                              : "#00FF9D30",
                            background: item.isDisable
                              ? "rgba(239,68,68,0.04)"
                              : "rgba(0,255,157,0.03)",
                          }}
                        >
                          {/* Info */}
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold truncate">
                              {item.bankName}
                            </p>
                            <p className="text-xs text-gray-400 truncate">
                              {item.accountHolderName} • {item.accountNumber}
                            </p>
                            <p className="text-[11px] text-gray-500">
                              {item.ifscCode}
                            </p>
                            <span
                              className="text-[10px] font-semibold mt-1 inline-block"
                              style={{
                                color: item.isDisable ? "#EF4444" : theme.neon,
                              }}
                            >
                              {item.isDisable ? "● Disabled" : "● Active"}
                            </span>
                          </div>

                          {/* Toggle */}
                          <div className="flex flex-col items-center gap-1 flex-shrink-0">
                            <span className="text-[10px] text-gray-500">
                              {item.isDisable ? "Off" : "On"}
                            </span>
                            <ToggleSwitch
                              isEnabled={!item.isDisable}
                              onToggle={() => handleBankToggle(item)}
                              isLoading={togglingId === item._id}
                            />
                          </div>
                        </div>
                      ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <MobileBottomNav />
    </div>
  );
};

export default TransactionHistory;
