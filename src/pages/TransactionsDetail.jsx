import React, { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Loader2,
  AlertTriangle,
  Hash,
  Wifi,
  Wallet,
  Calendar,
  FileImage,
  XCircle,
  Copy,
} from "lucide-react";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from "framer-motion";
import MobileBottomNav from "../components/new/MobileBottomNav";
import {
  cancelUsdtDeposit,
  cancelBuyInrDeposit,
  getDepositById,
} from "../api/auth";
import { useEffect } from "react";

const theme = {
  bg: "#080C10",
  card: "#121820",
  border: "#1F2937",
  neon: "#00FF9D",
  textMuted: "#94A3B8",
};

const STATUS_STYLES = {
  approve: {
    color: "#00FF9D",
    bg: "rgba(0,255,157,0.1)",
    border: "rgba(0,255,157,0.25)",
    label: "Approved",
  },
  pending: {
    color: "#F59E0B",
    bg: "rgba(245,158,11,0.1)",
    border: "rgba(245,158,11,0.25)",
    label: "Pending",
  },
  process: {
    color: "#3B82F6",
    bg: "rgba(59,130,246,0.1)",
    border: "rgba(59,130,246,0.25)",
    label: "Processing",
  },
  reject: {
    color: "#EF4444",
    bg: "rgba(239,68,68,0.1)",
    border: "rgba(239,68,68,0.25)",
    label: "Rejected",
  },
  cancel: {
    color: "#9CA3AF",
    bg: "rgba(156,163,175,0.1)",
    border: "rgba(156,163,175,0.25)",
    label: "Cancelled",
  },
  expired: {
    color: "#EF4444",
    bg: "rgba(239,68,68,0.1)",
    border: "rgba(239,68,68,0.25)",
    label: "Expired",
  },
};

const TransactionDetail = () => {
  // const { state: tx } = useLocation();
  const navigate = useNavigate();
  const [isDeleting, setIsDeleting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const { id } = useParams();

  console.log("id", id);

  const [tx, setTx] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSell = async () => {
      try {
        const res = await getDepositById({
          id: id,
        });
        setTx(res.data.data);
      } catch (err) {
        toast.error("Failed to load order");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchSell();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-white bg-[#080C10]">
        Loading...
      </div>
    );
  }

  if (!tx)
    return (
      <div className="p-6 text-white bg-[#080C10] min-h-screen flex items-center justify-center">
        <p className="text-gray-500 text-sm">Deposit not found</p>
      </div>
    );

  const isInr = tx.walletType?.toUpperCase() === "INR" || tx.type === "INR";
  const statusKey = tx.status?.toLowerCase();
  const statusStyle = STATUS_STYLES[statusKey] || STATUS_STYLES.pending;

  const handleDelete = async () => {
    try {
      setIsDeleting(true);
      if (isInr) {
        await cancelBuyInrDeposit({ orderId: tx._id });
      } else {
        await cancelUsdtDeposit(tx._id);
      }
      navigate(-1);
    } catch (err) {
      console.error(err);
      setShowConfirm(false);
    } finally {
      setIsDeleting(false);
    }
  };

  const formatDate = (t) =>
    t
      ? new Date(Number(t)).toLocaleString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })
      : "-";

  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Order ID copied!", {
        position: "top-right",
        autoClose: 3000,
      });
    } catch (err) {
      toast.err("Copy failed" || "Action failed!", {
        position: "top-right",
      });
    }
  };

  return (
    <motion.div
      initial={{ x: "100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: "-100%", opacity: 0 }}
      className="min-h-screen text-white pb-32"
      style={{ backgroundColor: theme.bg }}
    >
      {/* Header */}
      <header
        className="sticky top-0 z-40 px-4 py-3 flex items-center gap-3 border-b"
        style={{ backgroundColor: theme.card, borderColor: theme.border }}
      >
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-lg hover:bg-white/5"
        >
          <ArrowLeft size={22} />
        </button>
        <h1 className="text-lg font-bold">Deposit Detail</h1>
        <span
          className="ml-auto text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest"
          style={{
            backgroundColor: isInr
              ? "rgba(99,102,241,0.15)"
              : "rgba(0,255,157,0.1)",
            color: isInr ? "#818CF8" : theme.neon,
            border: `1px solid ${isInr ? "rgba(99,102,241,0.3)" : "rgba(0,255,157,0.2)"}`,
          }}
        >
          {isInr ? "INR" : "USDT"}
        </span>
      </header>

      <main className="max-w-2xl mx-auto p-4 space-y-4">
        {/* ── Amount + Status Hero ── */}
        <div
          className="rounded-2xl p-6 border flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          style={{
            backgroundColor: theme.card,
            borderColor: statusStyle.border,
          }}
        >
          <div className="flex-1">
            {/* Main Amount Section */}
            <div className="mb-4">
              <p
                className="text-[10px] uppercase tracking-widest font-bold mb-1"
                style={{ color: theme.textMuted }}
              >
                Total Amount
              </p>
              <p className="text-4xl font-black" style={{ color: theme.neon }}>
                {isInr
                  ? `${Number(tx.amount).toFixed(2)} Token`
                  : `${tx.amount} USDT`}
              </p>
            </div>

            {/* Secondary Details (Only shown for INR) */}
            {isInr && (
              <div
                className="grid grid-cols-2 gap-4 pt-4 border-t border-dashed"
                style={{ borderColor: theme.textMuted + "40" }}
              >
                <div>
                  <p
                    className="text-[10px] uppercase tracking-widest font-bold mb-1"
                    style={{ color: theme.textMuted }}
                  >
                    Rate / %
                  </p>
                  <p
                    className="text-xl font-bold"
                    style={{ color: theme.text }}
                  >
                    {Number(tx.rate).toFixed(2)} %
                  </p>
                </div>
                <div>
                  <p
                    className="text-[10px] uppercase tracking-widest font-bold mb-1"
                    style={{ color: theme.textMuted }}
                  >
                    Order Amount
                  </p>
                  <p
                    className="text-xl font-bold"
                    style={{ color: theme.text }}
                  >
                    ₹{Number(tx.realAmount).toFixed(2)}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Status Badge */}
          <div className="flex items-start">
            <span
              className="text-xs font-black px-4 py-2 rounded-full uppercase tracking-wider whitespace-nowrap"
              style={{
                color: statusStyle.color,
                backgroundColor: statusStyle.bg,
                border: `1px solid ${statusStyle.border}`,
              }}
            >
              {statusStyle.label}
            </span>
          </div>
        </div>

        {/* ── Detail Rows ── */}
        <div
          className="rounded-2xl border divide-y overflow-hidden"
          style={{
            backgroundColor: theme.card,
            borderColor: theme.border,
            divideColor: theme.border,
          }}
        >
          {/* Transaction ID */}
          <DetailRow
            icon={<Hash size={14} />}
            label="Order ID"
            value={
              <div className="flex items-center gap-2">
                <span className="font-mono">{tx.orderId}</span>

                <button
                  onClick={() => copyText(tx.orderId)}
                  className="text-[#8b949e] hover:text-white transition"
                >
                  <Copy size={14} />
                </button>
              </div>
            }
          />

          {/* Hash / UTR — always show, blank if missing */}
          <DetailRow
            icon={<Hash size={14} />}
            label={isInr ? "UTR" : "Hash"}
            value={tx.hash || ""}
            mono
            placeholder={isInr ? "UTR not submitted" : "Hash not submitted"}
          />

          {/* Hash / UTR — always show, blank if missing */}
          {tx.upiHolder && (
            <DetailRow
              icon={<Hash size={14} />}
              label="Holder Name"
              value={tx.upiHolder || ""}
              mono
              placeholder="Holder not submitted"
            />
          )}
          {/* Hash / UTR — always show, blank if missing */}
          {tx.upi && (
            <DetailRow
              icon={<Hash size={14} />}
              label="UPI"
              value={tx.upi || ""}
              mono
              placeholder="UPI not submitted"
            />
          )}

          {/* Network — USDT only */}
          {!isInr && (
            <DetailRow
              icon={<Wifi size={14} />}
              label="Network"
              value={tx.network || ""}
              placeholder="—"
            />
          )}

          {/* Wallet Address — USDT only */}
          {!isInr && (
            <DetailRow
              icon={<Wallet size={14} />}
              label="Wallet Address"
              value={tx.walletAddress || ""}
              mono
              placeholder="—"
            />
          )}

          {/* Created At */}
          <DetailRow
            icon={<Calendar size={14} />}
            label="Date & Time"
            value={formatDate(tx.createdAt)}
          />

          {/* Reject Reason — only if rejected and reason exists */}
          {statusKey === "reject" && (
            <DetailRow
              icon={<XCircle size={14} />}
              label="Reject Reason"
              value={tx.rejectReason || ""}
              placeholder="No reason provided"
              valueColor="#EF4444"
            />
          )}
        </div>

        {/* ── Deposit Proof Image ── */}
        <div
          className="rounded-2xl border overflow-hidden"
          style={{ backgroundColor: theme.card, borderColor: theme.border }}
        >
          <div
            className="flex items-center gap-2 px-4 py-3 border-b"
            style={{ borderColor: theme.border }}
          >
            <FileImage size={14} style={{ color: theme.textMuted }} />
            <span
              className="text-[10px] uppercase tracking-widest font-bold"
              style={{ color: theme.textMuted }}
            >
              Deposit Proof
            </span>
          </div>
          {tx.image ? (
            <img
              src={tx.image}
              alt="Deposit Proof"
              className="w-full object-cover"
              style={{ maxHeight: 300 }}
            />
          ) : (
            <div
              className="flex items-center justify-center py-10 text-sm"
              style={{ color: theme.textMuted }}
            >
              No image uploaded
            </div>
          )}
        </div>
      </main>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {showConfirm && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !isDeleting && setShowConfirm(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-xs overflow-hidden rounded-3xl border border-white/10 shadow-2xl"
              style={{ backgroundColor: theme.card }}
            >
              <div className="p-6 text-center">
                <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-500/20">
                  <AlertTriangle size={32} className="text-red-500" />
                </div>
                <h3 className="text-xl font-bold mb-2">Are you sure?</h3>
                <p className="text-sm text-slate-400 mb-6">
                  This will cancel your {isInr ? "INR" : "USDT"} deposit
                  request. This cannot be undone.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    disabled={isDeleting}
                    onClick={() => setShowConfirm(false)}
                    className="py-3 rounded-xl font-bold text-sm bg-white/5 hover:bg-white/10 transition"
                  >
                    Back
                  </button>
                  <button
                    disabled={isDeleting}
                    onClick={handleDelete}
                    className="py-3 rounded-xl font-bold text-sm bg-red-500 hover:bg-red-600 transition flex items-center justify-center"
                  >
                    {isDeleting ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : (
                      "Yes, Cancel"
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <MobileBottomNav />
    </motion.div>
  );
};

// ── Detail Row Component ──────────────────────────────────────────────────
const DetailRow = ({ icon, label, value, mono, placeholder, valueColor }) => (
  <div className="flex items-start justify-between gap-4 px-4 py-3.5">
    <div
      className="flex items-center gap-2 flex-shrink-0"
      style={{ color: "#94A3B8" }}
    >
      {icon}
      <span className="text-[11px] font-bold uppercase tracking-wider whitespace-nowrap">
        {label}
      </span>
    </div>
    <span
      className={`text-sm text-right break-all ${mono ? "font-mono" : "font-semibold"}`}
      style={{ color: valueColor || (value ? "white" : "#4B5563") }}
    >
      {value || placeholder || "—"}
    </span>
  </div>
);

export default TransactionDetail;
