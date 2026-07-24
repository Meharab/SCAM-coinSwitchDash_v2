import React, { useState, useEffect, useCallback } from "react";
import {
  ArrowLeft,
  ArrowDownLeft,
  RefreshCw,
  ChevronDown,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";
import MobileBottomNav from "../components/new/MobileBottomNav";
import { getTransactionList } from "../api/auth";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const theme = {
  bg: "#080C10",
  card: "#121820",
  neon: "#00FF9D",
  border: "#1F2937",
  textMuted: "#94A3B8",
};
const STATUS_CONFIG = {
  pending: {
    icon: Clock,
    color: "#F59E0B",
    bg: "rgba(245,158,11,0.1)",
    label: "Pending",
  },

  process: {
    icon: Loader2,
    color: "#3B82F6",
    bg: "rgba(59,130,246,0.1)",
    label: "Processing",
  },

  approve: {
    icon: CheckCircle2,
    color: "#00FF9D",
    bg: "rgba(0,255,157,0.1)",
    label: "Approved",
  },

  reject: {
    icon: XCircle,
    color: "#EF4444",
    bg: "rgba(239,68,68,0.1)",
    label: "Rejected",
  },

  cancel: {
    icon: XCircle,
    color: "#9CA3AF",
    bg: "rgba(156,163,175,0.1)",
    label: "Cancelled",
  },

  expired: {
    icon: AlertCircle,
    color: "#EF4444",
    bg: "rgba(239,68,68,0.1)",
    label: "Expired",
  },
};
function StatusBadge({ status }) {
  const cfg = STATUS_CONFIG[status?.toLowerCase()] || STATUS_CONFIG.pending;
  const Icon = cfg.icon;
  return (
    <span
      className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold"
      style={{ color: cfg.color, backgroundColor: cfg.bg }}
    >
      <Icon size={11} />
      {cfg.label}
    </span>
  );
}

function TxCard({ tx, walletType, onClick }) {
  const amount = tx.amount ?? 0;
  const symbol = walletType?.toUpperCase() === "USDT" ? "$" : "₹";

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
    <div
      onClick={onClick}
      className="flex items-center gap-3 p-3.5 rounded-xl border transition-all hover:border-white/10 cursor-pointer"
      style={{ backgroundColor: "rgba(0,0,0,0.3)", borderColor: theme.border }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{
          backgroundColor: "rgba(0,255,157,0.08)",
          border: "1px solid rgba(0,255,157,0.2)",
        }}
      >
        <ArrowDownLeft size={18} style={{ color: theme.neon }} />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-0.5">
          <p className="text-sm font-bold truncate">Deposit</p>
          <span
            className="font-black text-sm ml-2"
            style={{ color: theme.neon }}
          >
            +{symbol}
            {Number(amount).toFixed(2)}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-[11px]" style={{ color: theme.textMuted }}>
            {date}
          </span>
          <StatusBadge status={tx.status} />
        </div>
      </div>
    </div>
  );
}

const Transactions = ({ walletType = "USDT" }) => {
  const [transactions, setTransactions] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const navigate = useNavigate();

  const fetchTransactions = useCallback(
    async (pageNum = 1, append = false) => {
      try {
        if (pageNum === 1) setLoading(true);
        else setLoadingMore(true);

        const res = await getTransactionList(
          pageNum,
          10,
          "deposit",
          walletType,
        );

        const apiData = res?.data?.data;
        const list = apiData?.data ?? [];
        const totalPages = apiData?.pages ?? 1;

        if (append) {
          setTransactions((prev) => [...prev, ...list]);
        } else {
          setTransactions(list);
        }

        setHasMore(pageNum < totalPages);
        setPage(pageNum);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [walletType],
  );

  useEffect(() => {
    fetchTransactions(1, false);
  }, [fetchTransactions]);

  const handleLoadMore = () => {
    if (!loadingMore && hasMore) {
      fetchTransactions(page + 1, true);
    }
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
      <header
        className="sticky top-0 z-50 px-4 py-3 flex items-center justify-between border-b"
        style={{ backgroundColor: theme.card, borderColor: theme.border }}
      >
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="p-2 rounded-lg">
            <ArrowLeft size={22} />
          </button>
          <h1 className="text-lg font-bold">Deposit History</h1>
        </div>

        <button
          onClick={() => fetchTransactions(1, false)}
          className="p-2 rounded-xl"
        >
          <RefreshCw size={16} style={{ color: theme.textMuted }} />
        </button>
      </header>

      <main className="max-w-2xl mx-auto p-4 space-y-3">
        {transactions.map((tx) => (
          <TxCard
            key={tx._id}
            tx={tx}
            walletType={walletType}
            onClick={() =>
              navigate(`/deposit-detail/${tx._id}`, {
                state: tx,
              })
            }
          />
        ))}

        {hasMore && (
          <button
            onClick={handleLoadMore}
            className="w-full py-3 rounded-xl text-sm font-bold"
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

      <MobileBottomNav />
    </motion.div>
  );
};

export default Transactions;
