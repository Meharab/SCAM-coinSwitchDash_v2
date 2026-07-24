import React from "react";
import { CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import MobileBottomNav from "../../components/new/MobileBottomNav";
import { updateAgentshipSubmitted } from "../../api/auth";

const ApplicationSubmitted = () => {
  const navigate = useNavigate();

  const handleApproveStatus = async () => {
    try {
      const res = await updateAgentshipSubmitted();

      if (!res.data.error) {
        navigate("/agent-ship-preview");
      }
    } catch (error) {
      console.log("error", error);
      alert("Failed to update member");
    }
  };

  return (
    <motion.div
      initial={{ x: "100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: "-100%", opacity: 0 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="min-h-screen bg-[#0f1419] text-white flex items-center justify-center px-4 pb-24 md:pb-6"
    >
      <div className="w-full max-w-sm bg-[#0d1117] border border-[#30363d] rounded-2xl p-8 text-center shadow-xl">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="bg-[#00d4aa]/20 p-5 rounded-full">
            <CheckCircle size={40} className="text-[#00d4aa]" />
          </div>
        </div>

        <h1 className="text-xl font-bold text-white mb-1">
          Application Submitted
        </h1>

        <p className="text-[#8b949e] text-sm mb-6">Pending Review</p>

        <p className="text-[#8b949e] text-sm leading-relaxed mb-8">
          Your agentship application has been submitted successfully and is now
          under review.
          <br />
          <br />
          You will be notified once the review process is complete.
        </p>

        <button
          onClick={() => handleApproveStatus()}
          className="w-full h-12 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#2563EB] text-white font-semibold hover:opacity-90 active:scale-[0.98] transition-all"
        >
          OK
        </button>
      </div>

      <MobileBottomNav />
    </motion.div>
  );
};

export default ApplicationSubmitted;
