import { Link, useNavigate } from "react-router-dom";
import {
  Wallet,
  ChevronRight,
  Copy,
  Home,
  Eye,
  EyeOff,
  Shield,
  ArrowRightLeft,
  Bell,
  History,
  SearchX,
} from "lucide-react";
import { Header, Footer } from "../components/Sharedlayout";
import { useState, useEffect } from "react";
import { getProfile, getPendingSellOrders } from "../api/auth";

const cryptoData = [
  {
    id: "bitcoin",
    name: "Bitcoin",
    symbol: "BTC",
    price: 4820450,
    change: 2.45,
    color: "#F7931A",
  },
  {
    id: "ethereum",
    name: "Ethereum",
    symbol: "ETH",
    price: 312000,
    change: 1.12,
    color: "#627EEA",
  },
  {
    id: "solana",
    name: "Solana",
    symbol: "SOL",
    price: 9800,
    change: -1.23,
    color: "#A855F7",
  },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [wallet, setWallet] = useState(null);
  const [sellOrders, setSellOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(false);
  const [hideBalance, setHideBalance] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profRes, ordersRes] = await Promise.all([
          getProfile(),
          getPendingSellOrders(1),
        ]);
        if (!profRes.data.error) {
          setProfile(profRes.data.data.user);
          setWallet(profRes.data.data.wallet);
        }
        if (ordersRes.data && ordersRes.data.data.list) {
          setSellOrders(ordersRes.data.data.list);
        }
      } catch (err) {
        console.error("Fetch Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const copyId = () => {
    navigator.clipboard.writeText(profile?._id || "");
    setToast(true);
    setTimeout(() => setToast(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#0B1118] text-white flex flex-col font-sans">
      <Header />

      {toast && (
        <div className="fixed top-20 right-5 z-[999] bg-[#111827] border border-[#1F2937] rounded-2xl px-5 py-3 shadow-2xl animate-pulse">
          <p className="font-bold text-sm text-[#00D395]">ID Copied ✓</p>
        </div>
      )}

      <main className="flex-1 pt-24 pb-28 px-4 md:px-16 lg:px-32">
        {/* Profile Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">
              Dashboard Overview
            </p>
            <h2 className="text-3xl font-black text-white tracking-tighter uppercase">
              HELLO,{" "}
              <span className="text-[#00D395]">
                {profile?.name || "TRADER"}
              </span>
            </h2>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setHideBalance(!hideBalance)}
              className="p-3 rounded-2xl bg-[#111827] border border-[#2d3542] text-gray-400 hover:text-white transition-colors"
            >
              {hideBalance ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
            <button
              onClick={copyId}
              className="p-3 rounded-2xl bg-[#111827] border border-[#2d3542] text-gray-400 hover:text-white transition-colors"
            >
              <Copy size={20} />
            </button>
          </div>
        </div>

        {/* Balance Cards */}
        {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative overflow-hidden rounded-[2rem] p-8 bg-gradient-to-br from-[#00D395] to-[#059669] shadow-xl shadow-[#00D395]/10">
            <p className="text-xs font-black uppercase opacity-70 tracking-widest">INR Balance</p>
            <h1 className="text-4xl font-black mt-2 tracking-tighter">
              {hideBalance ? "₹ •••••••" : `₹ ${wallet?.balance?.toLocaleString() || "0"}`}
            </h1>
            <Wallet className="absolute -right-4 -bottom-4 w-24 h-24 opacity-10" />
          </div>
          
          <div className="relative overflow-hidden rounded-[2rem] p-8 bg-gradient-to-br from-[#3B82F6] to-[#2563EB] shadow-xl shadow-[#3B82F6]/10">
            <p className="text-xs font-black uppercase opacity-70 tracking-widest">USDT Balance</p>
            <h1 className="text-4xl font-black mt-2 tracking-tighter">
              {hideBalance ? "•••• USDT" : `${wallet?.tokens || "0"} USDT`}
            </h1>
            <Shield className="absolute -right-4 -bottom-4 w-24 h-24 opacity-10" />
          </div>
        </div> */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* ✅ Combined Balance Card */}
          <div className="relative overflow-hidden rounded-[2rem] p-8 bg-gradient-to-br from-[#00D395] to-[#059669] shadow-xl shadow-[#00D395]/10">
            <p className="text-xs font-black uppercase opacity-70 tracking-widest">
              Total Balance
            </p>

            <h1 className="text-4xl font-black mt-2 tracking-tighter">
              {hideBalance
                ? "•••••••"
                : `${(
                    (wallet?.balance || 0) + (wallet?.tokens || 0)
                  ).toLocaleString()} Token`}
            </h1>

            <Wallet className="absolute -right-4 -bottom-4 w-24 h-24 opacity-10" />
          </div>
        </div>

        {/* Action Center */}
        <div className="grid grid-cols-2 gap-4 mt-6">
          <Link
            to="/sale-requests"
            className="group relative bg-[#181d26] border border-[#2d3542] p-5 rounded-[2rem] hover:border-[#00D395] transition-all"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-orange-500/10 rounded-2xl text-orange-500 group-hover:scale-110 transition-transform">
                <Bell size={24} />
              </div>
              <div className="w-2 h-2 bg-orange-500 rounded-full animate-ping"></div>
            </div>
            <p className="text-base font-black text-white">Sale Requests</p>
            <p className="text-[10px] text-gray-500 mt-1 uppercase font-bold tracking-widest text-wrap">
              Check Buyer Payments
            </p>
          </Link>

          <Link
            to="/transactions"
            className="group bg-[#181d26] border border-[#2d3542] p-5 rounded-[2rem] hover:border-blue-500 transition-all"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-blue-500/10 rounded-2xl text-blue-500 group-hover:scale-110 transition-transform">
                <History size={24} />
              </div>
              <ChevronRight size={20} className="text-gray-700" />
            </div>
            <p className="text-base font-black text-white">Trade History</p>
            <p className="text-[10px] text-gray-500 mt-1 uppercase font-bold tracking-widest">
              P2P Order Logs
            </p>
          </Link>
        </div>

        {/* Live P2P Market - (Buy Button Removed, Navigates to sell-usdt) */}
        <div className="mt-12">
          <div className="flex justify-between items-center mb-6 px-1">
            <h3 className="font-black text-xl flex items-center gap-2 tracking-tighter uppercase">
              <ArrowRightLeft size={22} className="text-[#00D395]" /> Live P2P
              Market
            </h3>
            <Link
              to="/usdt-sell"
              className="text-[#00D395] text-[10px] font-black px-4 py-1.5 bg-[#00D39514] border border-[#00D39520] rounded-full uppercase tracking-widest hover:bg-[#00D395] hover:text-black transition-all"
            >
              See More
            </Link>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-6 no-scrollbar">
            {loading ? (
              <div className="flex gap-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-60 h-44 bg-[#181d26] animate-pulse rounded-[2rem]"
                  />
                ))}
              </div>
            ) : sellOrders.length > 0 ? (
              sellOrders.map((order) => (
                <Link
                  key={order._id}
                  to="/usdt-sell"
                  className="flex-shrink-0 w-60 bg-[#181d26] border border-[#2d3542] p-6 rounded-[2.5rem] hover:border-[#00D395] transition-all group shadow-lg"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-2xl bg-[#00D395]/10 text-[#00D395] flex items-center justify-center font-black text-sm uppercase border border-[#00D39520]">
                      {order.creator?.name[0]}
                    </div>
                    <div className="truncate">
                      <p className="text-xs font-black text-white truncate">
                        {order.creator?.name?.toUpperCase()}
                      </p>
                      <p className="text-[9px] text-gray-500 font-bold uppercase">
                        Merchant
                      </p>
                    </div>
                  </div>
                  <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest">
                    Price per {order.walletType}
                  </p>
                  <p className="text-2xl font-black tracking-tighter text-white">
                    ₹{order.price}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <p className="text-[10px] text-gray-500 font-bold">
                      Qty: {order.amount}
                    </p>
                    <ChevronRight
                      size={16}
                      className="text-[#00D395] opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              ))
            ) : (
              <div className="w-full py-12 text-center bg-[#181d26] rounded-[2rem] border border-dashed border-[#2d3542]">
                <SearchX size={32} className="mx-auto text-gray-700 mb-2" />
                <p className="text-gray-500 text-xs font-bold uppercase">
                  No Active Ads
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Market */}
        <div className="mt-6">
          <h3 className="font-black text-xl mb-6 tracking-tighter uppercase px-1">
            Quick Assets
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {cryptoData.map((c) => (
              <div
                key={c.id}
                className="flex justify-between items-center p-5 rounded-[2rem] bg-[#181d26] border border-[#2d3542] hover:bg-[#1f2530] transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center font-black text-white text-xs shadow-lg"
                    style={{ background: c.color }}
                  >
                    {c.symbol}
                  </div>
                  <div>
                    <p className="font-black text-base tracking-tight">
                      {c.name}
                    </p>
                    <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">
                      {c.symbol} / INR
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-black text-base tracking-tight text-white">
                    ₹{c.price.toLocaleString()}
                  </p>
                  <p
                    className={`text-[10px] font-black ${c.change > 0 ? "text-green-500" : "text-red-500"}`}
                  >
                    {c.change}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer Mobile Nav */}
      <div className="fixed bottom-0 left-0 right-0 md:hidden bg-[#111827]/80 backdrop-blur-xl border-t border-[#1F2937] flex justify-around py-4 z-50">
        <Link to="/" className="flex flex-col items-center gap-1">
          <Home size={22} className="text-[#00D395]" />
          <span className="text-[9px] font-black uppercase text-[#00D395]">
            Home
          </span>
        </Link>
        <Link to="/sale-requests" className="flex flex-col items-center gap-1">
          <Bell size={22} className="text-gray-500" />
          <span className="text-[9px] font-black uppercase text-gray-500">
            Requests
          </span>
        </Link>
        <Link to="/usdt-sell" className="flex flex-col items-center gap-1">
          <ArrowRightLeft size={22} className="text-gray-500" />
          <span className="text-[9px] font-black uppercase text-gray-500">
            Market
          </span>
        </Link>
        <Link to="/wallet" className="flex flex-col items-center gap-1">
          <Wallet size={22} className="text-gray-500" />
          <span className="text-[9px] font-black uppercase text-gray-500">
            Wallet
          </span>
        </Link>
      </div>

      <Footer />
    </div>
  );
}
