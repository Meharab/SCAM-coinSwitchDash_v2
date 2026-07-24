import React, { useEffect, useState } from "react";
import { getNotificationList, readNotification } from "../../api/auth";
import {
  ArrowLeft,
  Search,
  Inbox,
  ChevronDown,
  ChevronUp,
  Loader2,
  Clock,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const NotificationPage = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [pageNo, setPageNo] = useState(1);
  const [size] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [keyWord, setKeyWord] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);

  // Expanded state handle karne ke liye (Multiple IDs store honge)
  const [expandedIds, setExpandedIds] = useState([]);

  const toggleExpand = (e, id) => {
    e.stopPropagation(); // Card click event ko rokne ke liye
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  };

  const fetchNotifications = async (page = 1, isLoadMore = false) => {
    try {
      if (isLoadMore) setLoadingMore(true);
      else setLoading(true);

      await readNotification();

      const res = await getNotificationList({ pageNo: page, size, keyWord });
      const { list = [], totalPages = 1 } = res?.data?.data || {};

      if (isLoadMore) {
        setNotifications((prev) => [...prev, ...list]);
      } else {
        setNotifications(list);
      }
      setTotalPages(totalPages);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    const delay = setTimeout(() => {
      setPageNo(1);
      fetchNotifications(1, false);
    }, 400);
    return () => clearTimeout(delay);
  }, [keyWord]);

  const markAsRead = async (data) => {
    console.log("data", data);
    if (data?.orderModel === "Sell") {
      navigate(`/sell-detail/${data.orderId}`);
    }

    if (data?.orderModel === "Transaction") {
      navigate(`/deposit-detail/${data.orderId}`);
    }

    if (data?.orderModel === "P2PTransaction") {
      navigate(`/p2p-detail/${data.orderId}`);
    }
  };

  return (
    <div className="min-h-screen pb-20 bg-[#030712] text-white font-sans">
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* --- Header --- */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="p-2.5 rounded-2xl bg-gray-900 border border-gray-800 hover:bg-gray-800 transition-all active:scale-95"
          >
            <ArrowLeft size={22} className="text-gray-300" />
          </button>
          <h1 className="text-2xl font-bold tracking-tight">Notifications</h1>
        </div>

        {/* --- Search --- */}
        {/* <div className="relative mb-8 group">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-blue-500 transition-colors"
            size={18}
          />
          <input
            type="text"
            placeholder="Search activity..."
            value={keyWord}
            onChange={(e) => setKeyWord(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-3xl bg-gray-900/50 border border-gray-800 focus:border-blue-500/50 outline-none transition-all placeholder:text-gray-600"
          />
        </div> */}

        {/* --- Notifications List --- */}
        <div className="space-y-4">
          {loading ? (
            <div className="flex flex-col items-center py-20 gap-4">
              <Loader2 className="animate-spin text-blue-500" size={32} />
              <p className="text-gray-500 text-sm">Loading your updates...</p>
            </div>
          ) : notifications.length === 0 ? (
            <div className="text-center py-24 bg-gray-900/10 rounded-[2rem] border border-dashed border-gray-800">
              <Inbox className="mx-auto text-gray-800 mb-4" size={48} />
              <p className="text-gray-500 font-medium">No notifications yet</p>
            </div>
          ) : (
            notifications.map((n) => {
              const isExpanded = expandedIds.includes(n._id);
              const isLongText = n.msg?.length > 100;

              return (
                <div
                  key={n._id}
                  onClick={() => markAsRead(n)}
                  className={`group p-5 rounded-[1.5rem] border transition-all duration-300 relative
                    ${n.isRead ? "bg-transparent border-gray-800/40 opacity-70" : "bg-gray-900 border-gray-800 hover:border-blue-500/30 shadow-xl shadow-blue-500/[0.02]"}`}
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3
                          className={`font-bold text-base ${!n.isRead ? "text-white" : "text-gray-400"}`}
                        >
                          {n.name}
                        </h3>
                        {!n.isRead && (
                          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                        )}
                      </div>

                      {/* Text with "See More" Logic */}
                      <p
                        className={`text-sm leading-relaxed transition-all ${!n.isRead ? "text-gray-300" : "text-gray-500"}`}
                      >
                        {isLongText && !isExpanded
                          ? `${n.msg.substring(0, 100)}...`
                          : n.msg}
                      </p>

                      {isLongText && (
                        <button
                          onClick={(e) => toggleExpand(e, n._id)}
                          className="mt-2 text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1 uppercase tracking-wider"
                        >
                          {isExpanded ? (
                            <>
                              Show Less <ChevronUp size={14} />
                            </>
                          ) : (
                            <>
                              See More <ChevronDown size={14} />
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Footer Info */}
                  <div className="mt-4 pt-4 border-t border-gray-800/50 flex items-center gap-4 text-[10px] font-bold text-gray-600 uppercase tracking-[0.1em]">
                    <div className="flex items-center gap-1.5">
                      <Clock size={12} />
                      {new Date(Number(n.createdAt)).toLocaleDateString()}
                    </div>
                    <span>•</span>
                    <div>
                      {new Date(Number(n.createdAt)).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* --- Load More Button --- */}
        {!loading && pageNo < totalPages && (
          <div className="mt-12 flex justify-center">
            <button
              disabled={loadingMore}
              onClick={() => {
                const next = pageNo + 1;
                setPageNo(next);
                fetchNotifications(next, true);
              }}
              className="px-10 py-4 rounded-full bg-blue-600 hover:bg-blue-500 disabled:bg-gray-800 transition-all shadow-lg shadow-blue-600/20 font-bold text-sm flex items-center gap-3 active:scale-95"
            >
              {loadingMore ? (
                <Loader2 className="animate-spin" size={18} />
              ) : (
                "Load Older Notifications"
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationPage;
