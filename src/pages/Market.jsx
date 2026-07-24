import { useState } from "react";
import { RefreshCw, TrendingUp, TrendingDown } from "lucide-react";
import DashboardLayout from "../components/Dashboardlayout";

/* ---------------- DATA ---------------- */

const coins = [
  { id: "BTC", price: 73110.9, vol: "521.49K", ch: -1.41, color: "#f7931a" },
  { id: "ETH", price: 3200, vol: "123.61K", ch: 1.82, color: "#3b82f6" },
  { id: "XRP", price: 1.25, vol: "76.80K", ch: 0.56, color: "#10b981" },
  { id: "SOL", price: 98.5, vol: "69.49K", ch: -1.23, color: "#8b5cf6" },
  { id: "ADA", price: 0.65, vol: "1.67M", ch: 3.12, color: "#22d3ee" },
];

const bids = [
  { p: 1025, q: 0.24, w: 20 },
  { p: 1015, q: 2.87, w: 35 },
  { p: 1010, q: 3.0, w: 45 },
];

const asks = [
  { p: 1030, q: 1.5, w: 30 },
  { p: 1035, q: 2.2, w: 45 },
  { p: 1040, q: 0.8, w: 25 },
];

export default function Market() {
  const [coin, setCoin] = useState(coins[0]);
  const [side, setSide] = useState("buy");
  const [type, setType] = useState("market");
  const [lot, setLot] = useState(5);

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-[#0b1220] text-white p-4">
        {/* ---------- TOP BAR ---------- */}
        <div className="flex justify-between items-center border-b border-[#1f2a3d] pb-3 mb-4">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center font-bold"
              style={{ background: coin.color }}
            >
              {coin.id[0]}
            </div>
            <div>
              <p className="font-semibold text-sm">{coin.id}/USDT</p>
              <p className="text-lg font-bold">${coin.price}</p>
            </div>
          </div>
          <RefreshCw size={18} />
        </div>

        {/* ---------- RESPONSIVE GRID ---------- */}
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr_340px] gap-4">
          {/* ---------- COINS (MOBILE SCROLL) ---------- */}
          <div className="lg:bg-[#0f1b2d] lg:border lg:border-[#1f2a3d] rounded-xl lg:p-2 flex lg:block gap-2 overflow-x-auto">
            {coins.map((c) => (
              <button
                key={c.id}
                onClick={() => setCoin(c)}
                className={`min-w-[120px] lg:w-full p-3 rounded-lg text-left transition-colors ${coin.id === c.id ? "bg-[#111f34]" : "hover:bg-[#111f34]"}`}
              >
                <p className="font-semibold">{c.id}</p>
                <p className="text-xs text-[#8fa3bf]">{c.vol}</p>
              </button>
            ))}
          </div>

          {/* ---------- ORDER BOOK ---------- */}
          <div className="bg-[#0f1b2d] rounded-xl border border-[#1f2a3d] p-4">
            <h3 className="font-semibold mb-3">ORDER BOOK</h3>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                {bids.map((b, i) => (
                  <div key={i} className="relative flex justify-between py-1">
                    <div
                      className="absolute left-0 top-0 h-full bg-[rgba(0,211,149,0.18)]"
                      style={{ width: `${b.w}%` }}
                    />
                    <span className="relative text-[#00d395]">{b.p}</span>
                    <span className="relative">{b.q}</span>
                  </div>
                ))}
              </div>

              <div>
                {asks.map((a, i) => (
                  <div key={i} className="relative flex justify-between py-1">
                    <div
                      className="absolute right-0 top-0 h-full bg-[rgba(255,77,79,0.18)]"
                      style={{ width: `${a.w}%` }}
                    />
                    <span className="relative text-[#ff4d4f]">{a.p}</span>
                    <span className="relative">{a.q}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ---------- TRADE PANEL ---------- */}
          <div className="bg-[#0f1b2d] rounded-xl border border-[#1f2a3d]">
            <div className="flex">
              {["buy", "sell"].map((s) => (
                <button
                  key={s}
                  onClick={() => setSide(s)}
                  className={`flex-1 py-3 font-semibold transition-colors ${
                    side === s
                      ? s === "buy"
                        ? "bg-[rgba(0,211,149,0.2)]"
                        : "bg-[rgba(255,77,79,0.2)]"
                      : "bg-transparent"
                  }`}
                >
                  {s.toUpperCase()}
                </button>
              ))}
            </div>

            <div className="p-4 space-y-4">
              <div className="flex gap-2">
                {["market", "limit"].map((t) => (
                  <button
                    key={t}
                    onClick={() => setType(t)}
                    className={`flex-1 py-2 rounded border border-[#1f2a3d] transition-colors ${type === t ? "bg-[#111f34]" : ""}`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <div>
                <p className="text-sm text-[#8fa3bf] mb-1">Lot Size</p>
                <div className="flex gap-2">
                  <button onClick={() => setLot(lot - 1)} className="px-3 py-2 bg-[#0b1220] border border-[#1f2a3d] rounded">-</button>
                  <input
                    value={lot}
                    onChange={(e) => setLot(+e.target.value)}
                    className="w-full text-center bg-[#0b1220] border border-[#1f2a3d] rounded px-2 outline-none"
                  />
                  <button onClick={() => setLot(lot + 1)} className="px-3 py-2 bg-[#0b1220] border border-[#1f2a3d] rounded">+</button>
                </div>
              </div>

              <button className="w-full py-3 bg-[#00d395] text-black font-semibold rounded">
                COMPLETE KYC
              </button>
            </div>
          </div>
        </div>

        {/* ---------- BOTTOM TABS (SCROLLABLE) ---------- */}
        <div className="flex gap-6 mt-6 overflow-x-auto text-sm border-t border-[#1f2a3d] pt-4">
          {["POSITIONS", "OPEN ORDERS", "ORDER HISTORY", "TRADE HISTORY"].map(
            (t) => (
              <span
                key={t}
                className={`whitespace-nowrap ${
                  t === "POSITIONS"
                    ? "text-[#00d395] font-semibold"
                    : "text-[#8fa3bf]"
                }`}
              >
                {t}
              </span>
            ),
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}