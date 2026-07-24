import { useState, useEffect } from "react";
import { Plus, CreditCard, ToggleLeft, ToggleRight, Trash2, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createUpi, getUpi, deleteUpi, updateUpiStatus } from "../api/auth";
import { formatDateTime } from "../utils/dateUtils";

const UpiManagement = () => {
    const navigate = useNavigate();
    const [upiList, setUpiList] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showAdd, setShowAdd] = useState(false);
    const [newUpi, setNewUpi] = useState("");
    const [toast, setToast] = useState({ show: false, message: "", type: "" });

    useEffect(() => {
        fetchUpiList();
    }, []);

    const showToast = (message, type = "success") => {
        setToast({ show: true, message, type });
        setTimeout(() => setToast({ show: false, message: "", type: "" }), 3000);
    };

    const fetchUpiList = async () => {
        setLoading(true);
        try {
            const res = await getUpi();
            if (res.data.error === false) {
                // Handle both single object and array responses
                const data = res.data.data;
                if (Array.isArray(data)) {
                    setUpiList(data);
                } else if (data) {
                    setUpiList([data]);
                } else {
                    setUpiList([]);
                }
            }
        } catch (err) {
            console.error("Error fetching UPI:", err);
            setUpiList([]);
        } finally {
            setLoading(false);
        }
    };

    const handleAddUpi = async () => {
        if (!newUpi.trim()) {
            showToast("Please enter UPI ID", "error");
            return;
        }

        // Basic UPI validation
        if (!newUpi.includes("@")) {
            showToast("Invalid UPI format. Example: user@paytm", "error");
            return;
        }

        try {
            const res = await createUpi({ upi: newUpi });
            if (res.data.error === false) {
                showToast("UPI added successfully");
                setNewUpi("");
                setShowAdd(false);
                fetchUpiList();
            } else {
                showToast(res.data.message || "Failed to add UPI", "error");
            }
        } catch (err) {
            console.error("Error adding UPI:", err);
            showToast(err.response?.data?.message || "Failed to add UPI", "error");
        }
    };

    const handleToggleStatus = async (upiId, currentStatus) => {
        try {
            const res = await updateUpiStatus({
                upiId: upiId,
                isDisable: !currentStatus
            });
            if (res.data.error === false) {
                showToast(`UPI ${currentStatus ? "enabled" : "disabled"} successfully`);
                fetchUpiList();
            } else {
                showToast(res.data.message || "Failed to update status", "error");
            }
        } catch (err) {
            console.error("Error updating status:", err);
            showToast(err.response?.data?.message || "Failed to update status", "error");
        }
    };

    const handleDeleteUpi = async (id) => {
        if (!window.confirm("Are you sure you want to delete this UPI?")) return;

        try {
            const res = await deleteUpi({ id });
            if (res.data.error === false) {
                showToast("UPI deleted successfully");
                fetchUpiList();
            } else {
                showToast(res.data.message || "Failed to delete UPI", "error");
            }
        } catch (err) {
            console.error("Error deleting UPI:", err);
            showToast(err.response?.data?.message || "Failed to delete UPI", "error");
        }
    };

    const activeCount = upiList.filter(upi => !upi.isDisable).length;

    return (
        <div className="min-h-screen bg-[#0F1419]">
            {/* Toast */}
            {toast.show && (
                <div
                    className={`fixed top-5 right-5 px-4 py-3 rounded-xl z-50 shadow-lg animate-slide-in ${toast.type === "error"
                            ? "bg-red-500 text-white"
                            : "bg-[#00d98e] text-black"
                        }`}
                >
                    <p className="font-medium">{toast.message}</p>
                </div>
            )}

            {/* Header */}
            <div className="flex items-center gap-4 px-4 pt-6 pb-4 border-b border-[#2D3748]">
                <button
                    onClick={() => navigate(-1)}
                    className="bg-transparent border-none text-white cursor-pointer p-2 flex items-center justify-center hover:bg-[#1A1F28] rounded-lg transition"
                >
                    <ArrowLeft className="w-6 h-6" />
                </button>
                <div>
                    <h1 className="text-xl font-semibold text-white">UPI Management</h1>
                    <p className="text-sm text-[#8B92A4]">Manage your UPI IDs for deposits</p>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 py-6">
                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="rounded-xl border border-[#2D3748] bg-[#181D26] p-4">
                        <p className="text-xs text-[#8B92A4]">Total UPIs</p>
                        <p className="mt-1 text-2xl font-bold text-white">
                            {upiList.length}
                        </p>
                    </div>
                    <div className="rounded-xl border border-[#2D3748] bg-[#181D26] p-4">
                        <p className="text-xs text-[#8B92A4]">Active UPIs</p>
                        <p className="mt-1 text-2xl font-bold text-[#00d98e]">
                            {activeCount}
                        </p>
                    </div>
                    <div className="rounded-xl border border-[#2D3748] bg-[#181D26] p-4">
                        <p className="text-xs text-[#8B92A4]">Disabled UPIs</p>
                        <p className="mt-1 text-2xl font-bold text-[#8B92A4]">
                            {upiList.length - activeCount}
                        </p>
                    </div>
                </div>

                {/* Add Button */}
                <div className="mb-6">
                    <button
                        onClick={() => setShowAdd(!showAdd)}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#00d98e] text-black text-sm font-semibold hover:opacity-90 transition"
                    >
                        <Plus className="h-4 w-4" />
                        Add New UPI
                    </button>
                </div>

                {/* Add Form */}
                {showAdd && (
                    <div className="mb-6 rounded-xl border border-[#00d98e]/30 bg-[#181D26] p-5 animate-slide-down">
                        <h3 className="text-sm font-semibold text-white mb-4">Add New UPI ID</h3>
                        <div className="space-y-3">
                            <div>
                                <label className="block text-xs text-[#8B92A4] mb-2">UPI ID</label>
                                <input
                                    type="text"
                                    value={newUpi}
                                    onChange={(e) => setNewUpi(e.target.value)}
                                    placeholder="e.g. user@paytm, user@ybl, user@oksbi"
                                    className="w-full h-10 px-4 rounded-lg border border-[#2D3748] bg-[#1A1F28] text-white text-sm outline-none focus:border-[#00d98e] transition"
                                    onKeyPress={(e) => {
                                        if (e.key === 'Enter') {
                                            handleAddUpi();
                                        }
                                    }}
                                />
                            </div>
                            <div className="flex gap-3">
                                <button
                                    onClick={handleAddUpi}
                                    className="flex-1 px-4 py-2 rounded-lg bg-[#00d98e] text-black text-sm font-medium hover:opacity-90 transition"
                                >
                                    Save UPI
                                </button>
                                <button
                                    onClick={() => {
                                        setShowAdd(false);
                                        setNewUpi("");
                                    }}
                                    className="flex-1 px-4 py-2 rounded-lg border border-[#2D3748] bg-[#181D26] text-[#8B92A4] text-sm hover:text-white hover:border-[#8B92A4] transition"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Loading State */}
                {loading ? (
                    <div className="flex items-center justify-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00d98e]"></div>
                    </div>
                ) : upiList.length === 0 ? (
                    /* Empty State */
                    <div className="text-center py-20">
                        <CreditCard className="h-16 w-16 text-[#8B92A4] mx-auto mb-4" />
                        <p className="text-lg text-white font-medium mb-2">No UPI IDs added</p>
                        <p className="text-[#8B92A4] mb-6">Click "Add New UPI" to get started</p>
                    </div>
                ) : (
                    /* UPI Cards Grid */
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {upiList.map((upi, index) => (
                            <div
                                key={upi._id}
                                className={`rounded-xl border p-5 transition-all hover:shadow-lg ${upi.isDisable
                                        ? "border-[#2D3748] bg-[#181D26] opacity-60"
                                        : "border-[#00d98e]/20 bg-[#181D26] hover:border-[#00d98e]/40"
                                    }`}
                            >
                                {/* Header */}
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${upi.isDisable
                                                ? "bg-[#252C38]"
                                                : "bg-[#00d98e]/10"
                                            }`}>
                                            <CreditCard className={`h-5 w-5 ${upi.isDisable
                                                    ? "text-[#8B92A4]"
                                                    : "text-[#00d98e]"
                                                }`} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-white">
                                                UPI #{index + 1}
                                            </p>
                                            <p className="text-xs text-[#8B92A4]">
                                                ID: {upi._id.substring(0, 8)}...
                                            </p>
                                        </div>
                                    </div>
                                    <span className={`px-2 py-1 rounded text-xs font-medium ${upi.isDisable
                                            ? "bg-[#8B92A4]/10 text-[#8B92A4]"
                                            : "bg-[#00d98e]/10 text-[#00d98e]"
                                        }`}>
                                        {upi.isDisable ? "Disabled" : "Active"}
                                    </span>
                                </div>

                                {/* Details */}
                                <div className="bg-[#1A1F28] rounded-lg p-3 mb-4 space-y-2">
                                    <div className="flex justify-between items-center">
                                        <span className="text-xs text-[#8B92A4]">UPI ID</span>
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs font-medium text-white">
                                                {upi.upi}
                                            </span>
                                            <button
                                                onClick={() => {
                                                    navigator.clipboard.writeText(upi.upi);
                                                    showToast("UPI ID copied!");
                                                }}
                                                className="text-[#00d98e] hover:text-[#00d98e]/80 text-[10px]"
                                            >
                                                Copy
                                            </button>
                                        </div>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-xs text-[#8B92A4]">Created</span>
                                        <span className="text-xs text-white">
                                            {formatDateTime(upi.createdAt)}
                                        </span>
                                    </div>
                                    {upi.updatedAt && (
                                        <div className="flex justify-between">
                                            <span className="text-xs text-[#8B92A4]">Updated</span>
                                            <span className="text-xs text-white">
                                                {formatDateTime(upi.updatedAt)}
                                            </span>
                                        </div>
                                    )}
                                </div>

                                {/* Actions */}
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => handleToggleStatus(upi._id, upi.isDisable)}
                                        className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition ${upi.isDisable
                                                ? "bg-[#00d98e]/10 text-[#00d98e] hover:bg-[#00d98e]/20"
                                                : "bg-orange-500/10 text-orange-500 hover:bg-orange-500/20"
                                            }`}
                                    >
                                        {upi.isDisable ? (
                                            <>
                                                <ToggleLeft className="h-3.5 w-3.5" />
                                                Enable
                                            </>
                                        ) : (
                                            <>
                                                <ToggleRight className="h-3.5 w-3.5" />
                                                Disable
                                            </>
                                        )}
                                    </button>
                                    <button
                                        onClick={() => handleDeleteUpi(upi._id)}
                                        className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-red-500/10 text-red-500 text-xs font-medium hover:bg-red-500/20 transition"
                                    >
                                        <Trash2 className="h-3.5 w-3.5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <style>{`
                @keyframes slide-in {
                    from {
                        opacity: 0;
                        transform: translateX(100%);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }
                @keyframes slide-down {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-slide-in {
                    animation: slide-in 0.3s ease-out;
                }
                .animate-slide-down {
                    animation: slide-down 0.3s ease-out;
                }
            `}</style>
        </div>
    );
};

export default UpiManagement;