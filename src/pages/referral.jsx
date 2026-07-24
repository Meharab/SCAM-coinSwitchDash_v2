import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Users,
  Search,
  Copy,
  CheckCheck,
  Share2,
  User,
  Phone,
  Mail,
  ShieldCheck,
  ShieldOff,
  Link2,
  Loader2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getProfile, getReferralChainList } from "../api/auth";

const theme = {
  bg: "#080C10",
  card: "#121820",
  border: "#1F2937",
  neon: "#00FF9D",
  textMuted: "#94A3B8",
  red: "#EF4444",
};

const formatDate = (t) =>
  t
    ? new Date(Number(t)).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "—";

const ReferralList = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [commissionPercent, setCommissionPercent] = useState(0);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [list, setList] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const limit = 1000;

  // Fetch profile for referral code/link
  // Change this line in ReferralList.jsx
  useEffect(() => {
    getProfile()
      .then((res) => {
        (setProfile(res.data?.data?.user),
          setCommissionPercent(res.data?.data?.commissionPercent.value));
      }) // ← fix
      .catch(console.error);
  }, []);

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 400);
    return () => clearTimeout(t);
  }, [search]);

  // Fetch referral list
  const fetchList = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getReferralChainList({
        search: debouncedSearch,
        page,
        limit,
      });
      const msg = res.data?.message;
      setList(msg?.data || []);
      setTotal(msg?.total || 0);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, page]);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  const referralCode = profile?.referralCode || "";
  const referralLink = referralCode
    ? `https://api.coinswitchpay.in/refer/${referralCode}`
    : "";
  const referralDownload = `https://coinswitchpay.in/coin-switch-pay.apk`;
  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text).then(() => {
      if (type === "code") {
        setCopiedCode(true);
        setTimeout(() => setCopiedCode(false), 2000);
      } else {
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2000);
      }
    });
  };

  const handleShare = () => {
    const message = `
Welcome to COINSWITCHPAY 🚀
INDIA'S leading crypto exchange 💱

P2P trading | INR to Token trading | 
USDT sell via all payment methods: UPI, IMPS, RTGS, CDM

🎁 Sign up with my code and get 1000 Tokens + 10 USDT bonus on your first deposit!

Referral Commission: ${commissionPercent}% 

Use my referral code: ${referralCode}

Sign up / Registration:
${referralLink}

Download the App:
${referralDownload}

🚀 Start trading now and earn rewards!
`;

    if (navigator.share) {
      navigator.share({
        title: "Join CoinswitchPay",
        text: message,
      });
    } else {
      navigator.clipboard.writeText(message);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <motion.div
      initial={{ x: "100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: "-100%", opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="min-h-screen text-white pb-24"
      style={{ backgroundColor: theme.bg }}
    >
      {/* Header */}
      <header
        className="sticky top-0 z-40 px-4 py-3 flex items-center gap-3 border-b"
        style={{ backgroundColor: theme.card, borderColor: theme.border }}
      >
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-lg hover:bg-white/5 transition"
        >
          <ArrowLeft size={22} />
        </button>
        <h1 className="text-lg font-bold">My Referrals</h1>
        <span
          className="ml-auto text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest"
          style={{
            backgroundColor: "rgba(0,255,157,0.1)",
            color: theme.neon,
            border: "1px solid rgba(0,255,157,0.3)",
          }}
        >
          {total} Referred
        </span>
      </header>

      <main className="max-w-2xl mx-auto p-4 space-y-4">
        {/* Referral Card */}
        <div
          className="rounded-2xl p-5 border space-y-4"
          style={{
            background:
              "linear-gradient(135deg, rgba(0,255,157,0.06) 0%, rgba(0,0,0,0) 100%), #121820",
            borderColor: "rgba(0,255,157,0.15)",
          }}
        >
          <div className="flex items-center gap-2">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: "rgba(0,255,157,0.1)" }}
            >
              <Users size={18} style={{ color: theme.neon }} />
            </div>
            <div>
              <p className="text-sm font-black text-white">Your Referral</p>
              <p className="text-[10px]" style={{ color: theme.textMuted }}>
                Share & earn together
              </p>
            </div>
          </div>

          <div>
            <p className="text-sm font-black text-white">Your Referral</p>
            <p
              className="text-[10px] flex items-center gap-1"
              style={{ color: theme.neon }}
            >
              <span className="opacity-70" style={{ color: theme.textMuted }}>
                Earn
              </span>
              {commissionPercent ?? 0}% Commission
            </p>
          </div>

          {/* Code row */}
          <div>
            <p
              className="text-[10px] font-black uppercase tracking-widest mb-1.5"
              style={{ color: theme.textMuted }}
            >
              Referral Code
            </p>
            <div
              className="flex items-center justify-between rounded-xl px-4 py-3 border"
              style={{
                backgroundColor: "rgba(0,0,0,0.4)",
                borderColor: theme.border,
              }}
            >
              <span
                className="font-mono font-black text-lg tracking-widest"
                style={{ color: theme.neon }}
              >
                {referralCode || "—"}
              </span>
              <button
                onClick={() => handleCopy(referralCode, "code")}
                className="p-1.5 rounded-lg hover:bg-white/5 transition"
              >
                {copiedCode ? (
                  <CheckCheck size={16} style={{ color: theme.neon }} />
                ) : (
                  <Copy size={16} style={{ color: theme.textMuted }} />
                )}
              </button>
            </div>
          </div>

          {/* Link row */}
          <div>
            <p
              className="text-[10px] font-black uppercase tracking-widest mb-1.5"
              style={{ color: theme.textMuted }}
            >
              Referral Link
            </p>
            <div
              className="flex items-center gap-2 rounded-xl px-4 py-3 border"
              style={{
                backgroundColor: "rgba(0,0,0,0.4)",
                borderColor: theme.border,
              }}
            >
              <Link2 size={14} style={{ color: theme.textMuted }} />
              <span
                className="flex-1 text-xs truncate font-mono"
                style={{ color: theme.textMuted }}
              >
                {referralLink || "—"}
              </span>
              <button
                onClick={() => handleCopy(referralLink, "link")}
                className="p-1.5 rounded-lg hover:bg-white/5 transition"
              >
                {copiedLink ? (
                  <CheckCheck size={15} style={{ color: theme.neon }} />
                ) : (
                  <Copy size={15} style={{ color: theme.textMuted }} />
                )}
              </button>
            </div>
          </div>

          <button
            onClick={handleShare}
            className="w-full py-3 rounded-xl font-black text-sm flex items-center justify-center gap-2 transition active:scale-95"
            style={{
              backgroundColor: theme.neon,
              color: "#000",
              boxShadow: "0 0 20px rgba(0,255,157,0.25)",
            }}
          >
            <Share2 size={16} /> Share Referral
          </button>
        </div>

        {/* Search */}
        <div
          className="flex items-center gap-3 rounded-xl px-4 py-3 border"
          style={{ backgroundColor: theme.card, borderColor: theme.border }}
        >
          <Search size={16} style={{ color: theme.textMuted }} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email or mobile..."
            className="flex-1 bg-transparent outline-none text-sm text-white placeholder:text-gray-600"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="text-lg leading-none"
              style={{ color: theme.textMuted }}
            >
              ×
            </button>
          )}
        </div>

        {/* List */}
        <div className="space-y-3">
          {loading ? (
            <div className="flex justify-center py-12">
              <Loader2
                size={28}
                className="animate-spin"
                style={{ color: theme.neon }}
              />
            </div>
          ) : list.length === 0 ? (
            <div
              className="rounded-2xl p-8 text-center border"
              style={{ backgroundColor: theme.card, borderColor: theme.border }}
            >
              <Users
                size={36}
                className="mx-auto mb-3"
                style={{ color: theme.textMuted }}
              />
              <p className="font-bold text-white">No referrals found</p>
              <p className="text-xs mt-1" style={{ color: theme.textMuted }}>
                {search
                  ? "Try a different search"
                  : "Share your code to invite friends"}
              </p>
            </div>
          ) : (
            <AnimatePresence>
              {list.map((user, idx) => (
                <motion.div
                  key={user._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  className="rounded-2xl p-4 border flex items-center gap-4"
                  style={{
                    backgroundColor: theme.card,
                    borderColor: theme.border,
                  }}
                >
                  {/* Avatar */}
                  <div
                    className="w-11 h-11 rounded-xl flex-shrink-0 flex items-center justify-center overflow-hidden"
                    style={{
                      backgroundColor: "rgba(0,255,157,0.08)",
                      border: "1px solid rgba(0,255,157,0.15)",
                    }}
                  >
                    {user.image ? (
                      <img
                        src={user.image}
                        alt={user.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User size={20} style={{ color: theme.neon }} />
                    )}
                  </div>
                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="font-bold text-white text-sm truncate">
                        {user.name}
                      </p>
                      {!user.isDisable ? (
                        <ShieldCheck size={12} style={{ color: theme.neon }} />
                      ) : (
                        <ShieldOff
                          size={12}
                          style={{ color: theme.textMuted }}
                        />
                      )}
                    </div>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Phone size={10} style={{ color: theme.textMuted }} />
                      <span
                        className="text-[11px]"
                        style={{ color: theme.textMuted }}
                      >
                        {user.mobile}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Mail size={10} style={{ color: theme.textMuted }} />
                      <span
                        className="text-[11px] truncate"
                        style={{ color: theme.textMuted }}
                      >
                        {user.email}
                      </span>
                    </div>
                  </div>
                  {/* Right */}
                  <div className="text-right flex-shrink-0 space-y-1">
                    <span
                      className="text-[10px] font-black font-mono px-2 py-0.5 rounded-lg block"
                      style={{
                        backgroundColor: "rgba(0,255,157,0.08)",
                        color: theme.neon,
                        border: "1px solid rgba(0,255,157,0.15)",
                      }}
                    >
                      {user.referralCode?.toUpperCase()}
                    </span>
                    <p
                      className="text-[10px]"
                      style={{ color: theme.textMuted }}
                    >
                      {formatDate(user.createdAt)}
                    </p>
                    <span
                      className="text-[9px] font-bold px-1.5 py-0.5 rounded-md inline-block"
                      style={{
                        backgroundColor: user.isDisable
                          ? "rgba(239,68,68,0.1)"
                          : "rgba(0,255,157,0.08)",
                        color: user.isDisable ? theme.red : theme.neon,
                      }}
                    >
                      {user.isDisable ? "Disabled" : "Active"}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between pt-2">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className="flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-bold disabled:opacity-40 transition"
              style={{
                backgroundColor: "rgba(255,255,255,0.05)",
                color: theme.textMuted,
              }}
            >
              <ChevronLeft size={16} /> Prev
            </button>
            <span className="text-xs" style={{ color: theme.textMuted }}>
              Page <span className="text-white font-bold">{page}</span> /{" "}
              <span className="text-white font-bold">{totalPages}</span>
            </span>
            <button
              disabled={page === totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-bold disabled:opacity-40 transition"
              style={{
                backgroundColor: "rgba(255,255,255,0.05)",
                color: theme.textMuted,
              }}
            >
              Next <ChevronRight size={16} />
            </button>
          </div>
        )}
      </main>
    </motion.div>
  );
};

export default ReferralList;
