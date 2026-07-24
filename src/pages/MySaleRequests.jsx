import { useEffect, useState } from "react";
import {
  ArrowLeft,
  CheckCircle,
  XCircle,
  Eye,
  ExternalLink,
  Clock,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getMySaleRequests, acceptBuyRequest } from "../api/auth";
import { Header, Footer } from "../components/Sharedlayout";

const MySaleRequests = () => {
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null); // Track specific button loading

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const res = await getMySaleRequests(1);
      if (res.data && res.data.data) {
        setRequests(res.data.data.list || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (orderId, status) => {
    if (!window.confirm(`Are you sure you want to ${status} this request?`))
      return;

    try {
      setActionLoading(orderId + status);
      const payload = { orderId, status }; // status: "approve" or "reject"
      const res = await acceptBuyRequest(payload);

      if (!res.data.error) {
        alert(
          `Order ${status === "approve" ? "Approved" : "Rejected"} Successfully!`,
        );
        fetchRequests(); // List refresh karo
      }
    } catch {
      alert("Action failed. Try again.");
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <div className="min-h-screen bg-[hsl(218,50%,8%)] text-white flex flex-col">
      <Header />

      <main className="flex-1 pt-24 pb-12 px-4 max-w-6xl mx-auto w-full">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2.5 rounded-xl bg-[hsl(218,45%,12%)] border border-[hsl(218,30%,22%)]"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-2xl font-bold tracking-tighter">
              INCOMING REQUESTS
            </h1>
          </div>
          <span className="text-xs font-bold text-[#00d4aa] bg-[#00d4aa]/10 px-4 py-1.5 rounded-full border border-[#00d4aa]/20">
            {requests.length} Active Requests
          </span>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="h-40 bg-[hsl(218,45%,12%)] animate-pulse rounded-3xl"
              />
            ))}
          </div>
        ) : requests.length === 0 ? (
          <div className="text-center py-20 bg-[hsl(218,45%,12%)] rounded-3xl border border-dashed border-gray-700">
            <Clock size={48} className="mx-auto text-gray-600 mb-4" />
            <p className="text-gray-500">
              No buy requests found for your sell orders.
            </p>
          </div>
        ) : (
          <div className="grid gap-6">
            {requests.map((req) => (
              <div
                key={req._id}
                className="bg-[hsl(218,45%,12%)] border border-[hsl(218,30%,22%)] rounded-3xl p-6 hover:border-[#00d4aa]/30 transition-all"
              >
                <div className="flex flex-wrap justify-between items-center gap-4">
                  {/* Buyer Info */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-500/20 to-purple-500/20 flex items-center justify-center text-blue-400 font-bold border border-blue-500/10">
                      {req.creator?.name[0].toUpperCase()}
                    </div>
                    <div>
                      <p className="font-bold text-gray-200">
                        {req.creator?.name}
                      </p>
                      <p className="text-[10px] text-gray-500">ID: {req._id}</p>
                    </div>
                  </div>

                  {/* Order Details */}
                  <div className="flex gap-8">
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase font-black mb-1">
                        Selling Amount
                      </p>
                      <p className="font-bold text-[#00d4aa]">
                        {req.amount} {req.walletType}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase font-black mb-1">
                        You Receive
                      </p>
                      <p className="font-bold text-white">₹{req.price}</p>
                    </div>
                  </div>

                  {/* Proof Section */}
                  <div className="flex items-center gap-3 bg-black/20 p-3 rounded-2xl border border-white/5">
                    <div className="text-right">
                      <p className="text-[10px] text-gray-500">
                        Ref: {req.hash}
                      </p>
                      <a
                        href={req.image}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[10px] text-blue-400 flex items-center justify-end gap-1 font-bold"
                      >
                        VIEW PROOF <ExternalLink size={10} />
                      </a>
                    </div>
                    <img
                      src={req.image}
                      alt="Proof"
                      className="w-10 h-10 object-cover rounded-lg border border-white/10"
                    />
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 w-full md:w-auto mt-4 md:mt-0">
                    <button
                      onClick={() => handleAction(req._id, "reject")}
                      disabled={actionLoading}
                      className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-red-500/10 text-red-500 rounded-xl font-bold border border-red-500/20 hover:bg-red-500 hover:text-white transition-all"
                    >
                      <XCircle size={18} />{" "}
                      {actionLoading === req._id + "reject" ? "..." : "REJECT"}
                    </button>
                    <button
                      onClick={() => handleAction(req._id, "approve")}
                      disabled={actionLoading}
                      className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-[#00d4aa] text-black rounded-xl font-bold hover:shadow-lg hover:shadow-[#00d4aa]/20 transition-all"
                    >
                      <CheckCircle size={18} />{" "}
                      {actionLoading === req._id + "approve"
                        ? "..."
                        : "APPROVE"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default MySaleRequests;
