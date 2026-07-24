import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  ArrowLeft,
  CheckCircle,
  XCircle,
  Loader2,
  X,
  Camera,
  Save,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import MobileBottomNav from "../../components/new/MobileBottomNav";
import {
  getAgentships,
  uploadImage,
  updateTeamMember,
  updateAgentshipSubmitted,
} from "../../api/auth";

const AgentshipReview = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [teamMembers, setTeamMembers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [status, setStatus] = useState("pending");
  const [applicantUserId, setApplicantUserId] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [statusManage, setStatusManage] = useState(false);
  // const [loadingAgentships, setLoadingAgentships] = useState(false);

  // const location = useLocation();

  useEffect(() => {
    const handleBackButton = () => {
      navigate("/profile-page", { replace: true });
    };

    window.addEventListener("popstate", handleBackButton);

    return () => {
      window.removeEventListener("popstate", handleBackButton);
    };
  }, [navigate]);

  const APPLICATION_STATUS_CONFIG = {
    pending: {
      label: "Under Review",
      description: "Your application is being verified by our team.",
      color: "text-amber-400",
      showButton: false,
    },
    approved: {
      label: "Approved",
      description:
        "All members are verified. Your status has been approved by the admin.",
      color: "text-blue-400",
      showButton: true,
    },
    // submitted: {
    //   label: "Application Submitted",
    //   description: "We have received your final submission.",
    //   color: "text-yellow-400",
    //   showButton: false,
    // },
    completed: {
      label: "Agentship Active",
      description: "Congratulations! Your agentship is now active.",
      color: "text-emerald-400",
      showButton: false,
    },
    rejected: {
      label: "Application Rejected",
      description: "Please check member details and try again.",
      color: "text-rose-400",
      showButton: false,
    },
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await getAgentships();
      if (!res.data.error) {
        setTeamMembers(res.data.data?.teamMembers || []);
        const resData = res.data.data?.teamMembers.find(
          (ele) => ele.status !== "active",
        );
        if (!resData) {
          setStatusManage(true);
        }
        setStatus(res.data.data?.status || "pending");
        setApplicantUserId(res.data.data?.applicantUserId);
      }
    } catch (err) {
      console.error("Fetch error:", err);
      navigate("/agent-ship-apply");
    } finally {
      setIsLoading(false);
    }
  };

  const isEditable = useMemo(() => {
    return selectedUser?.status?.toLowerCase() === "inactive";
  }, [selectedUser]);

  const handleUserClick = (user, index) => {
    setSelectedUser({ ...user, index });
    setIsModalOpen(true);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const allowed = ["image/jpeg", "image/png", "image/webp"];
    if (!allowed.includes(file.type)) {
      alert("Only JPG, PNG, and WEBP are allowed");
      return;
    }

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const uploadRes = await uploadImage(formData);
      const newImageUrl =
        uploadRes.data?.data?.imageUrl || uploadRes.data?.imageUrl;

      if (!newImageUrl) throw new Error("Upload failed");
      setSelectedUser((prev) => ({ ...prev, imageUrl: newImageUrl }));
    } catch (err) {
      alert("Upload failed, please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleSaveChanges = async () => {
    if (!selectedUser.userId) return alert("User ID is required");

    setIsSaving(true);
    try {
      const payload = {
        applicantUserId,
        memberIndex: selectedUser.index,
        userId: selectedUser.userId,
        imageUrl: selectedUser.imageUrl,
      };

      const res = await updateTeamMember(payload);

      if (!res.data.error) {
        const updatedMembers = [...teamMembers];
        updatedMembers[selectedUser.index] = {
          ...selectedUser,
          status: "pending", // Reset to pending after edit
        };
        setTeamMembers(updatedMembers);
        setIsModalOpen(false);
      }
    } catch (error) {
      console.log("error", error);
      alert("Failed to update member");
    } finally {
      setIsSaving(false);
    }
  };
  const handleApproveStatus = async () => {
    setIsSaving(true);
    try {
      const res = await updateAgentshipSubmitted();

      if (!res.data.error) {
        navigate("/agent-ship-submit");
      }
    } catch (error) {
      console.log("error", error);
      alert("Failed to update member");
    } finally {
      setIsSaving(false);
    }
  };

  const StatusBadge = ({ status }) => {
    const config = {
      active: {
        color: "text-emerald-400 bg-emerald-400/10",
        icon: <CheckCircle size={14} />,
        label: "Active",
      },
      inactive: {
        color: "text-rose-400 bg-rose-400/10",
        icon: <XCircle size={14} />,
        label: "Rejected",
      },
      pending: {
        color: "text-amber-400 bg-amber-400/10",
        icon: <Loader2 className="animate-spin" size={14} />,
        label: "Pending",
      },
    };
    const style = config[status?.toLowerCase()] || config.pending;
    return (
      <span
        className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider ${style.color}`}
      >
        {style.icon} {style.label}
      </span>
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0f1419] flex items-center justify-center">
        <Loader2 className="animate-spin text-blue-500" size={32} />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-[#0f1419] text-white p-4 pb-24"
    >
      <header className="flex items-center gap-4 mb-8 max-w-5xl mx-auto">
        <button
          onClick={() => navigate("/profile-page")}
          className="p-2 hover:bg-white/5 rounded-full transition-colors"
        >
          <ArrowLeft className="text-[#8b949e]" size={22} />
        </button>
        <h1 className="text-xl font-bold">Review Application</h1>
      </header>

      <main className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {teamMembers.map((user, i) => (
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              key={i}
              onClick={() => handleUserClick(user, i)}
              className="bg-[#161b22] border border-[#30363d] hover:border-blue-500/50 cursor-pointer p-4 rounded-2xl flex items-center justify-between transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-[#30363d] bg-black">
                  <img
                    src={user.imageUrl || "/placeholder-user.png"}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-sm font-bold truncate max-w-[100px]">
                  {user.userId}
                </p>
              </div>
              <StatusBadge status={user.status} />
            </motion.div>
          ))}
        </div>

        {/* Action Button for the whole application */}
        {/* --- Dynamic Status Section --- */}
        <div className="mt-12 p-6 rounded-2xl bg-[#161b22] border border-[#30363d] flex flex-col items-center text-center">
          <h3
            className={`text-lg font-bold ${APPLICATION_STATUS_CONFIG[status]?.color || "text-white"}`}
          >
            {APPLICATION_STATUS_CONFIG[status]?.label}
          </h3>
          <p className="text-gray-400 text-sm mt-1 mb-6">
            {APPLICATION_STATUS_CONFIG[status]?.description}
          </p>

          {/* Only show Submit button if status is 'approved' */}
          {(status === "pending") & statusManage ? (
            <button
              onClick={handleApproveStatus}
              disabled={isSaving}
              className="w-full md:w-64 h-14 rounded-xl bg-blue-600 hover:bg-blue-700 font-bold transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
            >
              {isSaving ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                "Confirm & Submit"
              )}
            </button>
          ) : status === "submitted" ? (
            <button
              onClick={navigate("/agent-ship-submit")}
              disabled={isSaving}
              className="w-full md:w-64 h-14 rounded-xl bg-blue-600 hover:bg-blue-700 font-bold transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
            >
              {isSaving ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                "Application Submitted"
              )}
            </button>
          ) : (
            // Show a helpful badge or icon for other states
            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-lg text-xs text-gray-400 border border-white/10">
              <CheckCircle
                size={14}
                className={APPLICATION_STATUS_CONFIG[status]?.color}
              />
              Status: {status.toUpperCase()}
            </div>
          )}
        </div>
      </main>

      {/* --- EDIT/VIEW MODAL --- */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#161b22] border border-[#30363d] w-full max-w-md rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="p-5 border-b border-[#30363d] flex justify-between items-center bg-[#1c2128]">
                <div className="flex items-center gap-3">
                  <h2 className="text-lg font-bold">
                    {isEditable ? "Edit" : "Member Details"}
                  </h2>
                  <StatusBadge status={selectedUser?.status} />
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-1 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X size={22} />
                </button>
              </div>

              <div className="p-8 space-y-8">
                <div className="flex flex-col items-center">
                  <div className="relative">
                    <div className="w-32 h-32 rounded-3xl bg-[#0d1117] border-2 border-dashed border-[#30363d] overflow-hidden">
                      {isUploading ? (
                        <div className="w-full h-full flex items-center justify-center bg-black/50">
                          <Loader2 className="animate-spin text-blue-500" />
                        </div>
                      ) : (
                        <img
                          src={selectedUser?.imageUrl}
                          alt="Profile"
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    {isEditable && (
                      <button
                        onClick={() => fileInputRef.current.click()}
                        className="absolute -bottom-2 -right-2 bg-blue-600 p-3 rounded-xl shadow-xl hover:scale-110 active:scale-95 transition-transform"
                      >
                        <Camera size={18} />
                      </button>
                    )}
                    <input
                      type="file"
                      hidden
                      ref={fileInputRef}
                      onChange={handleImageUpload}
                      accept="image/*"
                    />
                  </div>
                  <p className="mt-4 text-[10px] text-gray-500 uppercase tracking-[0.2em]">
                    Profile Identity
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-gray-500 ml-1 mb-1.5 block">
                      User ID / Username
                    </label>
                    <input
                      disabled={!isEditable}
                      type="text"
                      className="w-full bg-[#0d1117] border border-[#30363d] disabled:opacity-70 disabled:cursor-not-allowed rounded-2xl px-5 py-4 text-sm focus:ring-2 ring-blue-500/50 outline-none transition-all"
                      value={selectedUser?.userId || ""}
                      onChange={(e) =>
                        setSelectedUser({
                          ...selectedUser,
                          userId: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>

                {isEditable && (
                  <button
                    onClick={handleSaveChanges}
                    disabled={isUploading || isSaving}
                    className="w-full bg-blue-600 hover:bg-blue-700 h-14 rounded-2xl font-bold flex items-center justify-center gap-2 disabled:opacity-50 transition-all"
                  >
                    {isSaving ? (
                      <Loader2 className="animate-spin" size={20} />
                    ) : (
                      <Save size={20} />
                    )}
                    {isSaving ? "Saving..." : "Save Changes"}
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <MobileBottomNav />
    </motion.div>
  );
};

export default AgentshipReview;
