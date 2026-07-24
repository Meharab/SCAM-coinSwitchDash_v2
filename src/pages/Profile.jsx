import {
  User, Settings, Shield, HelpCircle, LogOut,
  ChevronRight, Bell, Wallet, FileText, CheckCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  getProfile,
  updateProfileApi,
  uploadImage,
  updateImageApi
} from "../api/auth";
import {
  formatDateTime,
  formatDateOnly,
  formatYear,
  formatMonth
} from "../utils/dateUtils";
import { Header, Footer } from "../components/Sharedlayout";

const menuItems = [
  { icon: Wallet, label: "My Wallet", path: "/wallet" },
  { icon: Bell, label: "Notifications", path: "#" },
  { icon: Shield, label: "Security", path: "#" },
  { icon: FileText, label: "KYC Verification", path: "/kyc" },
  { icon: Settings, label: "Settings", path: "#" },
  { icon: HelpCircle, label: "Help & Support", path: "#" },
];

export default function Profile() {
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [isNameModalOpen, setIsNameModalOpen] = useState(false);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await getProfile();
      setUser(res.data.data.user);
      setName(res.data.data.user.name);
     } catch {
  alert("Failed to fetch profile");
}
  };

  // ✅ Name Update
  const handleNameSave = async () => {
    try {
      await updateProfileApi({ name });
      alert("Name Updated Successfully ✅");
      setIsNameModalOpen(false);
      fetchProfile();
    } catch {
  alert("Failed to fetch profile");
}
  };

  // ✅ Image Upload + Update
  const handleImageSave = async () => {
    try {
      if (!selectedFile) return alert("Please select image");

      const uploadFormData = new FormData();
      uploadFormData.append("file", selectedFile);

      const uploadRes = await uploadImage(uploadFormData);
      const imageUrl = uploadRes.data.data.imageUrl;

      const updateFormData = new FormData();
      updateFormData.append("image", imageUrl);

      await updateImageApi(updateFormData);

      alert("Image Updated Successfully ✅");
      setSelectedFile(null);
      setIsImageModalOpen(false);
      fetchProfile();
    } catch (err) {
      console.log(err);
      alert("Image update failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#0F1419] text-white flex flex-col">
      <Header />

      <main className="flex-1 pt-20 lg:pt-24">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold mb-6">Profile</h1>

          <div className="grid grid-cols-1 md:grid-cols-[360px_1fr] gap-6">

            {/* LEFT COLUMN */}
            <div className="space-y-5">

              {/* Profile Card */}
              <div className="bg-[#1A2332] border border-[#2D3748] rounded-2xl p-5">

                {/* Avatar + Name + Email */}
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full overflow-hidden bg-gradient-to-br from-[#00d395] to-[#0ea5e9] flex items-center justify-center">
                      {user?.image ? (
                        <img
                          src={user.image}
                          alt="profile"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User className="text-black" size={28} />
                      )}
                    </div>
                    {/* KYC Badge on Avatar */}
                    {user?.isKyc
                      ? <CheckCircle className="absolute -bottom-1 -right-1 text-green-500 bg-[#0F1419] rounded-full" size={18} />
                      : <Shield className="absolute -bottom-1 -right-1 text-red-500 bg-[#0F1419] rounded-full" size={18} />
                    }
                  </div>

                  <div className="flex-1">
                    <h2 className="text-lg font-semibold">{user?.name || "User"}</h2>
                    <p className="text-sm text-[#8B92A4]">{user?.email || "-"}</p>
                  </div>
                </div>

                {/* ✅ Update Buttons — Name & Image ke niche */}
                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => setIsNameModalOpen(true)}
                    className="flex-1 bg-[#00d395] text-black text-sm font-medium px-3 py-2 rounded-lg hover:bg-[#00b87d] transition"
                  >
                    Update Name
                  </button>

                  <button
                    onClick={() => setIsImageModalOpen(true)}
                    className={`flex-1 text-sm font-medium px-3 py-2 rounded-lg transition ${user?.image
                        ? "bg-yellow-500 hover:bg-yellow-400 text-black"
                        : "bg-green-500 hover:bg-green-400 text-black"
                      }`}
                  >
                    {user?.image ? "Update Image" : "Upload Image"}
                  </button>
                </div>

                {/* User Info Grid */}
                <div className="grid grid-cols-2 gap-4 mt-5 text-sm">
                  {[
                    { label: "User ID", value: user?.referralCode },
                    { label: "Member Since", value: formatDateOnly(user?.createdAt) },
                    { label: "Created At", value: formatDateTime(user?.createdAt) },
                    { label: "Updated At", value: formatDateTime(user?.updatedAt) },
                    { label: "Year", value: formatYear(user?.year) },
                    { label: "Month", value: formatMonth(user?.month) },
                    { label: "Date", value: formatDateOnly(user?.date) },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <p className="text-[#8B92A4]">{label}</p>
                      <p className="font-medium">{value || "-"}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* KYC / Merchant Status Card */}
              <div className={`rounded-xl p-4 flex items-center gap-4 border ${user?.isKyc
                  ? "bg-green-500/10 border-green-500/30"
                  : "bg-red-500/10 border-red-500/30"
                }`}>
                <Shield className={user?.isKyc ? "text-green-400" : "text-red-400"} />
                <div className="flex-1">
                  <p className={`font-semibold ${user?.isKyc ? "text-green-400" : "text-red-400"}`}>
                    {user?.isKyc ? "Merchant" : "Not Merchant"}
                  </p>
                  <p className="text-sm text-[#8B92A4]">
                    {user?.isKyc
                      ? "Your merchant account is active"
                      : "Complete KYC to become a merchant"}
                  </p>
                </div>
                {!user?.isKyc && (
                  <Link
                    to="/kyc"
                    className="px-4 py-2 rounded-lg bg-red-500 text-white font-medium hover:bg-red-400 transition"
                  >
                    Complete
                  </Link>
                )}
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="space-y-3">
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.path}
                  className="group flex items-center justify-between p-4 rounded-xl bg-[#1A2332] border border-[#2D3748] hover:border-[#00d395]/40 hover:bg-[#111827] transition"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#111827] flex items-center justify-center group-hover:bg-[#00d395]/10 transition">
                      <item.icon className="text-[#8B92A4] group-hover:text-[#00d395]" size={20} />
                    </div>
                    <span className="font-medium">{item.label}</span>
                  </div>
                  <ChevronRight className="text-[#8B92A4]" />
                </Link>
              ))}

              <button className="mt-6 w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-red-500 text-red-500 hover:bg-red-500/10 transition">
                <LogOut size={18} />
                Log Out
              </button>

              <Link
                to="/referral"
                className="mt-3 flex items-center justify-center gap-2 py-3 rounded-xl bg-[#00d395]/10 border border-[#00d395]/30 text-[#00d395] hover:bg-[#00d395]/20 transition"
              >
                Invite Friends &amp; Earn
                <ChevronRight size={18} />
              </Link>
            </div>

          </div>
        </div>
      </main>

      {/* ── NAME MODAL ── */}
      {isNameModalOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-[#1A2332] p-6 rounded-xl w-[400px]">
            <h2 className="text-lg font-semibold mb-4">Update Name</h2>

            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full mb-4 px-3 py-2 rounded bg-[#0F1419] border border-[#2D3748] text-white outline-none focus:border-[#00d395]"
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setIsNameModalOpen(false)}
                className="px-3 py-1 border border-gray-500 rounded hover:bg-gray-500/10 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleNameSave}
                className="px-3 py-1 bg-[#00d395] text-black rounded hover:bg-[#00b87d] transition"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── IMAGE MODAL ── */}
      {isImageModalOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-[#1A2332] p-6 rounded-xl w-[400px]">
            <h2 className="text-lg font-semibold mb-4">
              {user?.image ? "Update Image" : "Upload Image"}
            </h2>

            {/* Current Image */}
            {user?.image && !selectedFile && (
              <img
                src={user.image}
                alt="current"
                className="w-20 h-20 rounded-full object-cover mb-3"
              />
            )}

            {/* Preview Selected */}
            {selectedFile && (
              <img
                src={URL.createObjectURL(selectedFile)}
                alt="preview"
                className="w-20 h-20 rounded-full object-cover mb-3"
              />
            )}

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setSelectedFile(e.target.files[0])}
              className="mb-4 text-sm text-[#8B92A4]"
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() => { setIsImageModalOpen(false); setSelectedFile(null); }}
                className="px-3 py-1 border border-gray-500 rounded hover:bg-gray-500/10 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleImageSave}
                className="px-3 py-1 bg-[#00d395] text-black rounded hover:bg-[#00b87d] transition"
              >
                {user?.image ? "Update" : "Upload"}
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}