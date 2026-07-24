import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Copy,
  Hash,
  ReceiptText,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { motion } from "framer-motion";
import MobileBottomNav from "../components/new/MobileBottomNav";
import { toast } from "react-toastify";
import { useEffect } from "react";
import { useState } from "react";
import { getSellById } from "../api/auth";

const theme = {
  bg: "#080C10",
  card: "#121820",
  border: "#1F2937",
  neon: "#00FF9D",
  textMuted: "#94A3B8",
  accent: "#6366F1", // Indigo for Token/INR
};

const SellHistoryDetail = () => {
  // const { state: tx } = useLocation();
  const navigate = useNavigate();

  const { id } = useParams();

  console.log("id", id);

  const [tx, setTx] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSell = async () => {
      try {
        const res = await getSellById({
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

  if (!tx) {
    return (
      <div className="flex items-center justify-center min-h-screen text-white bg-[#080C10]">
        Sell order not found
      </div>
    );
  }

  const isInr = tx.walletType?.toUpperCase() === "TOKEN" || tx.type === "TOKEN";

  const copyToClipboard = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(`${label} copied!`, {
        position: "top-right",
        autoClose: 2000,
      });
    } catch (err) {
      toast.error("Failed to copy");
    }
  };

  const formatDate = (t) =>
    t
      ? new Date(Number(t)).toLocaleString("en-IN", {
          day: "2-digit",
          month: "short",
          hour: "2-digit",
          minute: "2-digit",
        })
      : "-";

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen text-white pb-32 font-sans"
      style={{ backgroundColor: theme.bg }}
    >
      {/* --- Sticky Header --- */}
      <header
        className="sticky top-0 z-50 px-4 py-4 flex items-center justify-between border-b backdrop-blur-md bg-opacity-80"
        style={{ backgroundColor: theme.card, borderColor: theme.border }}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-base font-bold leading-tight">Order Details</h1>
          </div>
        </div>

        <span
          className="text-[10px] font-black px-3 py-1.5 rounded-lg border tracking-widest"
          style={{
            backgroundColor: isInr
              ? "rgba(99,102,241,0.1)"
              : "rgba(0,255,157,0.05)",
            color: isInr ? "#818CF8" : theme.neon,
            borderColor: isInr ? "rgba(99,102,241,0.2)" : "rgba(0,255,157,0.2)",
          }}
        >
          {isInr ? "TOKEN" : "USDT"}
        </span>
      </header>

      <main className="max-w-xl mx-auto p-4 space-y-4">
        {/* --- Main Info Card --- */}
        <div
          className="rounded-2xl p-5 border shadow-xl"
          style={{ backgroundColor: theme.card, borderColor: theme.border }}
        >
          <div className="space-y-4">
            <Row
              icon={<Hash size={14} className="text-slate-500" />}
              label="Order ID"
              value={
                <div className="flex items-center gap-2 bg-black/30 px-2 py-1 rounded border border-white/5">
                  <span className="font-mono text-xs">{tx.orderId}</span>
                  <button
                    onClick={() => copyToClipboard(tx.orderId, "ID")}
                    className="text-slate-500 hover:text-white"
                  >
                    <Copy size={12} />
                  </button>
                </div>
              }
            />

            <div className="grid grid-cols-2 gap-4 py-2 border-y border-white/5 my-2">
              <div>
                <p className="text-[11px] text-slate-500 font-bold uppercase mb-1">
                  Selling Amount
                </p>
                <p className="text-lg font-bold">
                  {isInr
                    ? `${tx.amount.toFixed(2)} TOKEN`
                    : `${tx.amount.toFixed(2)} USDT`}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-slate-500 font-bold uppercase mb-1">
                  Exchange Rate
                </p>
                <p className="text-lg font-bold text-slate-300">
                  {isInr ? `₹${tx.rate}` : `${tx.rate}`}
                </p>
              </div>
            </div>

            <Row
              label="Total Settlement"
              value={
                <span className="text-lg font-black text-white">
                  ₹{(Number(tx.rate) * Number(tx.amount.toFixed(2))).toFixed(2)}
                </span>
              }
            />

            <Row
              label="Order Status"
              value={
                <div className="flex items-center gap-1.5 font-bold uppercase text-[11px]">
                  <div
                    className={`w-2 h-2 rounded-full animate-pulse ${tx.status === "pending" ? "bg-amber-500" : "bg-emerald-500"}`}
                  />
                  <span
                    style={{
                      color: tx.status === "pending" ? "#F59E0B" : theme.neon,
                    }}
                  >
                    {tx.status}
                  </span>
                </div>
              }
            />
          </div>
        </div>

        {/* --- Payment Methods Section --- */}
        {tx.paymentMethods && (
          <div
            className="rounded-2xl p-5 border bg-gradient-to-b from-transparent to-black/20"
            style={{ borderColor: theme.border }}
          >
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">
              Payout Destination
            </p>
            <div className="space-y-3">
              <Row
                label="Method"
                value={
                  <span className="bg-white/5 px-2 py-1 rounded text-xs font-bold">
                    {tx.paymentMethods.methodType}
                  </span>
                }
              />

              {tx.paymentMethods.methodType === "UPI" ? (
                <>
                  <Row label="Holder Name" value={tx.paymentMethods?.label} />
                  <Row
                    label="UPI ID"
                    value={tx.paymentMethods.details?.upiId}
                  />
                </>
              ) : (
                <>
                  <Row label="Bank Name" value={tx.paymentMethods.label} />
                  <Row
                    label="A/c Holder"
                    value={tx.paymentMethods.details?.accountHolderName}
                  />
                  <Row
                    label="A/c Number"
                    value={tx.paymentMethods.details?.accountNumber}
                  />
                  <Row label="IFSC" value={tx.paymentMethods.details?.ifsc} />
                </>
              )}
            </div>
          </div>
        )}

        {/* --- IMPROVED PAID HISTORY SECTION --- */}
        {tx.paidList?.length > 0 && (
          <div className="pt-2">
            <div className="flex items-center gap-2 mb-3 px-1">
              <ReceiptText size={16} className="text-slate-500" />
              <h3 className="text-xs uppercase tracking-widest font-black text-slate-500">
                Payment Timeline
              </h3>
            </div>

            {/* Ek hi container ke andar saari list */}
            <div
              className="rounded-2xl border overflow-hidden shadow-2xl"
              style={{ backgroundColor: theme.card, borderColor: theme.border }}
            >
              {[...tx.paidList]
                .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                .map((p, i) => (
                  <div
                    key={i}
                    className={`p-5 relative transition-colors hover:bg-white/[0.01] ${
                      i !== tx.paidList.length - 1
                        ? "border-b border-white/5"
                        : ""
                    }`}
                  >
                    {/* Top Row: Amount & Date */}
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex gap-3">
                        <div className="mt-1.5 w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.4)]" />
                        <div>
                          <p className="text-xs text-slate-500 font-bold uppercase tracking-tighter leading-none mb-1">
                            Received Amount
                          </p>
                          <p className="text-xl font-black text-white">
                            ₹{p.amount}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter leading-none mb-1">
                          Status
                        </p>
                        <p className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full inline-block">
                          SUCCESS
                        </p>
                      </div>
                    </div>

                    {/* UTR BOX - Bigger and Clearer */}
                    {p.hash && (
                      <div
                        onClick={() => copyToClipboard(p.hash, "UTR")}
                        className="group cursor-pointer flex items-center justify-between gap-4 p-3 rounded-xl bg-black/40 border border-white/5 hover:border-emerald-500/30 transition-all active:scale-[0.98]"
                      >
                        <div className="overflow-hidden">
                          <p className="text-[9px] font-black text-slate-600 uppercase tracking-[0.15em] mb-0.5">
                            Transaction UTR Number
                          </p>
                          <p className="text-sm font-mono text-emerald-400 font-medium truncate tracking-wide">
                            {p.hash}
                          </p>
                        </div>

                        <div className="flex-shrink-0 p-2 rounded-lg bg-white/5 group-hover:bg-emerald-500 group-hover:text-black transition-colors">
                          <Copy size={14} />
                        </div>
                      </div>
                    )}

                    <div className="mt-3 flex items-center gap-1.5 text-[10px] text-slate-500 font-medium">
                      <Clock size={10} />
                      <span>Paid on {formatDate(p.createdAt)}</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        <div className="flex justify-center py-4">
          <p className="text-[11px] text-slate-600 font-medium italic">
            Order created on {formatDate(tx.createdAt)}
          </p>
        </div>
      </main>

      <MobileBottomNav />
    </motion.div>
  );
};

// Reusable Row Component with better spacing
const Row = ({ label, value, icon }) => (
  <div className="flex justify-between items-center text-sm gap-4 py-0.5">
    <div className="flex items-center gap-2">
      {icon}
      <span className="text-slate-400 font-medium">{label}</span>
    </div>
    <div className="font-bold text-right text-slate-100 break-all">
      {value || "-"}
    </div>
  </div>
);

export default SellHistoryDetail;
