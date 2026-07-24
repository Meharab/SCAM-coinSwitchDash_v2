import { useState, useEffect } from "react";
import {
  ArrowLeft,
  Wallet,
  Tag,
  CreditCard,
  Info,
  CheckCircle2,
  IndianRupee,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createSellOrder, getProfile } from "../api/auth";
import { Header, Footer } from "../components/Sharedlayout";

const SellOrderPage = () => {
  const navigate = useNavigate();

  // Form States
  const [amount, setAmount] = useState("");
  const [price, setPrice] = useState("");
  const [sellerAddress, setSellerAddress] = useState("");
  const [walletType, setWalletType] = useState("USDT"); // "INR" or "USDT"

  // UI States
  const [loading, setLoading] = useState(false);
  const [balances, setBalances] = useState({ inr: 0, usdt: 0 });

  // Fetch profile to show real-time balance
  useEffect(() => {
    const fetchBalance = async () => {
      try {
        const res = await getProfile();
        const data = res?.data?.data;
        setBalances({
          inr: data?.inrBalance || 0,
          usdt: data?.usdtBalance || 0,
        });
      } catch (err) {
        console.error("Balance fetch error", err);
      }
    };
    fetchBalance();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!amount || !price || !sellerAddress) {
      alert("Bhai, saari fields bharna mandatory hai!");
      return;
    }

    try {
      setLoading(true);
      const payload = {
        amount: Number(amount),
        price: Number(price),
        sellerAddress,
        walletType,
      };

      await createSellOrder(payload);
      alert("Order Created! Marketplace par live ho gaya hai. 🔥");
      navigate("/transactions");
    } catch (err) {
      console.error("Order error", err);
      alert(err?.response?.data?.message || "Order post nahi ho paya.");
    } finally {
      setLoading(false);
    }
  };

  // Calculate Total receiving value
  const totalValue = amount && price ? (amount * price).toLocaleString() : 0;

  return (
    <div className="min-h-screen bg-[hsl(218,50%,8%)] text-white flex flex-col font-sans">
      <Header />

      <main className="flex-1 pt-24 pb-12 px-4 max-w-5xl mx-auto w-full">
        {/* Top Navigation */}
        <div className="flex items-center gap-4 mb-10">
          <button
            onClick={() => navigate(-1)}
            className="p-3 rounded-2xl bg-[hsl(218,45%,12%)] border border-[hsl(218,30%,22%)] hover:border-[#00d4aa] transition-all group"
          >
            <ArrowLeft className="w-5 h-5 text-gray-400 group-hover:text-white" />
          </button>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Create Sell Order
            </h1>
            <p className="text-sm text-gray-500">
              Sell your {walletType} directly to other users
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Form Section */}
          <div className="lg:col-span-2">
            <form
              onSubmit={handleSubmit}
              className="bg-[hsl(218,45%,12%)] border border-[hsl(218,30%,22%)] rounded-3xl p-6 md:p-10 shadow-2xl space-y-8"
            >
              {/* Wallet Type Switcher */}
              <div>
                <label className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-4 block">
                  Select Wallet Type
                </label>
                <div className="grid grid-cols-2 gap-4 p-1.5 bg-black/20 rounded-2xl border border-white/5">
                  {["USDT", "INR"].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setWalletType(type)}
                      className={`py-3.5 rounded-xl font-black transition-all flex items-center justify-center gap-2 ${
                        walletType === type
                          ? "bg-[#00d4aa] text-black shadow-lg shadow-[#00d4aa]/20"
                          : "text-gray-500 hover:text-white"
                      }`}
                    >
                      {type === "INR" ? (
                        <IndianRupee className="w-4 h-4" />
                      ) : (
                        <Wallet className="w-4 h-4" />
                      )}
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Amount Input */}
                <div>
                  <label className="text-sm text-gray-400 block mb-3 flex justify-between">
                    Quantity to Sell
                    <span className="text-[#00d4aa] text-xs font-mono">
                      Bal:{" "}
                      {walletType === "INR"
                        ? `₹${balances.inr}`
                        : `${balances.usdt} USDT`}
                    </span>
                  </label>
                  <div className="relative group">
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full bg-black/40 border border-[hsl(218,30%,22%)] text-white px-5 py-4 rounded-2xl focus:border-[#00d4aa] outline-none transition-all pl-14 font-bold"
                    />
                    <Wallet className="absolute left-5 top-4.5 w-5 h-5 text-gray-500 group-focus-within:text-[#00d4aa] transition-colors" />
                  </div>
                </div>

                {/* Price per unit */}
                <div>
                  <label className="text-sm text-gray-400 block mb-3">
                    Price per {walletType}
                  </label>
                  <div className="relative group">
                    <input
                      type="number"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder={walletType === "INR" ? "1.00" : "92.40"}
                      className="w-full bg-black/40 border border-[hsl(218,30%,22%)] text-white px-5 py-4 rounded-2xl focus:border-[#00d4aa] outline-none transition-all pl-14 font-bold"
                    />
                    <Tag className="absolute left-5 top-4.5 w-5 h-5 text-gray-500 group-focus-within:text-[#00d4aa] transition-colors" />
                  </div>
                </div>
              </div>

              {/* Receiving Address */}
              <div>
                <label className="text-sm text-gray-400 block mb-3">
                  Receiving Details (UPI / Wallet Address / Bank)
                </label>
                <div className="relative group">
                  <input
                    type="text"
                    value={sellerAddress}
                    onChange={(e) => setSellerAddress(e.target.value)}
                    placeholder={
                      walletType === "INR"
                        ? "Enter UPI ID or Account No"
                        : "Enter USDT BEP20/TRC20 Address"
                    }
                    className="w-full bg-black/40 border border-[hsl(218,30%,22%)] text-white px-5 py-4 rounded-2xl focus:border-[#00d4aa] outline-none transition-all pl-14"
                  />
                  <CreditCard className="absolute left-5 top-4.5 w-5 h-5 text-gray-500 group-focus-within:text-[#00d4aa] transition-colors" />
                </div>
                <p className="text-[10px] text-gray-500 mt-2 px-1">
                  Note: Make sure this detail is correct where you want to
                  receive payment.
                </p>
              </div>

              {/* Summary & Submit */}
              <div className="pt-4 space-y-6">
                <div className="bg-gradient-to-r from-[#00d4aa]/10 to-transparent p-6 rounded-2xl border-l-4 border-[#00d4aa] flex justify-between items-center">
                  <div>
                    <p className="text-xs text-gray-400 uppercase font-bold tracking-tighter">
                      You will receive approx.
                    </p>
                    <p className="text-2xl font-black text-white">
                      ₹ {totalValue}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400 uppercase font-bold tracking-tighter">
                      Asset Locked
                    </p>
                    <p className="text-lg font-bold text-gray-300">
                      {amount || 0} {walletType}
                    </p>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#00d4aa] hover:bg-[#00f2c3] text-black font-black py-5 rounded-2xl shadow-xl shadow-[#00d4aa]/10 transition-all transform active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3 text-lg"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-4 border-black/20 border-t-black rounded-full animate-spin"></div>
                      CREATING ORDER...
                    </>
                  ) : (
                    "POST SELL ORDER"
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Information Sidebar */}
          <div className="space-y-6">
            <div className="bg-[hsl(218,45%,12%)] border border-[hsl(218,30%,22%)] rounded-3xl p-8 shadow-xl">
              <h3 className="flex items-center gap-3 font-bold mb-6 text-[#00d4aa] text-lg">
                <Info className="w-6 h-6" />
                P2P Safety Rules
              </h3>
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="shrink-0 w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 font-bold text-sm">
                    1
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    System automatically locks your{" "}
                    <strong>{walletType}</strong> in escrow for buyer safety.
                  </p>
                </li>
                <li className="flex gap-4">
                  <div className="shrink-0 w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 font-bold text-sm">
                    2
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    Only release the assets after confirming payment in your
                    bank/wallet.
                  </p>
                </li>
                <li className="flex gap-4">
                  <div className="shrink-0 w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 font-bold text-sm">
                    3
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    Keep all conversations within the platform to stay
                    protected.
                  </p>
                </li>
              </ul>
            </div>

            {/* Order Stats Placeholder */}
            <div className="bg-gradient-to-br from-[hsl(218,45%,15%)] to-[hsl(218,45%,10%)] border border-white/5 rounded-3xl p-6 text-center">
              <p className="text-gray-500 text-xs font-bold uppercase mb-1">
                Market Avg Price
              </p>
              <p className="text-xl font-mono text-white">
                ₹ 91.82{" "}
                <span className="text-[10px] text-green-400">+0.2%</span>
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default SellOrderPage;
