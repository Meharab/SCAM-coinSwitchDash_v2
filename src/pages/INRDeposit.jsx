import { useState, useEffect } from "react";
import {
  ArrowLeft,
  Copy,
  Plus,
  Trash2,
  Upload,
  CheckCircle,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  createUpi,
  getUpi,
  deleteUpi,
  getQrCodesUpi,
  createDeposit,
} from "../api/auth";
import { QRCodeCanvas } from "qrcode.react";

const INRDeposit = () => {
  const navigate = useNavigate();

  const [step, setStep] = useState("order");
  const [amount, setAmount] = useState("");
  const [utrNumber, setUtrNumber] = useState("");
  const [screenshot, setScreenshot] = useState(null);
  const [screenshotBase64, setScreenshotBase64] = useState("");

  const [qrCodes, setQrCodes] = useState([]);
  const [selectedQrCode, setSelectedQrCode] = useState(null);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchQrCodes();
  }, []);

  const fetchQrCodes = async () => {
    try {
      const res = await getQrCodesUpi();
      if (!res.data.error && res.data.data?.length) {
        setQrCodes(res.data.data);
        const random =
          res.data.data[Math.floor(Math.random() * res.data.data.length)];
        setSelectedQrCode(random);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const refreshQrCode = () => {
    if (qrCodes.length > 0) {
      const random = qrCodes[Math.floor(Math.random() * qrCodes.length)];
      setSelectedQrCode(random);
    }
  };

  const getQrValue = () => {
    if (!selectedQrCode) return "";
    return `upi://pay?pa=${selectedQrCode.address}&pn=Deposit&am=${amount}&cu=INR`;
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setScreenshot(file);

    const reader = new FileReader();
    reader.onloadend = () => {
      setScreenshotBase64(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async () => {
    if (!utrNumber || !screenshot || !amount) return;

    setLoading(true);
    try {
      const res = await createDeposit({
        amount: Number(amount),
        qrCodeId: selectedQrCode._id,
        image: screenshotBase64,
        hash: utrNumber, // 🔥 UTR sent as hash
        walletType: "INR",
      });

      if (!res.data.error) {
        setStep("success");
      }
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0b1220] to-[#0f172a] text-white">
      {/* Header */}
      <div className="flex items-center gap-3 p-4">
        <button onClick={() => navigate(-1)}>
          <ArrowLeft />
        </button>
        <h1 className="text-lg font-semibold">Deposit</h1>
      </div>

      <div className="max-w-md mx-auto px-4 pb-20">
        {step === "success" ? (
          <div className="text-center mt-20">
            <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
            <h2 className="text-xl font-bold mb-2">
              Deposit Submitted Successfully
            </h2>
            <button
              onClick={() => navigate("/wallet")}
              className="mt-6 w-full bg-green-400 text-black py-3 rounded-xl font-semibold"
            >
              Go to Wallet
            </button>
          </div>
        ) : (
          <>
            {/* ORDER STEP */}
            {step === "order" && (
              <>
                <div className="mb-6">
                  <label className="text-sm text-gray-400">Enter Amount</label>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full mt-2 bg-[#1e293b] rounded-xl px-4 py-3 text-lg outline-none"
                    placeholder="₹ 0"
                  />
                </div>

                <button
                  onClick={() => setStep("payment")}
                  disabled={!amount}
                  className="w-full bg-green-400 text-black py-3 rounded-xl font-semibold disabled:opacity-40"
                >
                  Continue
                </button>
              </>
            )}

            {/* PAYMENT STEP */}
            {step === "payment" && selectedQrCode && (
              <>
                <div className="bg-[#111827] p-5 rounded-2xl shadow-xl mb-6">
                  <p className="text-center text-gray-400 text-sm">
                    Scan & Pay
                  </p>

                  <div className="bg-white p-5 rounded-2xl flex justify-center my-4">
                    <QRCodeCanvas
                      value={getQrValue()}
                      size={180}
                      level="H"
                      includeMargin
                    />
                  </div>

                  <button
                    onClick={refreshQrCode}
                    className="flex items-center justify-center gap-2 w-full text-sm bg-[#1e293b] py-2 rounded-lg"
                  >
                    <RefreshCw size={16} />
                    Refresh QR
                  </button>

                  <div className="mt-4 text-sm text-gray-300 break-all">
                    {selectedQrCode.address}
                  </div>
                </div>

                <button
                  onClick={() => setStep("submit")}
                  className="w-full bg-green-400 text-black py-3 rounded-xl font-semibold"
                >
                  I Have Paid
                </button>
              </>
            )}

            {/* SUBMIT STEP */}
            {step === "submit" && (
              <>
                <div className="mb-4">
                  <label className="text-sm text-gray-400">
                    UTR / Transaction ID
                  </label>
                  <input
                    value={utrNumber}
                    onChange={(e) => setUtrNumber(e.target.value)}
                    className="w-full mt-2 bg-[#1e293b] rounded-xl px-4 py-3 outline-none"
                    placeholder="Enter UTR"
                  />
                </div>

                <div className="mb-6">
                  <label className="text-sm text-gray-400">
                    Upload Screenshot
                  </label>

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="mt-2"
                  />
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={!utrNumber || !screenshot || loading}
                  className="w-full bg-green-400 text-black py-3 rounded-xl font-semibold disabled:opacity-40"
                >
                  {loading ? "Submitting..." : "Submit Deposit"}
                </button>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default INRDeposit;
