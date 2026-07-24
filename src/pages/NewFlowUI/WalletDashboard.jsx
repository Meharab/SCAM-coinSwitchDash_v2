import React, { useEffect, useState } from "react";
import {
  Bell,
  Shield,
  Zap,
  Wallet,
  CircleDot,
  TrendingUp,
  TrendingDown,
  Trophy,
  RefreshCw,
} from "lucide-react";
import MobileBottomNav from "../../components/new/MobileBottomNav";
import { getWallet, getTodayCommission } from "../../api/auth";

// ─── THEME ────────────────────────────────────────────────────────────────────
const theme = {
  bg: "#0B0F13",
  card: "#161B22",
  accent: "#00FF9D",
  blue: "#3B82F6",
};

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
const WalletDashboard = () => {
  const [wallet, setWallet] = useState(null);
  const [todayCommission, setTodayCommission] = useState(0);
  // const [totalCommission, setTotalCommission] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchWallet = async () => {
    try {
      setLoading(true);
      setError(null);

      const [walletRes, todayRes] = await Promise.all([
        getWallet(),
        getTodayCommission(),
      ]);

      if (!walletRes.data.error) {
        setWallet(walletRes.data.data);
      }

      if (!todayRes.data.error) {
        setTodayCommission(todayRes.data.data);
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWallet();
  }, []);

  return (
    <div
      style={{ backgroundColor: theme.bg }}
      className="min-h-screen text-white font-sans pb-28 md:pb-10"
    >
      {/* HEADER */}
      <header className="max-w-7xl mx-auto px-6 py-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl md:text-2xl font-bold tracking-tighter">
            Wallet{" "}
            <span className="hidden md:inline" style={{ color: theme.accent }}>
              Overview
            </span>
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={fetchWallet}
            className="bg-[#161B22] p-2.5 rounded-xl border border-gray-800 hover:border-gray-600 transition-colors"
            title="Refresh"
          >
            <RefreshCw
              size={18}
              className={`text-gray-400 ${loading ? "animate-spin" : ""}`}
            />
          </button>
          <div className="bg-[#161B22] p-2.5 rounded-xl border border-gray-800">
            <Bell size={20} className="text-gray-400" />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6">
        {error && (
          <div className="mb-4 px-4 py-3 bg-red-900/30 border border-red-700/40 rounded-xl text-red-400 text-sm">
            {error}
          </div>
        )}

        {loading && !wallet ? (
          <SkeletonLoader />
        ) : wallet ? (
          <WalletContent
            wallet={wallet}
            todayCommission={todayCommission}
            // totalCommission={totalCommission}
          />
        ) : null}
      </main>

      {/* FOOTER */}
      <div className="fixed bottom-0 left-0 w-full z-50">
        <MobileBottomNav />
      </div>
    </div>
  );
};

// ─── WALLET CONTENT ───────────────────────────────────────────────────────────
const WalletContent = ({ wallet, todayCommission }) => {
  const {
    totalUsdt,
    totalToken,
    totalUsdtCommission,
    totalTokenCommission,
    stats,
    activeSelling,
  } = wallet;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* LEFT COLUMN */}
      <div className="lg:col-span-8 space-y-6">
        {/* Balance Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <BalanceCard
            title="Available USDT Balance"
            amount={totalUsdt.toFixed(2)}
            unit="USDT"
            color={theme.accent}
          />
          <BalanceCard
            title="Available Token Balance"
            amount={totalToken.toFixed(2)}
            unit="TOKENS"
            color={theme.blue}
          />
        </div>

        {/* Today's Activity */}
        <section>
          <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] mb-4 text-gray-500">
            Today's Activity
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <MiniStats
              label="Today Buy & Deposit"
              value={`+${stats.usdtBuy.toFixed(2)}`}
              unit="USDT"
              isPositive
            />
            <MiniStats
              label="Today Buy Tokens"
              value={`+${stats.tokenBuy.toFixed(2)}`}
              unit="Tokens"
              isPositive
            />
            <MiniStats
              label="Today Sold USDT"
              value={`-${stats.usdtSold.toFixed(2)}`}
              unit="USDT"
              isPositive={false}
            />
            <MiniStats
              label="Today Sold Tokens"
              value={`-${stats.tokenSold.toFixed(2)}`}
              unit="Tokens"
              isPositive={false}
            />
          </div>
        </section>
      </div>

      {/* RIGHT COLUMN */}
      <div className="lg:col-span-4 space-y-6">
        {/* Team Earnings */}
        <div className="bg-[#161B22] rounded-[2rem] p-6 border border-gray-800/50">
          <h3 className="text-[10px] font-bold text-gray-500 uppercase mb-6 tracking-widest">
            Team Earnings USDT
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
            <EarningItem
              label="Today Team Commission"
              value={`${todayCommission?.usdtAmount?.toFixed(2)}`}
              icon={<Trophy size={14} />}
              color={theme.accent}
            />
            <div className="hidden lg:block h-[1px] bg-gray-800 my-1" />
            <EarningItem
              label="Total Team Commission"
              value={`${totalUsdtCommission.toFixed(2)}`}
              icon={<Trophy size={14} />}
              color="#F59E0B"
            />
          </div>
        </div>

        <div className="bg-[#161B22] rounded-[2rem] p-6 border border-gray-800/50">
          <h3 className="text-[10px] font-bold text-gray-500 uppercase mb-6 tracking-widest">
            Team Earnings TOKEN
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
            <EarningItem
              label="Today Team Commission"
              value={`${todayCommission?.tokenAmount?.toFixed(2)}`}
              icon={<Trophy size={14} />}
              color={theme.accent}
            />
            <div className="hidden lg:block h-[1px] bg-gray-800 my-1" />
            <EarningItem
              label="Total Team Commission"
              value={`${totalTokenCommission.toFixed(2)}`}
              icon={<Trophy size={14} />}
              color="#F59E0B"
            />
          </div>
        </div>

        {/* Active Selling */}
        <div className="bg-[#161B22] rounded-[2rem] p-6 border border-gray-800/50">
          <h3 className="text-[10px] font-bold text-gray-500 uppercase mb-4 tracking-widest">
            Active Selling
          </h3>
          <div className="space-y-3">
            <StatusRow
              icon={<Zap size={14} />}
              label="Active Token Selling"
              count={`${activeSelling.tokenSelling} Orders`}
              color={theme.blue}
            />
            <StatusRow
              icon={<Wallet size={14} />}
              label="Active USDT Selling"
              count={`${activeSelling.usdtSelling} Orders`}
              color={theme.accent}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── HELPER COMPONENTS ────────────────────────────────────────────────────────

const BalanceCard = ({ title, amount, unit, color }) => (
  <div className="relative bg-[#161B22] border border-gray-800 p-7 rounded-[2.5rem] overflow-hidden">
    <div className="flex items-center justify-between mb-5">
      <div className="flex items-center gap-2">
        <div className="p-1.5 bg-gray-800/50 rounded-lg">
          <Shield size={14} className="text-gray-400" />
        </div>
        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
          {title}
        </span>
      </div>
      <CircleDot size={14} className="text-gray-700" />
    </div>
    <div className="flex items-baseline gap-2">
      <h2 className="text-4xl font-bold tracking-tight">{amount}</h2>
      <span className="text-sm font-bold" style={{ color }}>
        {unit}
      </span>
    </div>
    {/* Side accent */}
    <div
      className="absolute right-0 top-0 h-full w-1 opacity-30"
      style={{ backgroundColor: color }}
    />
  </div>
);

const MiniStats = ({ label, value, unit, isPositive }) => (
  <div className="bg-[#161B22] border border-gray-800/40 p-4 rounded-2xl">
    <div className="flex items-center gap-1.5 mb-3">
      {isPositive ? (
        <TrendingUp size={14} className="text-[#00FF9D]" />
      ) : (
        <TrendingDown size={14} className="text-red-500" />
      )}
      <p
        style={{ fontSize: "0.725rem" }}
        className="text-gray-300 font-semibold"
      >
        {label}
      </p>
    </div>
    <p
      className={`text-xl font-bold ${isPositive ? "text-[#00FF9D]" : "text-red-500"}`}
    >
      {value}
    </p>
    <span className="text-xs font-medium text-gray-500">{unit}</span>
  </div>
);

const EarningItem = ({ label, value, icon, color }) => (
  <div>
    <div className="flex items-center gap-1.5 mb-1">
      <span style={{ color }}>{icon}</span>
      <p className="text-xs text-gray-400 font-bold uppercase">{label}</p>
    </div>
    <p className="text-3xl font-bold" style={{ color }}>
      {value}
    </p>
  </div>
);

const StatusRow = ({ icon, label, count, color }) => (
  <div className="flex items-center justify-between p-3.5 bg-black/30 rounded-xl border border-gray-800/50">
    <div className="flex items-center gap-3">
      <div
        className="p-2 rounded-lg"
        style={{ backgroundColor: `${color}15`, color }}
      >
        {icon}
      </div>
      <span className="text-xs font-semibold text-gray-300">{label}</span>
    </div>
    <span className="text-[10px] font-bold text-[#00FF9D] bg-gray-900 px-2 py-1 rounded-md">
      {count}
    </span>
  </div>
);

// ─── SKELETON LOADER ──────────────────────────────────────────────────────────
const SkeletonBox = ({ className }) => (
  <div className={`animate-pulse bg-gray-800/60 rounded-2xl ${className}`} />
);

const SkeletonLoader = () => (
  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
    <div className="lg:col-span-8 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SkeletonBox className="h-36 rounded-[2.5rem]" />
        <SkeletonBox className="h-36 rounded-[2.5rem]" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[...Array(4)].map((_, i) => (
          <SkeletonBox key={i} className="h-20" />
        ))}
      </div>
    </div>
    <div className="lg:col-span-4 space-y-6">
      <SkeletonBox className="h-40 rounded-[2rem]" />
      <SkeletonBox className="h-36 rounded-[2rem]" />
    </div>
  </div>
);

export default WalletDashboard;
