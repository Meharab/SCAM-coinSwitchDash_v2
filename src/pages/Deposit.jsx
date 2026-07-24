import { Copy, QrCode, CreditCard, Building2 } from "lucide-react";
import DashboardLayout from "../components/Dashboardlayout";
import { useState } from "react";
import DepositGuide from "./DepositGuide";

const depositMethods = [
  { id: "upi", label: "UPI", icon: QrCode },
  { id: "card", label: "Card", icon: CreditCard },
  { id: "bank", label: "Bank Transfer", icon: Building2 },
];

export default function Deposit() {
  const [amount, setAmount] = useState("");
  const [selectedMethod, setSelectedMethod] = useState("upi");
  const [toast, setToast] = useState(false);

  const upiId = "CoinSwitchPay@upi";
  const quickAmounts = [500, 1000, 5000, 10000];

  const copyUpi = () => {
    navigator.clipboard.writeText(upiId);
    setToast(true);
    setTimeout(() => setToast(false), 2000);
  };

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-[#0F1419] text-white p-4">
        {/* Toast */}
        {toast && (
          <div className="fixed top-4 right-4 bg-[#1A2332] border border-[#2D3748] px-4 py-3 rounded-lg shadow-xl z-50">
            <p className="font-semibold">Copied</p>
            <p className="text-sm text-gray-400">UPI ID copied</p>
          </div>
        )}

        {/* Container */}
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold mb-6">Deposit Funds</h1>

          {/* GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* LEFT SIDE */}
            <div className="space-y-6">
              {/* METHODS */}
              <div className="bg-[#0f1b2d] border border-[#1f2a3d] rounded-xl p-4">
                <p className="mb-3 text-sm text-gray-400">Payment Method</p>
                <div className="grid grid-cols-3 gap-3">
                  {depositMethods.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setSelectedMethod(m.id)}
                      className={`flex flex-col items-center gap-2 p-4 rounded-lg border transition ${
                        selectedMethod === m.id
                          ? "border-[#00d395] bg-[rgba(0,211,149,0.1)]"
                          : "border-[#1f2a3d] hover:bg-[#111f34]"
                      }`}
                    >
                      <m.icon
                        className={`${selectedMethod === m.id ? "text-[#00d395]" : "text-gray-400"}`}
                      />
                      <span className="text-sm">{m.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* AMOUNT */}
              <div className="bg-[#0f1b2d] border border-[#1f2a3d] rounded-xl p-4">
                <p className="mb-2 text-sm text-gray-400">Enter Amount</p>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg">
                    ₹
                  </span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0"
                    className="w-full bg-[#0b1220] border border-[#1f2a3d] rounded-lg h-12 pl-8 text-lg focus:border-[#00d395] outline-none"
                  />
                </div>

                {/* QUICK */}
                <div className="flex gap-2 flex-wrap mt-3">
                  {quickAmounts.map((a) => (
                    <button
                      key={a}
                      onClick={() => setAmount(a.toString())}
                      className="px-4 py-1 rounded-full border border-[#1f2a3d] text-sm hover:border-[#00d395]"
                    >
                      ₹{a.toFixed(2)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="space-y-6">
              {/* UPI */}
              {selectedMethod === "upi" && (
                <div className="bg-[#0f1b2d] border border-[#1f2a3d] rounded-xl p-4">
                  <p className="text-sm text-gray-400 mb-2">Pay via UPI</p>
                  <div className="flex justify-between items-center bg-[#111f34] rounded-lg p-3">
                    <span>{upiId}</span>
                    <button onClick={copyUpi} className="text-[#00d395]">
                      <Copy size={16} />
                    </button>
                  </div>
                </div>
              )}

              {/* BANK */}
              {selectedMethod === "bank" && (
                <div className="space-y-3">
                  {[
                    ["Account Name", "CoinSwitchPay Kuber"],
                    ["Account No.", "1234567890123456"],
                    ["IFSC", "HDFC0001234"],
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      className="bg-[#0f1b2d] border border-[#1f2a3d] rounded-xl p-4"
                    >
                      <p className="text-sm text-gray-400">{k}</p>
                      <p className="font-medium">{v}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* CARD */}
              {selectedMethod === "card" && (
                <div className="bg-[#0f1b2d] border border-[#1f2a3d] rounded-xl p-4 text-center text-gray-400">
                  Card payments via secure gateway
                </div>
              )}
              <DepositGuide />

              {/* CTA */}
              <button
                disabled={!amount}
                className={`w-full h-12 rounded-lg font-semibold transition ${
                  amount
                    ? "bg-[#00d395] text-black hover:opacity-90"
                    : "bg-[#1f2a3d] text-gray-500 cursor-not-allowed"
                }`}
              >
                Proceed to Pay
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
