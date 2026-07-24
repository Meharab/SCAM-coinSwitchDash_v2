import React from "react";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import MobileBottomNav from "../../components/new/MobileBottomNav";

const users = [
  { name: "User 1", id: "ABCD124123", status: "Active" },
  { name: "User 2", id: "ABCD125234", status: "Active" },
  { name: "User 3", id: "ABCD127345", status: "Active" },
  { name: "User 4", id: "ABCD128456", status: "Active" },
  { name: "User 5", id: "ABCD129567", status: "Active" },
];

const AgentshipApplication = () => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ x: "100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: "-100%", opacity: 0 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="min-h-screen bg-[#0f1419] text-white p-4 pb-24 md:pb-6"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <button onClick={() => navigate(-1)}>
          <ArrowLeft size={20} className="text-[#8b949e]" />
        </button>
        <h1 className="text-xl font-bold">Agentship Application</h1>
      </div>

      {/* Users */}
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {users.map((user, index) => (
            <div
              key={index}
              className="bg-[#0d1117] border border-[#30363d] rounded-2xl p-5 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#161b22] border border-[#30363d] rounded-full flex items-center justify-center text-[#8b949e] text-xs font-bold">
                  {index + 1}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {user.name}
                  </p>
                  <p className="text-xs text-[#8b949e]">{user.id}</p>
                </div>
              </div>

              <span className="flex items-center gap-1 text-xs bg-[#00d4aa]/20 text-[#00d4aa] px-2 py-1 rounded-md">
                <CheckCircle size={12} />
                {user.status}
              </span>
            </div>
          ))}
        </div>

        {/* Submit Button */}
        <div className="mt-10 flex justify-center">
          <button
            onClick={() => navigate("/agent-ship-submit")}
            className="w-full md:w-60 h-12 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#2563EB] text-white font-semibold hover:opacity-90 active:scale-[0.98] transition-all"
          >
            Submit
          </button>
        </div>
      </div>

      <MobileBottomNav />
    </motion.div>
  );
};

export default AgentshipApplication;
