import React, { useState, useEffect, useRef } from "react";
import {
  Mail,
  ChevronRight,
  LogOut,
  Copy,
  Camera,
  X,
  Check,
  Loader2,
  Users,
  CreditCard,
  Download,
  Upload,
  Coins,
  ArrowRightLeft,
  UserCog,
  ShieldCheck,
  Headphones,
} from "lucide-react";
import MobileBottomNav from "../../components/new/MobileBottomNav";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { getProfile, uploadImage, updateImageApi } from "../../api/auth";

const ProfilePage = () => {
  const navigate = useNavigate();

  const theme = {
    bg: "#0B1118",
    card: "#111827",
    border: "#1F2937",
    primary: "#00D395",
    textMuted: "#9CA3AF",
  };

  // ─── State ────────────────────────────────────────────────────────────────
  const [user, setUser] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(true);

  // Image upload modal
  const [showImageModal, setShowImageModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [copied, setCopied] = useState(false);

  const fileInputRef = useRef(null);

  // ─── Fetch Profile ────────────────────────────────────────────────────────
  useEffect(() => {
    getProfile()
      .then((res) => {
        const { user: u } = res.data?.data || {};
        if (u) setUser(u);
      })
      .catch((err) => console.error("Profile fetch error:", err))
      .finally(() => setLoadingProfile(false));
  }, []);

  const [showConfirm, setShowConfirm] = useState(false);

  const handleLogout = () => {
    setShowConfirm(true);
  };

  const confirmLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };
  // ─── Image Select ─────────────────────────────────────────────────────────
  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setUploadError("");
    setUploadSuccess(false);
  };

  // ─── Image Upload → then updateImage ─────────────────────────────────────
  const handleImageUpload = async () => {
    if (!selectedFile) return;
    setUploading(true);
    setUploadError("");
    try {
      // Step 1: Upload image, get URL
      const formData = new FormData();
      formData.append("file", selectedFile);
      const uploadRes = await uploadImage(formData);
      const imageUrl =
        uploadRes.data?.data?.imageUrl || uploadRes.data?.imageUrl;

      if (!imageUrl) throw new Error("Image URL not received");

      // Step 2: Update user image
      await updateImageApi({ image: imageUrl });

      // Step 3: Update local state
      setUser((prev) => ({ ...prev, image: imageUrl }));
      setUploadSuccess(true);

      setTimeout(() => {
        setShowImageModal(false);
        setSelectedFile(null);
        setPreviewUrl(null);
        setUploadSuccess(false);
      }, 1200);
    } catch (err) {
      console.error("Upload error:", err);
      setUploadError("Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const closeModal = () => {
    if (uploading) return;
    setShowImageModal(false);
    setSelectedFile(null);
    setPreviewUrl(null);
    setUploadError("");
    setUploadSuccess(false);
  };

  // ─── Copy ID ──────────────────────────────────────────────────────────────
  const handleCopyId = async () => {
    if (!user?.userName) return;

    try {
      await navigator.clipboard.writeText(user.userName);
      setCopied(true);

      // 2 sec baad normal ho jaye
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  // ─── Avatar src ───────────────────────────────────────────────────────────
  const avatarSrc = user?.image
    ? user.image
    : `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name || "user"}`;

  const menuItems = [
    {
      icon: <Users size={18} />,
      label: "Invite & Earn",
      path: "/referral",
    },
    {
      icon: <CreditCard size={18} />,
      label: "Payment Methods",
      path: "/payment-methods",
    },
    {
      icon: <Download size={18} />,
      label: "USDT Deposit Transactions ",
      path: "/deposit-usdt",
    },
    {
      icon: <Upload size={18} />,
      label: "USDT Selling History ",
      path: "/sell-usdt",
    },
    {
      icon: <Coins size={18} />,
      label: "Token Buy Transactions ",
      path: "/deposit-inr",
    },
    {
      icon: <ArrowRightLeft size={18} />,
      label: "Token Selling History",
      path: "/sell-token",
    },
    {
      icon: <ArrowRightLeft size={18} />,
      label: "P2P Transactions",
      path: "/p2p-transactions",
    },
    {
      icon: <UserCog size={18} />,
      label: "Agentship Program ",
      path: "/agent-ship-apply",
    },
    {
      icon: <ShieldCheck size={18} />,
      label: "Change Transaction PIN",
      path: "/change-pin",
    },
    {
      icon: <Headphones size={18} />,
      label: "Support",
      path: "/customer-support",
    },
  ];

  return (
    <>
      <motion.div
        initial={{ x: "-100%", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: "100%", opacity: 0 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="min-h-screen pb-24 md:pb-6 text-white"
        style={{ backgroundColor: theme.bg }}
      >
        {/* ─── Header ─────────────────────────────────────────────── */}
        <header
          className="sticky top-0 z-[100] px-4 py-3 flex justify-between items-center border-b shadow-md"
          style={{ backgroundColor: theme.card, borderColor: theme.border }}
        >
          <div className="flex items-center gap-3">
            <button
              className="p-1.5 hover:bg-white/5 rounded-lg transition"
              onClick={() => navigate("/dashboard")}
            >
              <ChevronRight
                className="rotate-180"
                size={22}
                style={{ color: theme.primary }}
              />
            </button>
            <h1 className="text-lg font-black uppercase tracking-tight">
              Profile
            </h1>
          </div>
          {/* <button className="p-2 bg-white/5 rounded-xl border border-[#1F2937]">
            <Settings size={20} style={{ color: theme.primary }} />
          </button> */}
        </header>

        <main className="max-w-6xl mx-auto p-3 md:p-8">
          <div className="flex flex-col lg:flex-row gap-4 md:gap-8">
            {/* ─── USER CARD ───────────────────────────────────── */}
            <div className="lg:w-1/3">
              <div
                className="rounded-[1.5rem] md:rounded-[2.5rem] p-5 md:p-8 border shadow-xl relative overflow-hidden"
                style={{
                  backgroundColor: theme.card,
                  borderColor: theme.border,
                }}
              >
                <div className="flex items-center gap-4 md:flex-col md:text-center">
                  {/* Avatar with Camera Button */}
                  <div className="relative">
                    <div
                      className="w-16 h-16 md:w-28 md:h-28 rounded-full border-2 p-1 overflow-hidden"
                      style={{ borderColor: theme.primary }}
                    >
                      {loadingProfile ? (
                        <div className="w-full h-full rounded-full animate-pulse bg-[#1F2937]" />
                      ) : (
                        <img
                          src={avatarSrc}
                          alt="User"
                          className="bg-slate-800 rounded-full w-full h-full object-cover"
                          onError={(e) => {
                            e.target.src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name}`;
                          }}
                        />
                      )}
                    </div>
                    {/* Verified Badge */}
                    {user?.isKyc && (
                      <div className="absolute -bottom-1 -right-1 bg-[#00D395] p-1 rounded-full border-2 border-[#111827]">
                        <ShieldCheck size={12} color="#0B1118" />
                      </div>
                    )}
                    {/* Camera Icon to open modal */}
                    <button
                      onClick={() => setShowImageModal(true)}
                      className="absolute top-0 right-0 bg-[#111827] border border-[#1F2937] p-1 rounded-full hover:bg-[#00D395]/20 transition"
                    >
                      <Camera size={12} style={{ color: theme.primary }} />
                    </button>
                  </div>

                  <div className="flex-1 space-y-1">
                    {loadingProfile ? (
                      <>
                        <div className="h-5 w-28 rounded animate-pulse bg-[#1F2937] mx-auto" />
                        <div className="h-3 w-20 rounded animate-pulse bg-[#1F2937] mx-auto mt-1" />
                      </>
                    ) : (
                      <>
                        <div className="flex items-center md:justify-center gap-2">
                          <h2 className="text-lg md:text-2xl font-black">
                            {user?.name}
                          </h2>
                          {/* <Edit3 size={14} className="text-gray-500" /> */}
                        </div>
                        {/* <p
                          className="text-[10px] font-bold px-2 py-0.5 bg-[#00D395]/10 rounded-full inline-block"
                          style={{ color: theme.primary }}
                        >
                          {user?.isKyc ? "Verified" : "Unverified"} Member
                        </p> */}
                      </>
                    )}
                  </div>
                </div>

                {/* User Details */}
                <div className="mt-5 space-y-2 md:space-y-3 text-left bg-[#0B1118]/50 p-3 md:p-4 rounded-xl border border-[#1F2937]">
                  {loadingProfile ? (
                    [1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="h-4 w-full rounded animate-pulse bg-[#1F2937]"
                      />
                    ))
                  ) : (
                    <>
                      <div className="flex items-center gap-3 text-[11px] md:text-xs">
                        <Mail size={14} style={{ color: theme.primary }} />
                        <span className="text-gray-300">
                          {user?.email || "—"}
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-[#1F2937]">
                        <span className="text-[10px] font-mono font-semibold text-white truncate max-w-[80%]">
                          ID: {user?.userName ?? ""}
                        </span>
                        {copied ? (
                          <span className="text-[10px] text-green-400">
                            Copied!
                          </span>
                        ) : (
                          ""
                        )}

                        <Copy
                          size={12}
                          className={`cursor-pointer flex-shrink-0 ${
                            copied ? "text-green-400" : "text-[#00D395]"
                          }`}
                          onClick={handleCopyId}
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* ─── MENU LIST ───────────────────────────────────── */}
            <div className="flex-1">
              <div className="grid grid-cols-1 gap-1.5 md:gap-3">
                {menuItems.map((item, idx) => (
                  <div
                    key={idx}
                    onClick={() => navigate(item.path)}
                    className="group flex justify-between items-center p-4 md:p-5 rounded-xl md:rounded-[1.5rem] bg-[#111827] border border-[#1F2937] active:scale-[0.98] transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-3 md:gap-4">
                      <div className="p-2 md:p-3 bg-[#0B1118] rounded-lg text-gray-400 group-hover:text-[#00D395]">
                        {item.icon}
                      </div>
                      <span className="text-xs md:text-sm font-bold tracking-tight">
                        {item.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {item.badge && (
                        <span className="text-[8px] font-black bg-red-600 px-1.5 py-0.5 rounded uppercase">
                          {item.badge}
                        </span>
                      )}
                      <ChevronRight
                        size={16}
                        className="text-gray-600 group-hover:text-white"
                      />
                    </div>
                  </div>
                ))}

                {/* Logout */}
                <div
                  className="flex justify-between items-center p-4 md:p-5 rounded-xl bg-[#111827] border border-[#1F2937] mt-2 active:bg-red-500/5 cursor-pointer"
                  onClick={() => handleLogout()}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-red-500/10 rounded-lg text-red-500">
                      <LogOut size={18} />
                    </div>
                    <span className="text-xs md:text-sm font-bold text-red-500">
                      Logout
                    </span>
                  </div>
                  <ChevronRight size={16} className="text-red-900" />
                </div>
              </div>

              {showConfirm && (
                <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
                  <div className="bg-[#111827] border border-[#1F2937] p-6 rounded-xl w-80">
                    <h2 className="text-white text-lg font-semibold mb-4">
                      Confirm Logout
                    </h2>
                    <p className="text-gray-400 text-sm mb-6">
                      Are you sure you want to logout?
                    </p>

                    <div className="flex justify-end gap-3">
                      <button
                        onClick={() => setShowConfirm(false)}
                        className="px-4 py-2 text-sm rounded-lg bg-gray-700 text-white"
                      >
                        Cancel
                      </button>

                      <button
                        onClick={confirmLogout}
                        className="px-4 py-2 text-sm rounded-lg bg-red-500 text-white"
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
        <MobileBottomNav />
      </motion.div>

      {/* ─── Image Upload Modal ──────────────────────────────────────── */}
      <AnimatePresence>
        {showImageModal && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[200]"
              onClick={closeModal}
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, y: 80, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 80, scale: 0.95 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="fixed bottom-0 left-0 right-0 md:inset-0 md:flex md:items-center md:justify-center z-[201]"
            >
              <div
                className="w-full md:max-w-sm rounded-t-[2rem] md:rounded-[2rem] p-6 border shadow-2xl"
                style={{ backgroundColor: "#111827", borderColor: "#1F2937" }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div className="flex justify-between items-center mb-5">
                  <h3 className="font-black text-base uppercase tracking-tight text-white">
                    Update Profile Photo
                  </h3>
                  <button
                    onClick={closeModal}
                    className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 transition"
                    disabled={uploading}
                  >
                    <X size={16} className="text-gray-400" />
                  </button>
                </div>

                {/* Preview Area */}
                <div
                  className="w-full flex flex-col items-center justify-center rounded-[1.5rem] border-2 border-dashed p-6 mb-5 cursor-pointer transition-all hover:border-[#00D395]/60"
                  style={{
                    borderColor: previewUrl ? "#00D395" : "#1F2937",
                    backgroundColor: "#0B1118",
                  }}
                  onClick={() => !uploading && fileInputRef.current?.click()}
                >
                  {previewUrl ? (
                    <img
                      src={previewUrl}
                      alt="Preview"
                      className="w-24 h-24 rounded-full object-cover border-2"
                      style={{ borderColor: "#00D395" }}
                    />
                  ) : (
                    <>
                      <div
                        className="p-4 rounded-full mb-3"
                        style={{ backgroundColor: "#00D395" + "18" }}
                      >
                        <Camera size={28} style={{ color: "#00D395" }} />
                      </div>
                      <p className="text-sm font-bold text-white mb-1">
                        Tap to choose photo
                      </p>
                      <p className="text-[11px]" style={{ color: "#9CA3AF" }}>
                        JPG, PNG supported
                      </p>
                    </>
                  )}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileSelect}
                  />
                </div>

                {/* Error */}
                {uploadError && (
                  <p className="text-xs text-red-400 text-center mb-3">
                    {uploadError}
                  </p>
                )}

                {/* Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={closeModal}
                    disabled={uploading}
                    className="flex-1 py-3 rounded-[1rem] text-sm font-bold border transition-all"
                    style={{
                      borderColor: "#1F2937",
                      color: "#9CA3AF",
                      backgroundColor: "#0B1118",
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleImageUpload}
                    disabled={!selectedFile || uploading || uploadSuccess}
                    className="flex-1 py-3 rounded-[1rem] text-sm font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                    style={{
                      backgroundColor: uploadSuccess ? "#059669" : "#00D395",
                      color: "#0B1118",
                    }}
                  >
                    {uploading ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />{" "}
                        Uploading...
                      </>
                    ) : uploadSuccess ? (
                      <>
                        <Check size={16} /> Updated!
                      </>
                    ) : (
                      "Upload Photo"
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default ProfilePage;
