import { useState, useEffect, useMemo } from "react";
import { RefreshCw, ArrowLeft, CheckCircle, Upload } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";
import { getQrCodesUpi, getQrCodesToken, createDeposit } from "../api/auth";
import { formatDateTime } from "../utils/dateUtils";
import { Header, Footer } from "../components/Sharedlayout";

// ─── Deposit Flow ─────────────────────────────────────────────────────────────
const DepositFlow = ({ selectedQr, walletType, onSuccess }) => {
  const isINR = walletType === "INR";
  const [depositStep, setDepositStep] = useState("order");
  const [amount, setAmount] = useState("");
  const [utrNumber, setUtrNumber] = useState("");
  const [screenshot, setScreenshot] = useState(null);
  const [screenshotBase64, setScreenshotBase64] = useState("");
  const [depositLoading, setDepositLoading] = useState(false);
  const [depositError, setDepositError] = useState("");

  useEffect(() => {
    setDepositStep("order");
    setAmount("");
    setUtrNumber("");
    setScreenshot(null);
    setScreenshotBase64("");
    setDepositError("");
  }, [selectedQr?._id, walletType]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setScreenshot(file);
    const reader = new FileReader();
    reader.onloadend = () => setScreenshotBase64(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async () => {
    if (!utrNumber || !screenshot || !amount || !selectedQr) return;
    setDepositLoading(true);
    setDepositError("");
    try {
      const res = await createDeposit({
        amount: Number(amount),
        qrCodeId: selectedQr._id,
        image: screenshotBase64,
        hash: utrNumber,
        walletType,
      });
      if (!res.data.error) {
        setDepositStep("success");
        onSuccess?.();
      } else
        setDepositError(
          res.data.message || "Deposit failed. Please try again.",
        );
    } catch (err) {
      console.error(err);
      setDepositError("Something went wrong. Please try again.");
    }
    setDepositLoading(false);
  };

  const reset = () => {
    setDepositStep("order");
    setAmount("");
    setUtrNumber("");
    setScreenshot(null);
    setScreenshotBase64("");
    setDepositError("");
  };

  if (depositStep === "success")
    return (
      <div className="text-center py-6">
        <CheckCircle className="w-14 h-14 text-[#00d98e] mx-auto mb-3" />
        <h2 className="text-lg font-bold mb-1">Deposit Submitted!</h2>
        <p className="text-sm text-[#8B92A4] mb-5">
          Your {isINR ? `₹${amount} INR` : `${amount} USDT`} deposit is under
          review.
        </p>
        <button
          onClick={reset}
          className="w-full py-3 bg-[#00d98e] text-black text-sm font-semibold rounded-xl"
        >
          Make Another Deposit
        </button>
      </div>
    );

  return (
    <>
      <div className="flex items-center gap-3 mb-5">
        <div className="flex-1 h-px bg-[#2D3748]" />
        <span className="text-xs text-[#8B92A4] uppercase tracking-widest">
          {isINR ? "INR Deposit" : "USDT Deposit"}
        </span>
        <div className="flex-1 h-px bg-[#2D3748]" />
      </div>

      {depositStep === "order" && (
        <div>
          <label className="block text-sm text-[#8B92A4] mb-2">
            Enter Amount {isINR ? "(₹ INR)" : "(USDT)"}
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full bg-[#1A1F28] border border-[#2D3748] rounded-xl px-4 py-3 text-lg outline-none focus:border-[#00d98e] transition mb-4"
            placeholder={isINR ? "₹ 0" : "0.00 USDT"}
          />
          <button
            onClick={() => setDepositStep("payment")}
            disabled={!amount || Number(amount) <= 0}
            className="w-full py-3 bg-[#00d98e] text-black text-sm font-semibold rounded-xl disabled:opacity-40 transition"
          >
            Continue to Pay
          </button>
        </div>
      )}

      {depositStep === "payment" && (
        <div>
          <p className="text-sm text-[#8B92A4] mb-1 text-center">
            {isINR ? (
              <>
                Scan the QR above and pay{" "}
                <span className="text-white font-semibold">₹{amount}</span>
              </>
            ) : (
              <>
                Send exactly{" "}
                <span className="text-white font-semibold">{amount} USDT</span>{" "}
                to the address above
              </>
            )}
          </p>
          {!isINR && (
            <p className="text-xs text-yellow-400 text-center mb-3">
              ⚠ Send only USDT (TRC-20 / ERC-20). Wrong network = lost funds.
            </p>
          )}
          <button
            onClick={() => setDepositStep("submit")}
            className="w-full mt-3 py-3 bg-[#00d98e] text-black text-sm font-semibold rounded-xl transition"
          >
            I Have {isINR ? "Paid" : "Sent"} →
          </button>
          <button
            onClick={reset}
            className="w-full mt-2 py-2 text-sm text-[#8B92A4] hover:text-white transition"
          >
            Change Amount
          </button>
        </div>
      )}

      {depositStep === "submit" && (
        <div>
          <div className="mb-4">
            <label className="block text-sm text-[#8B92A4] mb-2">
              {isINR ? "UTR / Transaction ID" : "Transaction Hash (TxID)"}
            </label>
            <input
              type="text"
              value={utrNumber}
              onChange={(e) => setUtrNumber(e.target.value)}
              className="w-full bg-[#1A1F28] border border-[#2D3748] rounded-xl px-4 py-3 outline-none focus:border-[#00d98e] transition"
              placeholder={isINR ? "Enter UTR Number" : "Enter Tx Hash"}
            />
          </div>
          <div className="mb-5">
            <label className="block text-sm text-[#8B92A4] mb-2">
              Upload Payment Screenshot
            </label>
            <label className="flex flex-col items-center justify-center w-full h-28 border-2 border-dashed border-[#2D3748] rounded-xl cursor-pointer bg-[#1A1F28] hover:border-[#00d98e] transition">
              {screenshot ? (
                <span className="text-sm text-[#00d98e] px-4 text-center">
                  ✓ {screenshot.name}
                </span>
              ) : (
                <>
                  <Upload className="w-6 h-6 text-[#8B92A4] mb-1" />
                  <span className="text-sm text-[#8B92A4]">Tap to upload</span>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>
          {depositError && (
            <p className="text-sm text-red-400 mb-3 text-center">
              {depositError}
            </p>
          )}
          <button
            onClick={handleSubmit}
            disabled={!utrNumber || !screenshot || depositLoading}
            className="w-full py-3 bg-[#00d98e] text-black text-sm font-semibold rounded-xl disabled:opacity-40 transition"
          >
            {depositLoading ? "Submitting..." : "Submit Deposit"}
          </button>
          <button
            onClick={() => setDepositStep("payment")}
            className="w-full mt-2 py-2 text-sm text-[#8B92A4] hover:text-white transition"
          >
            ← Back
          </button>
        </div>
      )}
    </>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
const QRCodeDisplay = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("upi");
  const [upiQrCodes, setUpiQrCodes] = useState([]);
  const [tokenQrCodes, setTokenQrCodes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedQr, setSelectedQr] = useState(null);

  useEffect(() => {
    fetchAllQrCodes();
  }, []);

  const fetchAllQrCodes = async () => {
    setLoading(true);
    try {
      const [upiRes, tokenRes] = await Promise.all([
        getQrCodesUpi(),
        getQrCodesToken(),
      ]);
      if (!upiRes.data.error) setUpiQrCodes(upiRes.data.data || []);
      if (!tokenRes.data.error) setTokenQrCodes(tokenRes.data.data || []);
    } catch (err) {
      console.error("Error fetching QR codes:", err);
    } finally {
      setLoading(false);
    }
  };

  const currentQrCodes = useMemo(
    () => (activeTab === "upi" ? upiQrCodes : tokenQrCodes),
    [activeTab, upiQrCodes, tokenQrCodes],
  );

  useEffect(() => {
    if (currentQrCodes.length > 0)
      setSelectedQr(
        currentQrCodes[Math.floor(Math.random() * currentQrCodes.length)],
      );
    else setSelectedQr(null);
  }, [currentQrCodes]);

  const refreshQrCode = () => {
    if (currentQrCodes.length > 0)
      setSelectedQr(
        currentQrCodes[Math.floor(Math.random() * currentQrCodes.length)],
      );
  };
  const getQrValue = () => {
    if (!selectedQr) return "";
    return activeTab === "upi"
      ? `upi://pay?pa=${selectedQr.address}&pn=Deposit&cu=INR`
      : selectedQr.address;
  };

  return (
    <div className="min-h-screen bg-[#0F1419] text-white flex flex-col">
      {/* ── Shared Header ── */}
      <Header />

      <main className="flex-1 pt-20 lg:pt-24">
        {/* Page Header */}
        <div className="flex items-center gap-4 px-4 pt-6 pb-4 border-b border-[#2D3748]">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-xl bg-[#1A1F28] border border-[#2D3748] hover:border-[#00d98e] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-semibold">Payment QR Codes</h1>
            <p className="text-sm text-[#8B92A4]">Scan to make deposits</p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-6">
          {/* Toggle Tabs */}
          <div className="bg-[#1A1F28] rounded-full p-1 flex mb-6 max-w-sm mx-auto">
            {["upi", "token"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2 rounded-full text-sm transition ${activeTab === tab ? "bg-[#00d98e] text-black font-semibold" : "text-gray-400"}`}
              >
                {tab === "upi" ? "INR" : "USDT"}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin h-12 w-12 border-b-2 border-[#00d98e] rounded-full" />
            </div>
          ) : selectedQr ? (
            <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6">
              {/* QR Card */}
              <div className="w-full max-w-md mx-auto lg:max-w-full rounded-2xl border border-[#2D3748] bg-gradient-to-b from-[#0F1720] to-[#111827] p-6 shadow-xl">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-semibold">
                    {activeTab === "upi" ? "INR Deposit" : "USDT Deposit"}
                  </h3>
                  <button
                    onClick={refreshQrCode}
                    className="flex items-center gap-2 px-3 py-1.5 bg-[#00d98e] text-black text-sm rounded-lg"
                  >
                    <RefreshCw className="h-4 w-4" /> Refresh
                  </button>
                </div>
                <div className="bg-white rounded-2xl p-6 mb-6 flex justify-center items-center">
                  <QRCodeCanvas
                    value={getQrValue()}
                    size={170}
                    level="H"
                    includeMargin={true}
                  />
                </div>
                <div className="space-y-3 bg-[#1A1F28] rounded-lg p-4 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-[#8B92A4]">
                      {activeTab === "upi" ? "UPI ID" : "Wallet Address"}
                    </span>
                    <span className="text-sm break-all max-w-[60%]">
                      {selectedQr.address}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-[#8B92A4]">Created</span>
                    <span className="text-sm">
                      {formatDateTime(selectedQr.createdAt)}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() =>
                    navigator.clipboard
                      .writeText(selectedQr.address)
                      .then(() => alert("Copied!"))
                  }
                  className="w-full mb-6 px-4 py-2 border border-[#2D3748] bg-[#1A1F28] text-sm rounded-lg hover:border-[#00d98e] transition"
                >
                  Copy {activeTab === "upi" ? "UPI ID" : "Wallet Address"}
                </button>
                <DepositFlow
                  key={activeTab}
                  selectedQr={selectedQr}
                  walletType={activeTab === "upi" ? "INR" : "USDT"}
                />
              </div>

              {/* List */}
              <div className="rounded-2xl border border-[#2D3748] bg-[#181D26] p-6">
                <h3 className="text-lg font-semibold mb-4">
                  All {activeTab === "upi" ? "UPI" : "USDT"} Addresses
                </h3>
                {currentQrCodes.map((qr, index) => (
                  <div
                    key={qr._id}
                    onClick={() => setSelectedQr(qr)}
                    className={`p-3 mb-3 rounded-lg cursor-pointer transition ${selectedQr?._id === qr._id ? "bg-[#00d98e]/20 border border-[#00d98e]" : "bg-[#1A1F28]"}`}
                  >
                    <p className="text-sm">
                      {activeTab === "upi" ? "UPI" : "USDT"} #{index + 1}
                    </p>
                    <p className="text-xs text-[#8B92A4] truncate">
                      {qr.address}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-20 text-[#8B92A4]">
              No QR codes available
            </div>
          )}
        </div>
      </main>

      {/* ── Shared Footer ── */}
      <Footer />
    </div>
  );
};

export default QRCodeDisplay;
