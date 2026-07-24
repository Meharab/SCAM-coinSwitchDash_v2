import React, { useState, useEffect, useCallback } from "react";
import {
  ArrowLeft,
  ArrowDownLeft,
  ArrowUpRight,
  RefreshCw,
  Clock,
  Send,
  Loader,
  CheckCircle,
  XCircle,
  Loader2,
} from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
// import MobileBottomNav from "../components/new/MobileBottomNav";
import { getP2PTransactions } from "../api/auth";
import MobileBottomNav from "../components/new/MobileBottomNav";

const theme = {
  bg: "#080C10",
  card: "#121820",
  neon: "#00FF9D",
  border: "#1F2937",
  textMuted: "#94A3B8",
};

const STATUS_CONFIG = {
  pending: {
    label: "Pending",
    color: "#F59E0B",
    bg: "#FEF3C7",
    icon: Clock,
  },
  requested: {
    label: "Requested",
    color: "#F59E0B",
    bg: "#FEF3C7",
    icon: Send,
  },
  process: {
    label: "Processing",
    color: "#91ba40",
    bg: "#ECFCCB",
    icon: Loader,
  },
  approve: {
    label: "Completed",
    color: "#00FF9D",
    bg: "#DCFCE7",
    icon: CheckCircle,
  },
  reject: {
    label: "Rejected",
    color: "#EF4444",
    bg: "#FEE2E2",
    icon: XCircle,
  },
};

function StatusBadge({ status, isDisputed }) {
  const key = isDisputed ? "disputed" : status?.toLowerCase();
  const cfg = STATUS_CONFIG[key] || STATUS_CONFIG.pending;
  const Icon = cfg.icon;
  return (
    <span
      className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap"
      style={{ color: cfg.color, backgroundColor: cfg.bg }}
    >
      <Icon size={10} />
      {cfg.label}
    </span>
  );
}

function P2PCard({ tx, txType, onClick }) {
  const isBuy = txType === "buy";
  const date = tx.createdAt
    ? new Date(Number(tx.createdAt)).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "—";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={onClick}
      className="flex items-center gap-3 p-3.5 rounded-xl border transition-all cursor-pointer active:scale-[0.98]"
      style={{
        backgroundColor: "rgba(0,0,0,0.3)",
        borderColor: theme.border,
      }}
      whileHover={{ borderColor: "rgba(0,255,157,0.2)" }}
    >
      {/* Icon */}
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{
          backgroundColor: isBuy
            ? "rgba(0,255,157,0.08)"
            : "rgba(239,68,68,0.08)",
          border: `1px solid ${isBuy ? "rgba(0,255,157,0.2)" : "rgba(239,68,68,0.2)"}`,
        }}
      >
        {isBuy ? (
          <ArrowDownLeft size={18} style={{ color: theme.neon }} />
        ) : (
          <ArrowUpRight size={18} style={{ color: "#EF4444" }} />
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-0.5 gap-2">
          <p className="text-sm font-bold truncate text-white">
            {tx.name || (isBuy ? "Buy Order" : "Sell Order")}
          </p>
          <span
            className="font-black text-sm flex-shrink-0"
            style={{ color: isBuy ? theme.neon : "#EF4444" }}
          >
            {isBuy ? "+" : "-"}
            {tx.amount} {tx.walletType}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <span
              className="text-[11px] block truncate"
              style={{ color: theme.textMuted }}
            >
              {tx.counterParty?.name || "Unknown"} · ₹{tx.rate}/unit
            </span>
            <span className="text-[10px]" style={{ color: theme.textMuted }}>
              {date}
            </span>
          </div>
          <StatusBadge status={tx.status} isDisputed={tx.dispute?.isDisputed} />
        </div>
      </div>
    </motion.div>
  );
}

const P2PTransactions = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState(location.state?.tab || "buy");
  const [transactions, setTransactions] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const navigate = useNavigate();

  const fetchTransactions = useCallback(
    async (pageNum = 1, tab = activeTab, append = false) => {
      try {
        if (pageNum === 1) setLoading(true);
        else setLoadingMore(true);

        // ── Real API ────────────────────────────────────────────────────────
        const res = await getP2PTransactions(pageNum, tab);

        const apiData = res?.data?.data;
        const list = apiData?.data ?? [];
        const totalPages = apiData?.pages ?? 1;

        if (append) setTransactions((prev) => [...prev, ...list]);
        else setTransactions(list);

        setHasMore(pageNum < totalPages);
        setPage(pageNum);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [activeTab],
  );

  useEffect(() => {
    fetchTransactions(1, activeTab, false);
  }, [activeTab]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setPage(1);
  };

  return (
    <motion.div
      initial={{ x: "100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: "-100%", opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="min-h-screen text-white pb-24 md:pb-6"
      style={{ backgroundColor: theme.bg }}
    >
      {/* Header */}
      <header
        className="sticky top-0 z-50 px-4 py-3 flex items-center justify-between border-b"
        style={{ backgroundColor: theme.card, borderColor: theme.border }}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/profile-page")}
            className="p-2 rounded-lg hover:bg-white/5 transition"
          >
            <ArrowLeft size={22} />
          </button>
          <h1 className="text-lg font-bold">P2P History</h1>
        </div>
        <button
          onClick={() => fetchTransactions(1, activeTab, false)}
          className="p-2 rounded-xl hover:bg-white/5 transition"
        >
          <RefreshCw size={16} style={{ color: theme.textMuted }} />
        </button>
      </header>

      {/* Tab Switcher */}
      <div className="px-4 pt-4">
        <div
          className="flex p-1 rounded-2xl"
          style={{
            backgroundColor: theme.card,
            border: `1px solid ${theme.border}`,
          }}
        >
          {["buy", "sell"].map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabChange(tab)}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all"
              style={
                activeTab === tab
                  ? {
                      backgroundColor: tab === "buy" ? theme.neon : "#EF4444",
                      color: "#000",
                    }
                  : { color: theme.textMuted }
              }
            >
              {tab === "buy" ? (
                <ArrowDownLeft size={14} />
              ) : (
                <ArrowUpRight size={14} />
              )}
              {tab} Orders
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <main className="max-w-2xl mx-auto p-4 space-y-3">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <Loader2
              size={32}
              className="animate-spin"
              style={{ color: theme.neon }}
            />
            <p
              className="text-xs font-bold tracking-widest"
              style={{ color: theme.textMuted }}
            >
              LOADING...
            </p>
          </div>
        ) : transactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center"
              style={{
                backgroundColor: "rgba(255,255,255,0.04)",
                border: `1px solid ${theme.border}`,
              }}
            >
              {activeTab === "buy" ? (
                <ArrowDownLeft size={28} style={{ color: theme.textMuted }} />
              ) : (
                <ArrowUpRight size={28} style={{ color: theme.textMuted }} />
              )}
            </div>
            <p className="text-sm font-bold text-white">
              No {activeTab} orders
            </p>
            <p
              className="text-xs text-center"
              style={{ color: theme.textMuted }}
            >
              Your {activeTab} P2P transactions will appear here.
            </p>
          </div>
        ) : (
          transactions.map((tx, i) => (
            <motion.div
              key={tx._id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <P2PCard
                tx={tx}
                txType={activeTab}
                onClick={() =>
                  navigate(`/p2p-detail/${tx._id}`, {
                    state: { tx, txType: activeTab },
                  })
                }
              />
            </motion.div>
          ))
        )}

        {hasMore && !loading && (
          <button
            onClick={() => fetchTransactions(page + 1, activeTab, true)}
            className="w-full py-3 rounded-xl text-sm font-bold transition-all"
            style={{
              backgroundColor: "rgba(0,255,157,0.05)",
              color: theme.neon,
              border: `1px solid rgba(0,255,157,0.15)`,
            }}
          >
            {loadingMore ? "Loading..." : "Load More"}
          </button>
        )}
      </main>

      <div style={{ flexShrink: 0 }}>
        <MobileBottomNav />
      </div>
    </motion.div>
  );
};

export default P2PTransactions;
