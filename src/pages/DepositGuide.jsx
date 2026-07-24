import { Info, AlertTriangle } from "lucide-react";

export default function DepositGuide() {
  const steps = [
    "Select the crypto you want to deposit",
    "Choose the correct blockchain network",
    "Copy the deposit address or scan QR",
    "Send crypto from your external wallet",
    "Wait for network confirmations",
    "Funds will reflect automatically",
  ];

  return (
    <div className="bg-[#0f1b2d] border border-[#1f2a3d] rounded-xl p-4 max-h-[420px] overflow-y-auto">
      <h3 className="text-lg font-semibold mb-3">
        How to deposit crypto on CoinSwitchPay
      </h3>

      <div className="space-y-3 text-sm text-gray-300">
        {steps.map((s, i) => (
          <div key={i} className="flex gap-3">
            <span className="w-6 h-6 rounded-full bg-[#111f34] flex items-center justify-center text-xs">
              {i + 1}
            </span>
            <p>{s}</p>
          </div>
        ))}
      </div>

      {/* INFO */}
      <div className="mt-4 bg-[#111f34] p-3 rounded-lg flex gap-2 text-sm">
        <Info size={16} className="text-[#00d395]" />
        <p>
          Only send supported crypto assets to this address. Sending unsupported
          assets may result in permanent loss.
        </p>
      </div>

      {/* WARNING */}
      <div className="mt-3 bg-[rgba(255,77,79,0.15)] p-3 rounded-lg flex gap-2 text-sm">
        <AlertTriangle size={16} className="text-[#ff4d4f]" />
        <p className="text-[#ffb3b3]">
          Do not deposit via smart contracts unless specified.
        </p>
      </div>
    </div>
  );
}
