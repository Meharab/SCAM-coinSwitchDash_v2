import React, { useState, useRef } from "react";
import { ArrowLeft, Upload, Loader2, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import MobileBottomNav from "../../components/new/MobileBottomNav";
import { uploadImage, applyAgentship, getAgentships } from "../../api/auth";
import { useEffect } from "react";

// ─── API calls ───────────────────────────────────────────────────────────────

// ─── Component ───────────────────────────────────────────────────────────────
const AgentshipApply = () => {
  const navigate = useNavigate();

  const [userId, setUserId] = useState("");
  const [telegram, setTelegram] = useState("");
  const [loadingAgentships, setLoadingAgentships] = useState(false);
  // const [telegram, setAgentships] = useState("");

  // 5 team members
  const [teamIds, setTeamIds] = useState(["", "", "", "", ""]);
  const [images, setImages] = useState([null, null, null, null, null]); // File objects
  const [imgUrls, setImgUrls] = useState(["", "", "", "", ""]); // uploaded URLs
  const [uploading, setUploading] = useState([
    false,
    false,
    false,
    false,
    false,
  ]);

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const fileRefs = [useRef(), useRef(), useRef(), useRef(), useRef()];

  useEffect(() => {
    getAgentships()
      .then((res) => {
        if (!res.data.error) {
          navigate("/agent-ship-preview");
        }
      })
      .catch(console.error)
      .finally(() => setLoadingAgentships(false));
  }, []);

  // ─── Team ID change ──────────────────────────────────────────────────────
  const handleTeamId = (index, value) => {
    const updated = [...teamIds];
    updated[index] = value;
    setTeamIds(updated);
    if (errors[`team_${index}`]) {
      setErrors((prev) => {
        const c = { ...prev };
        delete c[`team_${index}`];
        return c;
      });
    }
  };

  // ─── Image Upload (like ProfilePage) ─────────────────────────────────────
  const handleImageUpload = async (index, e) => {
    const file = e.target.files[0];
    if (!file) return;

    const allowed = ["image/jpeg", "image/png", "image/webp"];
    if (!allowed.includes(file.type)) {
      setErrors((prev) => ({
        ...prev,
        [`image_${index}`]: "Only JPG, PNG, WEBP allowed",
      }));
      return;
    }

    // Mark uploading
    setUploading((prev) => {
      const u = [...prev];
      u[index] = true;
      return u;
    });
    setErrors((prev) => {
      const c = { ...prev };
      delete c[`image_${index}`];
      return c;
    });

    try {
      const formData = new FormData();
      formData.append("file", file);

      const uploadRes = await uploadImage(formData);
      const imageUrl =
        uploadRes.data?.data?.imageUrl || uploadRes.data?.imageUrl;

      if (!imageUrl) throw new Error("Image URL not received");

      // Save file for display name + URL for submission
      const updatedFiles = [...images];
      updatedFiles[index] = file;
      setImages(updatedFiles);

      const updatedUrls = [...imgUrls];
      updatedUrls[index] = imageUrl;
      setImgUrls(updatedUrls);
    } catch (err) {
      console.error("Upload error:", err);
      setErrors((prev) => ({
        ...prev,
        [`image_${index}`]: "Upload failed, try again",
      }));
    } finally {
      setUploading((prev) => {
        const u = [...prev];
        u[index] = false;
        return u;
      });
    }
  };

  // ─── Validation ──────────────────────────────────────────────────────────
  const validate = () => {
    const e = {};

    if (!userId.trim()) e.userId = "User ID is required";
    else if (!/^[A-Z0-9]{6,12}$/i.test(userId.trim()))
      e.userId = "6–12 alphanumeric characters only";

    if (telegram.trim() && !/^@[a-zA-Z0-9_]{3,}$/.test(telegram.trim()))
      e.telegram = "Must start with @ (e.g. @username)";

    teamIds.forEach((id, i) => {
      if (!id.trim()) e[`team_${i}`] = "Team User ID is required";
      else if (!/^[A-Z0-9]{6,12}$/i.test(id.trim()))
        e[`team_${i}`] = "6–12 alphanumeric only";
    });

    imgUrls.forEach((url, i) => {
      if (!url) e[`image_${i}`] = "Profile page screenshot required";
    });

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // ─── Submit ───────────────────────────────────────────────────────────────
  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      setSubmitting(true);

      const teamMembers = teamIds.map((id, i) => ({
        userId: id.trim(),
        imageUrl: imgUrls[i],
      }));

      await applyAgentship({
        applicantUserId: userId.trim(),
        telegramId: telegram.trim() || undefined,
        teamMembers,
      });

      navigate("/agent-ship-preview");
    } catch (err) {
      const msg = err?.response?.data?.message || "Something went wrong";
      setErrors((prev) => ({ ...prev, api: msg }));
    } finally {
      setSubmitting(false);
    }
  };

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <motion.div
      initial={{ x: "100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: "-100%", opacity: 0 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="min-h-screen bg-[#0f1419] text-white p-4 pb-24 md:pb-6"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate(-1)}>
          <ArrowLeft className="text-white" size={20} />
        </button>
        <h1 className="text-xl font-bold">Apply for Agentship</h1>
      </div>

      <div className="max-w-5xl mx-auto bg-[#0d1117] border border-[#30363d] rounded-2xl p-5">
        <p className="text-white text-xs mb-5">
          Agent commission: You will earn{" "}
          <span className="text-[#00d4aa] font-semibold">3%</span> on every sell
          transaction completed by your team.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* ── LEFT ── */}
          <div>
            {/* User ID */}
            <div className="mb-3">
              <label className="text-white text-xs block mb-1">
                Enter Your User ID
              </label>
              <input
                className={`w-full bg-[#161b22] border rounded-lg px-3 py-2 text-white text-sm focus:border-[#00d4aa] outline-none transition-colors ${errors.userId ? "border-red-500" : "border-[#30363d]"}`}
                placeholder="ABCD123456"
                value={userId}
                onChange={(e) => {
                  setUserId(e.target.value);
                  if (errors.userId)
                    setErrors((p) => {
                      const c = { ...p };
                      delete c.userId;
                      return c;
                    });
                }}
              />
              {errors.userId && (
                <p className="text-red-400 text-xs mt-1">{errors.userId}</p>
              )}
            </div>

            {/* Telegram */}
            <div className="mb-4">
              <label className="text-white text-xs block mb-1">
                Enter Telegram ID *
              </label>
              <input
                className={`w-full bg-[#161b22] border rounded-lg px-3 py-2 text-white text-sm focus:border-[#00d4aa] outline-none transition-colors ${errors.telegram ? "border-red-500" : "border-[#30363d]"}`}
                placeholder="@username"
                value={telegram}
                onChange={(e) => {
                  setTelegram(e.target.value);
                  if (errors.telegram)
                    setErrors((p) => {
                      const c = { ...p };
                      delete c.telegram;
                      return c;
                    });
                }}
              />
              {errors.telegram && (
                <p className="text-red-400 text-xs mt-1">{errors.telegram}</p>
              )}
            </div>

            <p className="text-white text-xs">
              All <span className="text-[#00d4aa] font-semibold">5 users</span>{" "}
              must be active at the same time with minimum{" "}
              <span className="text-[#00d4aa] font-semibold">$500 USDT</span>{" "}
              each.
            </p>
          </div>

          {/* ── RIGHT — 5 Team Members ── */}
          <div>
            <label className="text-white text-xs block mb-3">
              Team Members <span className="text-[#00d4aa]">(5 required)</span>
            </label>

            <div className="space-y-3">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i}>
                  <div className="flex items-center gap-2">
                    {/* Team ID Input */}
                    <input
                      className={`flex-1 bg-[#161b22] border rounded-lg px-3 py-2 text-white text-sm focus:border-[#00d4aa] outline-none transition-colors ${errors[`team_${i}`] ? "border-red-500" : "border-[#30363d]"}`}
                      placeholder={`Team User ID ${i + 1}`}
                      value={teamIds[i]}
                      onChange={(e) => handleTeamId(i, e.target.value)}
                    />

                    {/* Hidden file input */}
                    <input
                      ref={fileRefs[i]}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      onChange={(e) => handleImageUpload(i, e)}
                    />

                    {/* Upload Icon Button */}
                    <button
                      onClick={() =>
                        !uploading[i] && fileRefs[i].current.click()
                      }
                      title={images[i] ? images[i].name : "Upload document"}
                      disabled={uploading[i]}
                      className={`flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center border transition-all duration-200 ${
                        imgUrls[i]
                          ? "border-[#00d4aa] bg-[#00d4aa]/10"
                          : errors[`image_${i}`]
                            ? "border-red-500 bg-[#161b22]"
                            : "border-[#30363d] bg-[#161b22] hover:border-[#00d4aa]/60"
                      }`}
                    >
                      {uploading[i] ? (
                        <Loader2
                          size={16}
                          className="text-[#00d4aa] animate-spin"
                        />
                      ) : imgUrls[i] ? (
                        <CheckCircle2 size={18} className="text-[#00d4aa]" />
                      ) : (
                        <Upload
                          size={18}
                          className={
                            imgUrls[i]
                              ? "text-[#00d4aa]"
                              : errors[`image_${i}`]
                                ? "text-red-400"
                                : "text-white"
                          }
                        />
                      )}
                    </button>
                  </div>

                  {/* Errors */}
                  <div className="flex flex-wrap gap-x-3 mt-1">
                    {errors[`team_${i}`] && (
                      <p className="text-red-400 text-xs">
                        {errors[`team_${i}`]}
                      </p>
                    )}
                    {errors[`image_${i}`] && (
                      <p className="text-red-400 text-xs">
                        {errors[`image_${i}`]}
                      </p>
                    )}
                  </div>

                  {/* Uploaded filename */}
                  {images[i] && imgUrls[i] && (
                    <p className="text-[#00d4aa] text-xs mt-1 truncate">
                      ✓ {images[i].name}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* API Error */}
        {errors.api && (
          <p className="text-red-400 text-xs text-center mt-4 bg-red-400/10 border border-red-400/20 px-3 py-2 rounded-lg">
            ⚠️ {errors.api}
          </p>
        )}

        {/* Submit */}
        <div className="mt-6">
          <button
            onClick={handleSubmit}
            disabled={submitting || uploading.some(Boolean)}
            className="w-full md:w-60 h-12 rounded-full bg-gradient-to-r from-[#00d4aa] to-[#00c99a] text-black font-semibold hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {submitting ? (
              <>
                <Loader2 size={18} className="animate-spin" /> Submitting...
              </>
            ) : (
              "Submit Application"
            )}
          </button>
        </div>
      </div>

      <MobileBottomNav />
    </motion.div>
  );
};

export default AgentshipApply;
