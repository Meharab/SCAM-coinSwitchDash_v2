import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Shield,
  ChevronLeft,
  ChevronRight,
  Wallet,
  Info,
} from "lucide-react";
import { getPendingSellOrders } from "../api/auth";

const P2PTrading = () => {
  const [orders, setOrders] = useState([]);
  const [pagination, setPagination] = useState({
    totalPages: 1,
    currentPage: 1,
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchMarketOrders(currentPage);
  }, [currentPage]);

  const fetchMarketOrders = async (page) => {
    try {
      setLoading(true);
      const res = await getPendingSellOrders(page);
      if (res.data && res.data.data) {
        setOrders(res.data.data.list || []);
        setPagination(
          res.data.data.pagination || { totalPages: 1, currentPage: 1 },
        );
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080E14] text-white">
      <div className="sticky top-0 z-50 p-4 flex items-center gap-4 bg-[#0B1118] border-b border-gray-800">
        <button onClick={() => navigate("/")}>
          <ArrowLeft />
        </button>
        <h1 className="text-xl font-bold tracking-tighter">P2P MARKET</h1>
      </div>

      <div className="max-w-6xl mx-auto p-4">
        {/* Orders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {loading
            ? [1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-48 bg-[#111827] animate-pulse rounded-3xl"
                />
              ))
            : orders.map((order) => (
                <div
                  key={order._id}
                  className="bg-[#111827] border border-gray-800 p-6 rounded-3xl hover:border-[#00D395]/50 transition-all group"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#00D395]/20 to-blue-500/20 rounded-2xl flex items-center justify-center text-[#00D395] font-black text-xl">
                        {order.creator?.name[0].toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-sm text-gray-200">
                          {order.creator?.name}
                        </p>
                        <div className="flex items-center gap-1 text-[10px] text-[#00D395]">
                          <Shield size={10} /> Verified Seller
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500 font-bold uppercase">
                        Price
                      </p>
                      <p className="text-2xl font-black text-[#00D395]">
                        ₹{order.price}
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-between items-center py-4 border-y border-gray-800/50 mb-6">
                    <div className="text-xs">
                      <p className="text-gray-500 mb-1">Available Quantity</p>
                      <p className="font-bold text-gray-200">
                        {order.amount} {order.walletType}
                      </p>
                    </div>
                    <Info size={16} className="text-gray-600" />
                  </div>

                  <button
                    onClick={() =>
                      navigate(`/order-details/${order._id}`, {
                        state: { order },
                      })
                    }
                    className="w-full py-4 bg-[#00D395] text-black rounded-2xl font-black tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-[#00D395]/10"
                  >
                    BUY {order.walletType}
                  </button>
                </div>
              ))}
        </div>

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div className="flex justify-center items-center gap-8 mt-12 pb-10">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="p-4 bg-[#111827] rounded-2xl border border-gray-800 disabled:opacity-10"
            >
              <ChevronLeft />
            </button>
            <p className="font-bold text-[#00D395]">
              Page {currentPage} <span className="text-gray-600">/</span>{" "}
              {pagination.totalPages}
            </p>
            <button
              disabled={currentPage === pagination.totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="p-4 bg-[#111827] rounded-2xl border border-gray-800 disabled:opacity-10"
            >
              <ChevronRight />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
export default P2PTrading;
