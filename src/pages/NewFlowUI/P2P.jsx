import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  BadgeCheck,
  History,
  Loader2,
  ChevronDown,
  RefreshCw,
  ClipboardList,
} from "lucide-react";
import MobileBottomNav from "../../components/new/MobileBottomNav";
import socket from "../../api/socket";
import { getP2PExist } from "../../api/auth";
import P2PComingSoon from "../../components/CommingSoon";

const P2P = () => {
  const navigate = useNavigate();
  // const [activeTab, setActiveTab] = useState("buy");
  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem("p2p_active_tab") || "buy";
  });
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [statusManage, setStatusManage] = useState({});
  // console.log("statusManage", statusManage);

  // ─── Dynamic Theme Color ───────────────────────────────────────────────
  const isSell = activeTab === "sell";
  const themeColor = isSell ? "#EF4444" : "#00D395";
  const themeBg = "bg-[#00D395]";
  const themeText = "text-[#00D395]";
  const themeShadow = "shadow-[0_0_8px_#00D395]";
  const themeBtnShadow = "shadow-[0_4px_15px_rgba(0,211,149,0.2)]";

  useEffect(() => {
    localStorage.setItem("p2p_active_tab", activeTab);
  }, [activeTab]);

  useEffect(() => {
    const handleUpdatedList = (payload) => {
      console.log("payload", payload);
      let list = payload?.list || [];
      console.log("list", list);

      list = list.filter(
        (item) => item.txType === (activeTab === "sell" ? "BUY" : "SELL"),
      );

      console.log("list", list);

      list.sort((a, b) =>
        sortOrder === "asc" ? a.amount - b.amount : b.amount - a.amount,
      );

      setListings(list);
    };

    socket.on("P2PBuyOrSellListUpdated", handleUpdatedList);

    return () => socket.off("P2PBuyOrSellListUpdated", handleUpdatedList);
  }, [sortOrder, activeTab]);

  const existHendale = async (tab) => {
    try {
      const txType = tab === "buy" ? "BUY" : "SELL";
      const res = await getP2PExist({
        type: txType,
      });

      if (res?.data?.data) {
        setStatusManage(res.data.data);
      }
    } catch (err) {
      console.log("initOrder error", err);
    }
  };

  const fetchListings = (tab) => {
    setLoading(true);
    setError("");
    const txType = tab === "buy" ? "SELL" : "BUY";

    socket.emit(
      "getP2PBuyOrSellList",
      { txType, sortOrder, page: 1, limit: 100000 },
      (response) => {
        if (response?.status && response?.data?.list) {
          console.log("response.data.list", response.data.list);
          setListings(response.data.list);
        } else {
          setListings([]);
          setError(response?.message || "Failed to load listings");
        }
        setLoading(false);
      },
    );
  };

  useEffect(() => {
    fetchListings(activeTab);
    existHendale(activeTab);
  }, [activeTab, sortOrder]);

  const filteredListings = useMemo(() => {
    return [...listings].sort((a, b) => {
      const diff = parseFloat(a.amount) - parseFloat(b.amount);
      return sortOrder === "asc" ? diff : -diff;
    });
  }, [listings, sortOrder]);

  const handleSortToggle = () => {
    setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
  };

  return (
    <div className="min-h-screen text-white pb-24 md:pb-6 bg-[#0B1118]">
      {/* Header */}
      <header className="sticky top-0 z-[100] px-4 md:px-10 py-4 flex items-center justify-between border-b border-[#1F2937] bg-[#111827]">
        <h1
          className={`text-xl font-black uppercase tracking-tight ${isSell ? "text-red-500" : "text-[#00D395]"}`}
        >
          P2P Trading
        </h1>
        <div className="flex items-center gap-3 text-gray-400">
          <button className="p-2 bg-[#1F2937]/50 rounded-lg md:hidden">
            <History size={18} className={themeText} />
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-4 md:p-10">
        {/* Mobile Tabs */}
        <div className="md:hidden flex bg-[#111827] p-1.5 rounded-2xl border border-[#1F2937] mb-6 w-full max-w-[320px] mx-auto">
          {["buy", "sell"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2.5 text-sm font-black uppercase rounded-xl transition-all ${
                activeTab === tab
                  ? (tab === "buy" ? "bg-[#00D395]" : "bg-red-500") +
                    " text-[#0B1118]"
                  : "text-gray-500"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Web */}
          <div className="hidden md:block w-64 space-y-6">
            <div className="bg-[#111827] p-5 rounded-2xl border border-[#1F2937]">
              <h3 className="text-[10px] font-black uppercase text-gray-500 mb-4">
                Transaction Type
              </h3>
              <div className="flex bg-[#0B1118] p-1 rounded-xl border border-[#1F2937]">
                {["buy", "sell"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-2 text-[10px] font-bold uppercase rounded-lg transition-all ${
                      activeTab === tab
                        ? (tab === "buy" ? "bg-[#00D395]" : "bg-red-500") +
                          " text-[#0B1118]"
                        : "text-gray-500"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Listings */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-4 px-1">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                Market Rates
              </span>
              <button
                onClick={handleSortToggle}
                disabled={loading}
                className="flex items-center gap-2 text-gray-500 text-xs font-bold hover:text-gray-300 transition-colors disabled:opacity-50"
              >
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-300 ${sortOrder === "desc" ? "rotate-180" : ""}`}
                />
                <span>
                  {sortOrder === "asc" ? "Low to High" : "High to Low"}
                </span>
              </button>
            </div>
            <div className="flex items-center justify-between mb-4 px-1">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                {/* Market Rates */}
              </span>
              {statusManage?.status && (
                <button
                  // onClick={() => handleBuyInr(inr?.lastData)}
                  onClick={() => {
                    localStorage.removeItem(
                      `p2p_timer_${statusManage?.lastData._id}`,
                    );
                    navigate("/p2p-detail", {
                      state: {
                        order: statusManage?.lastData,
                        txType: activeTab,
                      },
                    });
                  }}
                  disabled={loading}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600/90 text-white text-xs font-black shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 transition-all active:scale-95 disabled:opacity-60"
                >
                  <RefreshCw
                    size={14}
                    className={loading ? "animate-spin" : ""}
                  />
                  Processing
                </button>
              )}
            </div>

            {loading && (
              <div className="flex items-center justify-center py-20">
                <Loader2 size={32} className={`animate-spin ${themeText}`} />
              </div>
            )}

            {!loading && !error && filteredListings.length > 0 ? (
              <div className="space-y-4 md:grid md:grid-cols-2 xl:grid-cols-3 md:gap-4 md:space-y-0">
                {filteredListings.map((item) => (
                  <div
                    key={item._id}
                    className={`p-5 rounded-3xl border border-[#1F2937] bg-[#111827] flex items-center justify-between md:flex-col md:items-start md:rounded-2xl transition-colors duration-300 `}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-2 h-2 rounded-full ${themeBg} ${themeShadow}`}
                        />
                        <span className="text-sm font-black text-white">
                          {item.name}
                        </span>
                        <BadgeCheck size={16} className={themeText} />
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-gray-400">
                          Rate:{" "}
                          <span className="text-white font-bold ml-1">
                            ₹{item.rate}
                          </span>
                        </p>
                        <p className="text-xs text-gray-400">
                          Available:{" "}
                          <span className="text-gray-300 ml-1">
                            {item.amount} {item.walletType}
                          </span>
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        localStorage.removeItem(`p2p_timer_${item._id}`);
                        navigate("/p2p-detail", {
                          state: { order: item, txType: activeTab },
                        });
                      }}
                      className={`px-8 py-2.5 rounded-xl text-xs font-black uppercase ${isSell ? "bg-red-500" : "bg-[#00D395]"} text-[#0B1118] ${themeBtnShadow} md:w-full md:mt-4 transition-all active:scale-95`}
                    >
                      {activeTab === "buy" ? "Buy" : "Sell"}
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="w-full">
                <P2PComingSoon />
                {/* No Orders */}
                <div className="mt-8 flex flex-col items-center justify-center text-center">
                  <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-full border border-[#1A2635] bg-[#0E1623] text-[#4B5563]">
                    <ClipboardList size={28} />
                  </div>

                  <p className="text-sm text-[#6B7280]">No Orders Found</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <MobileBottomNav />
    </div>
  );
};

export default P2P;
