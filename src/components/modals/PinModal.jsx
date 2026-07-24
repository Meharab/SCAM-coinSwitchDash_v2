import { useState, useEffect } from "react";

export default function PinModal({
  open,
  onClose,
  onConfirm,
  loading = false,
  title = "Enter Transaction PIN",
}) {
  const [pin, setPin] = useState("");

  useEffect(() => {
    if (!open) {
      setPin("");
    }
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-[#0f1b2d] border border-[#1f2a3d] rounded-xl w-full max-w-sm p-6 animate-fadeIn">
        
        <h3 className="text-lg font-semibold text-white text-center mb-4">
          {title}
        </h3>

        <input
          type="password"
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          className="w-full bg-[#111f34] text-white px-4 py-3 rounded-lg outline-none mb-4"
          placeholder="Enter PIN"
        />

        <div className="flex gap-3">
          <button
            onClick={onClose}
            disabled={loading}
            className="flex-1 py-3 rounded-lg bg-[#1f2a3d] text-white"
          >
            Cancel
          </button>

          <button
            onClick={() => {
              if (!pin) return alert("Enter PIN");
              onConfirm(pin);
            }}
            disabled={loading}
            className="flex-1 py-3 rounded-lg bg-[#00d395] text-black font-semibold disabled:opacity-50"
          >
            {loading ? "Processing..." : "Confirm"}
          </button>
        </div>
      </div>
    </div>
  );
}