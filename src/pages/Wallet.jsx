import { useState, useEffect } from "react";
import { AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getProfile, createWithdraw } from "../api/auth";
import { formatDateTime, formatDateOnly, formatYear, formatMonth } from "../utils/dateUtils";
import PinModal from "../components/Modals/PinModal";
import { Header, Footer } from "../components/Sharedlayout";

export default function Wallet() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Spot Wallet");
  const [wallet, setWallet] = useState(null);
  const [user, setUser] = useState(null);
  const [walletType, setWalletType] = useState("INR");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);

  useEffect(() => { fetchWalletData(); }, []);

  const fetchWalletData = async () => {
    try {
      const res = await getProfile();
      setWallet(res.data.data.wallet);
      setUser(res.data.data.user);
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Server error");
    }
  };

  const handleWithdraw = async (enteredPin) => {
    try {
      setLoading(true);
      await createWithdraw({ amount: Number(amount), pin: enteredPin, walletType });
      alert("Withdraw request submitted successfully");
      setAmount(""); setShowPinModal(false);
      fetchWalletData();
    } catch (err) {
      alert(err.response?.data?.message || "Withdraw failed");
    } finally { setLoading(false); }
  };

  const totalBalance = wallet ? wallet.balance + wallet.tokens : 0;

  return (
    <div className="min-h-screen bg-[#0b1220] text-white flex flex-col">
      {/* ── Shared Header ── */}
      <Header />

      <main className="flex-1 pt-20 lg:pt-24 px-4 py-6">
        <div className="max-w-6xl mx-auto">

          {/* Tabs */}
          {/* <div className="flex gap-6 overflow-x-auto border-b border-[#1f2a3d] mb-5">
            {["Spot Wallet", "Spot Fees", "Futures Fees"].map((t) => (
              <button key={t} onClick={() => setActiveTab(t)}
                className={`pb-3 text-sm whitespace-nowrap transition-colors ${activeTab === t ? "text-white border-b-2 border-[#00d395]" : "text-[#8fa3bf] hover:text-white"}`}>
                {t}
              </button>
            ))}
          </div> */}

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
            {/* LEFT */}
            <div className="space-y-5">

              {/* Balance Card */}
              <div className="rounded-xl p-5 border border-[#1f2a3d] bg-gradient-to-br from-[#0fd9a540] to-[#0f1b2d]">
                <p className="text-sm text-[#8fa3bf]">Total Balance</p>
                <h2 className="text-2xl font-bold text-white">${totalBalance.toFixed(2)}</h2>
                <p className="text-sm mt-1 text-[#9fb3cc]">≈ ₹{(totalBalance * 83.5).toFixed(2)}</p>

                <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
                  <div>
                    <p className="text-[#8fa3bf]">Available Balance</p>
                    <p className="text-white font-semibold">{wallet?.balance?.toFixed(2) || "0.00"} USDT</p>
                  </div>
                  <div>
                    <p className="text-[#8fa3bf]">Tokens</p>
                    <p className="text-white font-semibold">{wallet?.tokens?.toFixed(2) || "0.00"} USDT</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-[#1f2a3d] text-xs">
                  {[
                    { label: "Created At", value: formatDateTime(wallet?.createdAt) },
                    { label: "Updated At", value: formatDateTime(wallet?.updatedAt) },
                    { label: "Year", value: formatYear(wallet?.year) },
                    { label: "Month", value: formatMonth(wallet?.month) },
                    { label: "Date", value: formatDateOnly(wallet?.date) },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <p className="text-[#8fa3bf]">{label}</p>
                      <p className="text-white">{value || "-"}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Withdraw Form */}
              <div className="p-4 rounded-xl border border-[#1f2a3d] bg-[#0f1b2d]">
                <p className="text-sm text-white mb-3">Withdraw From</p>
                <div className="flex gap-2 mb-4">
                  {["INR", "TOKEN"].map((type) => (
                    <button key={type} onClick={() => setWalletType(type)}
                      className={`flex-1 py-2 rounded transition-colors ${walletType === type ? "bg-[#00d395] text-black font-semibold" : "bg-[#111f34] text-white hover:bg-[#1a2d47]"}`}>
                      {type === "TOKEN" ? "USDT" : type}
                    </button>
                  ))}
                </div>
                <div className="flex items-center border border-[#1f2a3d] rounded-lg px-3 py-2">
                  <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)}
                    className="bg-transparent text-white outline-none w-full" placeholder="Enter amount" />
                  <span className="text-sm text-[#9fb3cc]">{walletType === "INR" ? "₹" : "USDT"}</span>
                </div>
              </div>

              <button onClick={() => { if (!amount || amount <= 0) { alert("Enter valid amount"); return; } setShowPinModal(true); }}
                className="w-full py-3 rounded-xl font-semibold text-black bg-[#00d395] hover:bg-[#00c085] transition-colors">
                Withdraw
              </button>
            </div>

            {/* RIGHT (KYC Card) */}
            <div className="rounded-xl p-6 border border-[#1f2a3d] bg-[#0f1b2d] h-fit">
              <div className="w-16 h-16 mx-auto mb-4 relative">
                <div className="absolute inset-0 border-2 border-dashed border-[#8fa3bf] rounded-lg" />
                <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                  <AlertCircle size={16} className="text-black" />
                </div>
              </div>

              <h3 className={`text-lg font-semibold text-center ${user?.isKyc ? "text-green-400" : "text-red-400"}`}>
                {user?.isKyc ? "Merchant" : "Not Merchant"}
              </h3>
              <p className="text-sm text-center mt-2 text-[#8fa3bf]">
                {user?.isKyc ? "Your account is fully verified" : "Complete KYC to withdraw funds"}
              </p>

              {!user?.isKyc && (
                <button onClick={() => navigate("/kyc")}
                  className="w-full mt-4 py-3 rounded-lg font-semibold text-black bg-[#00d395] hover:bg-[#00c085] transition-colors">
                  COMPLETE KYC
                </button>
              )}
            </div>
          </div>
        </div>
      </main>

      <PinModal open={showPinModal} loading={loading} onClose={() => setShowPinModal(false)} onConfirm={handleWithdraw} />

      {/* ── Shared Footer ── */}
      <Footer />
    </div>
  );
}