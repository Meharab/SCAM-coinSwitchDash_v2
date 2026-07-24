import { useEffect, useState } from "react";
import { ArrowLeft, ShieldCheck, Info, QrCode } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { getKyc, createOrUpdateKyc, uploadImage, getQrCodesKyc } from "../api/auth";
import { Header, Footer } from "../components/Sharedlayout";

const KycPage = () => {
    const navigate = useNavigate();

    // --- State Management ---
    const [name, setName] = useState("");
    const [amount, setAmount] = useState("");
    const [hash, setHash] = useState("");

    // Previews for UI display
    const [frontPreview, setFrontPreview] = useState("");
    const [backPreview, setBackPreview] = useState("");
    const [imagePreview, setImagePreview] = useState("");

    // Actual URLs to be sent to backend
    const [frontUrl, setFrontUrl] = useState("");
    const [backUrl, setBackUrl] = useState("");
    const [imageUrl, setImageUrl] = useState("");

    const [kycStatus, setKycStatus] = useState(null);
    const [loading, setLoading] = useState(false);
    const [imageLoading, setImageLoading] = useState({ front: false, back: false, image: false });

    const [qrData, setQrData] = useState(null);

    // Logic: Agar data nahi hai ya reject ho gaya hai, tabhi edit karne do
    const isEditable = !kycStatus || kycStatus === "rejected";

    // --- Data Fetching (Prefill Logic) ---
    const fetchKyc = async () => {
        try {
            const res = await getKyc();
            const data = res?.data?.data;
            if (data) {
                // Yahan sara data prefill ho raha hai
                setName(data.name || "");
                setAmount(data.amount || "");
                setHash(data.hash || "");

                // Dono sets update kar rahe hain taaki image dikhe bhi aur submit bhi ho sake
                setFrontPreview(data.front || "");
                setFrontUrl(data.front || "");

                setBackPreview(data.back || "");
                setBackUrl(data.back || "");

                setImagePreview(data.image || "");
                setImageUrl(data.image || "");

                setKycStatus(data.status);
            }
        } catch (err) {
            console.error("KYC fetch error", err);
        }
    };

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
        fetchKyc();
        fetchQrCode();
    }, []);

    // --- Handlers ---
    const handleImageUpload = async (file, type) => {
        try {
            setImageLoading((prev) => ({ ...prev, [type]: true }));

            const formData = new FormData();
            formData.append("file", file);

            const res = await uploadImage(formData);
            const url = res?.data?.data?.imageUrl;

            // Logic to update correct state based on type
            if (type === "front") {
                setFrontUrl(url);
                setFrontPreview(url);
            } else if (type === "back") {
                setBackUrl(url);
                setBackPreview(url);
            } else if (type === "image") {
                setImageUrl(url);
                setImagePreview(url);
            }
        } catch (err) {
            console.error("Image upload failed", err);
        } finally {
            setImageLoading((prev) => ({ ...prev, [type]: false }));
        }
    };

    const handleSubmit = async () => {
        try {
            setLoading(true);
            const payload = {
                name,
                front: frontUrl,
                back: backUrl,
                amount,
                hash,
                image: imageUrl,
            };

            await createOrUpdateKyc(payload);
            alert("KYC Submitted Successfully!");
            fetchKyc(); // Refresh data to lock fields
        } catch (err) {
            console.error("Submission error", err);
            alert("Failed to submit KYC. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const getStatusStyle = () => {
        if (!kycStatus) return "text-gray-400";
        if (kycStatus === "approved") return "bg-green-500/10 text-green-400 border-green-500/30";
        if (kycStatus === "rejected") return "bg-red-500/10 text-red-400 border-red-500/30";
        return "bg-yellow-500/10 text-yellow-400 border-yellow-500/30";
    };

    const anyImageLoading = Object.values(imageLoading).some(Boolean);

    // --- Reusable Component ---
    const ImageUploadField = ({ label, type, preview }) => (
        <div className="mb-4">
            <label className="text-gray-300 text-sm font-medium">{label}</label>
            {isEditable && (
                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) handleImageUpload(file, type);
                    }}
                    className="mt-2 text-sm text-gray-400 block w-full file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[hsl(218,30%,22%)] file:text-white hover:file:bg-[hsl(218,30%,30%)]"
                />
            )}
            {imageLoading[type] && (
                <p className="text-xs text-[#00d4aa] mt-2 animate-pulse">Uploading to server...</p>
            )}
            {preview && (
                <div className="relative mt-3 group">
                    <img
                        src={preview}
                        alt={label}
                        className="w-full h-44 object-cover rounded-xl border border-[hsl(218,30%,22%)] shadow-lg"
                    />
                    {!isEditable && (
                        <div className="absolute inset-0 bg-black/40 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="text-xs bg-black/60 px-2 py-1 rounded">Locked</span>
                        </div>
                    )}
                </div>
            )}
        </div>
    );

    return (
        <div className="min-h-screen bg-[hsl(218,50%,8%)] text-white flex flex-col font-sans">
            <Header />

            <main className="flex-1 pt-24 pb-12 px-4 max-w-7xl mx-auto w-full">
                {/* Header Section */}
                <div className="flex items-center gap-4 mb-8">
                    <button
                        onClick={() => navigate(-1)}
                        className="p-2.5 rounded-xl bg-[hsl(218,45%,12%)] border border-[hsl(218,30%,22%)] hover:border-[#00d4aa] transition-all group"
                    >
                        <ArrowLeft className="w-5 h-5 text-gray-400 group-hover:text-white" />
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold text-white tracking-tight">Identity Verification</h1>
                        <p className="text-sm text-gray-500">Complete your KYC to unlock all features</p>
                    </div>
                </div>

                <div className="grid lg:grid-cols-12 gap-8">
                    {/* Left Column: Guidelines & QR */}
                    <div className="lg:col-span-5 space-y-6">
                        <div className="bg-[hsl(218,45%,12%)] border border-[hsl(218,30%,22%)] rounded-2xl p-6 shadow-xl">
                            <div className="flex items-center gap-3 mb-4">
                                <ShieldCheck className="text-[#00d4aa] w-6 h-6" />
                                <h2 className="text-lg font-semibold">Verification Benefits</h2>
                            </div>
                            <ul className="grid grid-cols-1 gap-3 text-sm text-gray-400">
                                <li className="flex items-start gap-2">
                                    <span className="text-[#00d4aa]">•</span> Secure high-volume transactions
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-[#00d4aa]">•</span> Instant wallet withdrawals
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-[#00d4aa]">•</span> Exclusive merchant badge
                                </li>
                            </ul>
                        </div>

                        {qrData && (
                            <div className="bg-[hsl(218,45%,12%)] border border-[hsl(218,30%,22%)] rounded-2xl p-6 shadow-xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-4 opacity-10">
                                    <QrCode size={80} />
                                </div>
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-2 bg-[#00d4aa]/10 rounded-lg">
                                        <QrCode className="text-[#00d4aa] w-5 h-5" />
                                    </div>
                                    <h2 className="text-lg font-semibold">KYC Fee Payment</h2>
                                </div>

                                <div className="flex flex-col items-center">
                                    <div className="p-4 bg-white rounded-2xl mb-6 shadow-inner">
                                        <QRCodeSVG value={qrData.address || ""} size={160} level="H" />
                                    </div>

                                    <div className="w-full space-y-3">
                                        <div className="bg-black/20 p-3 rounded-xl border border-white/5">
                                            <p className="text-[10px] uppercase tracking-widest text-gray-500 mb-1">Network Address</p>
                                            <p className="text-sm font-mono break-all text-gray-200">{qrData.address}</p>
                                        </div>
                                        {qrData.amount && (
                                            <div className="bg-black/20 p-3 rounded-xl border border-white/5 flex justify-between items-center">
                                                <p className="text-[10px] uppercase tracking-widest text-gray-500">Required Amount</p>
                                                <p className="text-sm font-bold text-[#00d4aa]">{qrData.amount}</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Column: Form */}
                    <div className="lg:col-span-7">
                        <div className="bg-[hsl(218,45%,12%)] border border-[hsl(218,30%,22%)] rounded-2xl p-8 shadow-2xl">
                            {/* Status Header */}
                            <div className="flex justify-between items-center mb-8">
                                <h3 className="text-xl font-bold">Submission Form</h3>
                                {kycStatus && (
                                    <span className={`px-4 py-1.5 rounded-full text-xs font-bold border ${getStatusStyle()}`}>
                                        {kycStatus.toUpperCase()}
                                    </span>
                                )}
                            </div>

                            {!isEditable && (
                                <div className="mb-8 flex gap-3 items-center bg-blue-500/10 border border-blue-500/20 p-4 rounded-xl text-blue-200 text-sm">
                                    <Info className="shrink-0 w-5 h-5" />
                                    <p>Your application is being processed. Edits are disabled during review.</p>
                                </div>
                            )}

                            <div className="space-y-6">
                                {/* Text Inputs */}
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="text-sm text-gray-400 block mb-2">Full Name</label>
                                        <input
                                            type="text"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            disabled={!isEditable}
                                            placeholder="John Doe"
                                            className="w-full bg-black/20 border border-[hsl(218,30%,22%)] text-white px-4 py-3 rounded-xl focus:border-[#00d4aa] outline-none transition-all disabled:opacity-50"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-sm text-gray-400 block mb-2">Payment Amount</label>
                                        <input
                                            type="text"
                                            value={amount}
                                            onChange={(e) => setAmount(e.target.value)}
                                            disabled={!isEditable}
                                            placeholder="0.00"
                                            className="w-full bg-black/20 border border-[hsl(218,30%,22%)] text-white px-4 py-3 rounded-xl focus:border-[#00d4aa] outline-none transition-all disabled:opacity-50"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="text-sm text-gray-400 block mb-2">Transaction Hash</label>
                                    <input
                                        type="text"
                                        value={hash}
                                        onChange={(e) => setHash(e.target.value)}
                                        disabled={!isEditable}
                                        placeholder="Enter transaction ID"
                                        className="w-full bg-black/20 border border-[hsl(218,30%,22%)] text-white px-4 py-3 rounded-xl focus:border-[#00d4aa] outline-none transition-all font-mono text-sm disabled:opacity-50"
                                    />
                                </div>

                                {/* Image Sections */}
                                <div className="grid md:grid-cols-2 gap-6">
                                    <ImageUploadField label="Front ID View" type="front" preview={frontPreview} />
                                    <ImageUploadField label="Back ID View" type="back" preview={backPreview} />
                                </div>

                                <ImageUploadField label="Payment Confirmation Screenshot" type="image" preview={imagePreview} />

                                {/* Action Button */}
                                {isEditable && (
                                    <button
                                        onClick={handleSubmit}
                                        disabled={loading || anyImageLoading}
                                        className="w-full bg-[#00d4aa] hover:bg-[#00b38f] text-black font-black py-4 rounded-xl shadow-lg shadow-[#00d4aa]/20 transition-all transform active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                                    >
                                        {loading ? "PROCESSING..." : "SUBMIT VERIFICATION"}
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default KycPage;