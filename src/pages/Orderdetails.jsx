import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ShieldCheck, QrCode, Upload, Info, CheckCircle } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { getQrCodesKyc, uploadImage, requestBuyOrder } from "../api/auth";
import { Header, Footer } from "../components/Sharedlayout";

const OrderDetail = () => {
    const navigate = useNavigate();
    const { id } = useParams(); // Yeh wahi order_id hai (_id)
    const { state } = useLocation();
    const order = state?.order; // P2P page se pass kiya hua data

    // --- State Management ---
    const [hash, setHash] = useState("");
    const [imagePreview, setImagePreview] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [qrData, setQrData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [imageLoading, setImageLoading] = useState(false);

    // --- Fetch QR Code (Same logic as KYC) ---
    const fetchQrCode = async () => {
        try {
            const res = await getQrCodesKyc();
            const data = res?.data?.data;
            if (data) {
                setQrData(Array.isArray(data) ? data[0] : data);
            }
        } catch (err) {
            console.error("QR fetch error", err);
        }
    };

    useEffect(() => {
        fetchQrCode();
    }, []);

    // --- Handle Image Upload (Same logic as KYC) ---
    const handleImageUpload = async (file) => {
        try {
            setImageLoading(true);
            const formData = new FormData();
            formData.append("file", file);

            const res = await uploadImage(formData);
            const url = res?.data?.data?.imageUrl;

            setImageUrl(url);
            setImagePreview(url);
        } catch (err) {
            console.error("Image upload failed", err);
            alert("Image upload failed. Try again.");
        } finally {
            setImageLoading(false);
        }
    };

    // --- Final Submission Logic ---
    const handleSubmit = async () => {
        if (!hash || !imageUrl) {
            return alert("Please enter Transaction Hash and upload Payment Screenshot");
        }

        try {
            setLoading(true);
            const payload = {
                orderId: id, // Route params se li gayi _id
                hash: hash,
                image: imageUrl
            };

            const res = await requestBuyOrder(payload);
            if (!res.data.error) {
                alert("Buy Request Submitted Successfully!");
                navigate("/wallet"); // Ya jahan aap bhejna chahein
            } else {
                alert(res.data.message || "Something went wrong");
            }
        } catch (err) {
            console.error("Submission error", err);
            alert("Failed to submit request.");
        } finally {
            setLoading(false);
        }
    };

    if (!order) return <div className="text-center p-10">Order data not found!</div>;

    return (
        <div className="min-h-screen bg-[hsl(218,50%,8%)] text-white flex flex-col">
            <Header />

            <main className="flex-1 pt-24 pb-12 px-4 max-w-5xl mx-auto w-full">
                {/* Header */}
                <div className="flex items-center gap-4 mb-8">
                    <button onClick={() => navigate(-1)} className="p-2.5 rounded-xl bg-[hsl(218,45%,12%)] border border-[hsl(218,30%,22%)]">
                        <ArrowLeft className="w-5 h-5 text-gray-400" />
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold">Confirm Purchase</h1>
                        <p className="text-sm text-gray-500">Order ID: #{id.slice(-8)}</p>
                    </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                    
                    {/* Left: QR Code & Instructions */}
                    <div className="space-y-6">
                        <div className="bg-[hsl(218,45%,12%)] border border-[hsl(218,30%,22%)] rounded-2xl p-6 shadow-xl text-center">
                            <div className="flex items-center gap-3 mb-6 justify-center">
                                <QrCode className="text-[#00d4aa] w-6 h-6" />
                                <h2 className="text-lg font-semibold">Scan to Pay</h2>
                            </div>

                            {qrData ? (
                                <div className="flex flex-col items-center">
                                    <div className="p-4 bg-white rounded-2xl mb-6 shadow-inner">
                                        <QRCodeSVG value={qrData.address || ""} size={180} level="H" />
                                    </div>
                                    <div className="w-full bg-black/20 p-4 rounded-xl border border-white/5 text-left mb-4">
                                        <p className="text-[10px] uppercase text-gray-500 mb-1">UPI ID / Address</p>
                                        <p className="text-sm font-mono break-all text-[#00d4aa]">{qrData.address}</p>
                                    </div>
                                    <div className="bg-yellow-500/10 border border-yellow-500/20 p-3 rounded-xl flex gap-2 text-xs text-yellow-500 text-left">
                                        <Info size={16} className="shrink-0" />
                                        <p>Please pay exactly <b>₹{order.price}</b> to the above address to receive <b>{order.amount} {order.walletType}</b>.</p>
                                    </div>
                                </div>
                            ) : (
                                <p className="text-gray-500 animate-pulse">Loading QR Code...</p>
                            )}
                        </div>
                    </div>

                    {/* Right: Upload & Form */}
                    <div className="bg-[hsl(218,45%,12%)] border border-[hsl(218,30%,22%)] rounded-2xl p-8 shadow-2xl">
                        <h3 className="text-xl font-bold mb-6">Payment Details</h3>
                        
                        <div className="space-y-6">
                            {/* Transaction Hash */}
                            <div>
                                <label className="text-sm text-gray-400 block mb-2">Transaction Hash / Ref No.</label>
                                <input
                                    type="text"
                                    value={hash}
                                    onChange={(e) => setHash(e.target.value)}
                                    placeholder="Enter 12-digit UPI Ref ID"
                                    className="w-full bg-black/20 border border-[hsl(218,30%,22%)] text-white px-4 py-4 rounded-xl focus:border-[#00d4aa] outline-none"
                                />
                            </div>

                            {/* Image Upload Field */}
                            <div>
                                <label className="text-sm text-gray-400 block mb-2">Payment Screenshot</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleImageUpload(e.target.files[0])}
                                    className="text-sm text-gray-400 block w-full file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-[hsl(218,30%,22%)] file:text-white"
                                />
                                {imageLoading && <p className="text-xs text-[#00d4aa] mt-2 animate-pulse">Uploading...</p>}
                                
                                {imagePreview && (
                                    <div className="mt-4 relative group">
                                        <img src={imagePreview} alt="Preview" className="w-full h-48 object-cover rounded-xl border border-[hsl(218,30%,22%)]" />
                                        <div className="absolute top-2 right-2 bg-[#00d4aa] p-1 rounded-full"><CheckCircle size={14} className="text-black" /></div>
                                    </div>
                                )}
                            </div>

                            {/* Submit Button */}
                            <button
                                onClick={handleSubmit}
                                disabled={loading || imageLoading}
                                className="w-full bg-[#00d4aa] hover:bg-[#00b38f] text-black font-black py-4 rounded-xl shadow-lg transition-all active:scale-[0.98] disabled:opacity-50 mt-4"
                            >
                                {loading ? "SUBMITTING..." : "CONFIRM PURCHASE"}
                            </button>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default OrderDetail;