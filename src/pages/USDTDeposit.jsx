import { useState } from "react";
import {
  ArrowLeft,
  Copy,
  Upload,
  CheckCircle,
  ExternalLink,
  AlertTriangle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
// import DashboardLayout from "@/components/DashboardLayout";

const USDTDeposit = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState("deposit");
  const [txHash, setTxHash] = useState("");
  const [screenshot, setScreenshot] = useState(null);
  const [toast, setToast] = useState({
    show: false,
    title: "",
    description: "",
    variant: "",
  });

  const showToast = (title, description = "", variant = "") => {
    setToast({ show: true, title, description, variant });
    setTimeout(
      () => setToast({ show: false, title: "", description: "", variant: "" }),
      3000,
    );
  };

  const trc20Address = "TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE";
  const network = "TRON (TRC20)";
  const minDeposit = "10 USDT";

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    showToast("Copied!", "Address copied to clipboard");
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setScreenshot(e.target.files[0]);
    }
  };

  const handleSubmit = () => {
    if (!txHash) {
      showToast("Please enter transaction hash", "", "destructive");
      return;
    }
    setStep("success");
  };

  return (
    // <DashboardLayout>
    <div className="min-h-screen bg-[hsl(218,50%,8%)]">
      {/* Toast */}
      {toast.show && (
        <div
          className={`fixed top-5 right-5 ${toast.variant === "destructive" ? "bg-[hsl(0,84%,60%)]" : "bg-[hsl(160,100%,41%)]"} text-white px-4 py-4 rounded-xl z-[1000] shadow-[0_4px_12px_rgba(0,0,0,0.3)] max-w-[320px]`}
        >
          <div className="font-semibold">{toast.title}</div>
          {toast.description && (
            <div className="text-sm mt-1">{toast.description}</div>
          )}
        </div>
      )}

      {/* Header */}
      <div className="flex items-center gap-4 px-4 pt-6 pb-4 border-b border-[hsl(218,30%,22%)]">
        <button
          onClick={() => navigate(-1)}
          className="bg-transparent border-none text-white cursor-pointer p-2 flex items-center justify-center"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-semibold text-white">USDT Deposit</h1>
      </div>

      <div className="px-4 py-4 max-w-[512px] mx-auto">
        {step === "success" ? (
          <div className="text-center pt-12 pb-12">
            <div className="w-20 h-20 rounded-full bg-[rgba(0,209,178,0.2)] flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-[hsl(160,100%,41%)]" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Deposit Submitted!
            </h2>
            <p className="text-[hsl(215,20%,65%)] mb-4">
              Transaction Hash: {txHash.slice(0, 16)}...
            </p>
            <p className="text-[hsl(215,20%,65%)] mb-8">
              Your USDT deposit is being verified on the blockchain. This
              usually takes 10-30 minutes.
            </p>
            <button
              onClick={() => navigate("/wallet")}
              className="w-full h-12 rounded-xl bg-[hsl(160,100%,41%)] text-[hsl(218,50%,8%)] border-none font-semibold cursor-pointer text-base"
            >
              Go to Wallet
            </button>
          </div>
        ) : step === "deposit" ? (
          <>
            {/* Network Badge */}
            <div className="flex items-center justify-center mb-6">
              <div className="bg-[rgba(0,209,178,0.1)] text-[hsl(160,100%,41%)] px-4 py-2 rounded-full text-sm font-medium">
                {network}
              </div>
            </div>

            {/* USDT Icon */}
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-[hsl(152,76%,47%)] flex items-center justify-center">
                <span className="text-white font-bold text-[32px]">₮</span>
              </div>
            </div>

            {/* Address Card */}
            <div className="bg-[hsl(218,45%,12%)] rounded-xl border border-[hsl(218,30%,22%)] p-4 mb-6">
              <p className="text-[hsl(215,20%,65%)] text-sm mb-2 text-center">
                Send USDT to this address
              </p>

              {/* QR Placeholder */}
              <div className="w-48 h-48 mx-auto mb-4 bg-white rounded-lg flex items-center justify-center">
                <div className="p-4">
                  <div className="grid grid-cols-5 gap-1">
                    {Array.from({ length: 25 }).map((_, i) => (
                      <div
                        key={i}
                        className={`w-6 h-6 ${Math.random() > 0.5 ? "bg-black" : "bg-white"}`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-center justify-between bg-[hsl(218,50%,8%)] rounded-lg p-3">
                <p className="text-white font-mono text-sm break-all m-0">
                  {trc20Address}
                </p>
                <button
                  onClick={() => copyToClipboard(trc20Address)}
                  className="bg-transparent border-none text-[hsl(160,100%,41%)] cursor-pointer p-2 flex flex-shrink-0 ml-2"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Warnings */}
            <div className="flex flex-col gap-3 mb-6">
              <div className="bg-[rgba(245,158,11,0.1)] border border-[rgba(245,158,11,0.3)] rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-[hsl(45,93%,47%)] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[hsl(45,93%,47%)] font-medium text-sm mb-1">
                      Important
                    </p>
                    <ul className="text-[rgba(245,158,11,0.8)] text-sm list-none p-0 m-0">
                      <li>• Send only USDT on TRC20 network</li>
                      <li>• Minimum deposit: {minDeposit}</li>
                      <li>• Wrong network = Loss of funds</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-[hsl(218,45%,12%)] rounded-xl border border-[hsl(218,30%,22%)] p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[hsl(215,20%,65%)] text-xs m-0">
                      Network
                    </p>
                    <p className="text-white font-medium mt-0.5 mb-0">
                      {network}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[hsl(215,20%,65%)] text-xs m-0">
                      Min. Deposit
                    </p>
                    <p className="text-white font-medium mt-0.5 mb-0">
                      {minDeposit}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setStep("submit")}
              className="w-full h-12 rounded-xl bg-[hsl(160,100%,41%)] text-[hsl(218,50%,8%)] border-none font-semibold cursor-pointer text-base"
            >
              I Have Sent USDT
            </button>

            <a
              href="#"
              className="flex items-center justify-center gap-2 text-[hsl(160,100%,41%)] text-sm mt-4 no-underline"
            >
              <ExternalLink className="w-4 h-4" />
              View on TronScan
            </a>
          </>
        ) : (
          <>
            {/* Submit Transaction Details */}
            <div className="pt-6 pb-6">
              <div className="w-16 h-16 rounded-full bg-[rgba(0,209,178,0.1)] flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-[hsl(160,100%,41%)]" />
              </div>
              <h2 className="text-xl font-bold text-white text-center mb-2">
                Submit Transaction Details
              </h2>
              <p className="text-[hsl(215,20%,65%)] text-center text-sm mb-6">
                Enter your transaction hash to verify the deposit
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <div>
                <label className="text-white font-medium text-sm block mb-2">
                  Transaction Hash (TxID)
                </label>
                <input
                  placeholder="Enter transaction hash"
                  value={txHash}
                  onChange={(e) => setTxHash(e.target.value)}
                  className="bg-[hsl(218,45%,12%)] border border-[hsl(218,30%,22%)] text-white h-12 px-4 rounded-xl w-full font-mono text-sm outline-none"
                />
                <p className="text-[hsl(215,20%,65%)] text-xs mt-1">
                  Find this in your wallet's transaction history
                </p>
              </div>

              <div>
                <label className="text-white font-medium text-sm block mb-2">
                  Transaction Screenshot
                </label>
                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                    id="tx-screenshot"
                  />
                  <label
                    htmlFor="tx-screenshot"
                    className={`flex flex-col items-center justify-center h-28 rounded-xl border-2 border-dashed cursor-pointer transition-all ${
                      screenshot
                        ? "border-[hsl(160,100%,41%)] bg-[rgba(0,209,178,0.05)]"
                        : "border-[hsl(218,30%,22%)] bg-transparent"
                    }`}
                  >
                    {screenshot ? (
                      <>
                        <CheckCircle className="w-6 h-6 text-[hsl(160,100%,41%)] mb-2" />
                        <p className="text-white text-sm m-0">
                          {screenshot.name}
                        </p>
                      </>
                    ) : (
                      <>
                        <Upload className="w-6 h-6 text-[hsl(215,20%,65%)] mb-2" />
                        <p className="text-[hsl(215,20%,65%)] text-sm m-0">
                          Upload Screenshot
                        </p>
                      </>
                    )}
                  </label>
                </div>
              </div>
            </div>

            <button
              onClick={handleSubmit}
              disabled={!txHash}
              className={`w-full h-12 rounded-xl border-none font-semibold text-base mt-6 ${
                !txHash
                  ? "bg-[hsl(218,35%,20%)] text-[hsl(215,20%,65%)] cursor-not-allowed"
                  : "bg-[hsl(160,100%,41%)] text-[hsl(218,50%,8%)] cursor-pointer"
              }`}
            >
              Submit for Verification
            </button>

            <button
              onClick={() => setStep("deposit")}
              className="w-full mt-2 text-[hsl(215,20%,65%)] bg-transparent border-none cursor-pointer p-3 text-sm"
            >
              Back to Deposit Address
            </button>
          </>
        )}
      </div>
      <div className="h-24" />
    </div>
    // </DashboardLayout>
  );
};

export default USDTDeposit;
