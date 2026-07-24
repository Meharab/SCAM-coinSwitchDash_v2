import { useState } from "react";
import AdminLayout from "../components/Adminlayout";
import StatusBadge from "../components/Statusbadge";
import { Plus, QrCode, ToggleLeft, ToggleRight, Trash2, RefreshCw } from "lucide-react";

const initialQRCodes = [
    { id: "QR-001", label: "Primary UPI", upiId: "admin@upi", status: "active", createdAt: "2026-01-15", scans: 1234 },
    { id: "QR-002", label: "Secondary UPI", upiId: "admin2@upi", status: "active", createdAt: "2026-01-20", scans: 876 },
    { id: "QR-003", label: "Business Account", upiId: "business@upi", status: "disabled", createdAt: "2026-01-25", scans: 543 },
    { id: "QR-004", label: "Backup UPI", upiId: "backup@upi", status: "active", createdAt: "2026-02-01", scans: 321 },
];

const QRCodeManagement = () => {
    const [qrCodes, setQrCodes] = useState(initialQRCodes);
    const [showAdd, setShowAdd] = useState(false);
    const [newLabel, setNewLabel] = useState("");
    const [newUpiId, setNewUpiId] = useState("");

    const toggleStatus = (id) => {
        setQrCodes((prev) =>
            prev.map((qr) =>
                qr.id === id
                    ? { ...qr, status: qr.status === "active" ? "disabled" : "active" }
                    : qr
            )
        );
    };

    const deleteQR = (id) => {
        setQrCodes((prev) => prev.filter((qr) => qr.id !== id));
    };

    const addQR = () => {
        if (!newLabel || !newUpiId) return;
        const newQR = {
            id: `QR-${String(qrCodes.length + 1).padStart(3, "0")}`,
            label: newLabel,
            upiId: newUpiId,
            status: "active",
            createdAt: "2026-02-07",
            scans: 0,
        };
        setQrCodes((prev) => [...prev, newQR]);
        setNewLabel("");
        setNewUpiId("");
        setShowAdd(false);
    };

    const activeCount = qrCodes.filter((qr) => qr.status === "active").length;

    return (
        <AdminLayout title="QR Code Management" subtitle="Manage payment QR codes for deposits">
            {/* Stats */}
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '1rem',
                    marginBottom: '1.5rem',
                    animation: 'slideIn 0.3s ease-out',
                }}
            >
                <div style={{ borderRadius: '0.75rem', border: '1px solid #2d3542', backgroundColor: '#181d26', padding: '1rem' }}>
                    <p style={{ fontSize: '0.75rem', color: '#8b92a5' }}>Total QR Codes</p>
                    <p style={{ marginTop: '0.25rem', fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.5rem', fontWeight: 700, color: '#e4e8ee' }}>
                        {qrCodes.length}
                    </p>
                </div>
                <div style={{ borderRadius: '0.75rem', border: '1px solid #2d3542', backgroundColor: '#181d26', padding: '1rem' }}>
                    <p style={{ fontSize: '0.75rem', color: '#8b92a5' }}>Active QR Codes</p>
                    <p style={{ marginTop: '0.25rem', fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.5rem', fontWeight: 700, color: '#00d98e' }}>
                        {activeCount}
                    </p>
                </div>
                <div style={{ borderRadius: '0.75rem', border: '1px solid #2d3542', backgroundColor: '#181d26', padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <RefreshCw style={{ height: '20px', width: '20px', color: '#00d98e' }} />
                    <div>
                        <p style={{ fontSize: '0.75rem', color: '#8b92a5' }}>Display Mode</p>
                        <p style={{ fontSize: '0.875rem', fontWeight: 500, color: '#e4e8ee' }}>Random on Refresh</p>
                    </div>
                </div>
            </div>

            {/* Add Button */}
            <div style={{ marginBottom: '1.5rem', animation: 'slideIn 0.3s ease-out' }}>
                <button
                    onClick={() => setShowAdd(!showAdd)}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        borderRadius: '0.75rem',
                        backgroundColor: '#00d98e',
                        padding: '0.625rem 1.25rem',
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        color: '#0f1419',
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'opacity 0.2s',
                    }}
                    className="add-btn"
                >
                    <Plus style={{ height: '1rem', width: '1rem' }} />
                    Add New QR Code
                </button>
            </div>

            {/* Add Form */}
            {showAdd && (
                <div
                    style={{
                        marginBottom: '1.5rem',
                        borderRadius: '0.75rem',
                        border: '1px solid rgba(0, 217, 142, 0.3)',
                        backgroundColor: '#181d26',
                        padding: '1.25rem',
                        animation: 'slideIn 0.3s ease-out',
                    }}
                >
                    <h3 style={{ marginBottom: '1rem', fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.875rem', fontWeight: 600, color: '#e4e8ee' }}>
                        Add New QR Code
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: window.innerWidth >= 640 ? 'repeat(2, 1fr)' : '1fr', gap: '1rem' }}>
                        <div>
                            <label style={{ marginBottom: '0.375rem', display: 'block', fontSize: '0.75rem', fontWeight: 500, color: '#8b92a5' }}>
                                Label
                            </label>
                            <input
                                type="text"
                                value={newLabel}
                                onChange={(e) => setNewLabel(e.target.value)}
                                placeholder="e.g. Primary UPI"
                                style={{
                                    height: '40px',
                                    width: '100%',
                                    borderRadius: '0.5rem',
                                    border: '1px solid #2d3542',
                                    backgroundColor: '#1a1f28',
                                    padding: '0 1rem',
                                    fontSize: '0.875rem',
                                    color: '#e4e8ee',
                                    outline: 'none',
                                }}
                                className="form-input"
                            />
                        </div>
                        <div>
                            <label style={{ marginBottom: '0.375rem', display: 'block', fontSize: '0.75rem', fontWeight: 500, color: '#8b92a5' }}>
                                UPI ID
                            </label>
                            <input
                                type="text"
                                value={newUpiId}
                                onChange={(e) => setNewUpiId(e.target.value)}
                                placeholder="e.g. user@upi"
                                style={{
                                    height: '40px',
                                    width: '100%',
                                    borderRadius: '0.5rem',
                                    border: '1px solid #2d3542',
                                    backgroundColor: '#1a1f28',
                                    padding: '0 1rem',
                                    fontSize: '0.875rem',
                                    color: '#e4e8ee',
                                    outline: 'none',
                                }}
                                className="form-input"
                            />
                        </div>
                    </div>
                    <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
                        <button
                            onClick={addQR}
                            style={{
                                borderRadius: '0.5rem',
                                backgroundColor: '#00d98e',
                                padding: '0.5rem 1rem',
                                fontSize: '0.875rem',
                                fontWeight: 500,
                                color: '#0f1419',
                                border: 'none',
                                cursor: 'pointer',
                                transition: 'opacity 0.2s',
                            }}
                            className="save-btn"
                        >
                            Save QR Code
                        </button>
                        <button
                            onClick={() => setShowAdd(false)}
                            style={{
                                borderRadius: '0.5rem',
                                border: '1px solid #2d3542',
                                backgroundColor: '#181d26',
                                padding: '0.5rem 1rem',
                                fontSize: '0.875rem',
                                color: '#8b92a5',
                                cursor: 'pointer',
                                transition: 'color 0.2s',
                            }}
                            className="cancel-btn"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}

            {/* QR Codes Grid */}
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                    gap: '1rem',
                    animation: 'slideIn 0.3s ease-out',
                }}
            >
                {qrCodes.map((qr) => (
                    <div
                        key={qr.id}
                        style={{
                            borderRadius: '0.75rem',
                            border: qr.status === "active" ? '1px solid rgba(0, 217, 142, 0.2)' : '1px solid #2d3542',
                            backgroundColor: '#181d26',
                            padding: '1.25rem',
                            transition: 'all 0.3s',
                            opacity: qr.status === "active" ? 1 : 0.6,
                        }}
                        className="qr-card"
                    >
                        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <div
                                    style={{
                                        display: 'flex',
                                        height: '40px',
                                        width: '40px',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        borderRadius: '0.5rem',
                                        backgroundColor: qr.status === "active" ? 'rgba(0, 217, 142, 0.1)' : '#252c38',
                                        color: qr.status === "active" ? '#00d98e' : '#8b92a5',
                                    }}
                                >
                                    <QrCode style={{ height: '20px', width: '20px' }} />
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.875rem', fontWeight: 500, color: '#e4e8ee' }}>{qr.label}</p>
                                    <p style={{ fontSize: '0.75rem', color: '#8b92a5' }}>{qr.id}</p>
                                </div>
                            </div>
                            <StatusBadge status={qr.status} />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', borderRadius: '0.5rem', backgroundColor: '#1a1f28', padding: '0.75rem', marginBottom: '1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ fontSize: '0.75rem', color: '#8b92a5' }}>UPI ID</span>
                                <span style={{ fontSize: '0.75rem', fontWeight: 500, color: '#e4e8ee' }}>{qr.upiId}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ fontSize: '0.75rem', color: '#8b92a5' }}>Created</span>
                                <span style={{ fontSize: '0.75rem', color: '#e4e8ee' }}>{qr.createdAt}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ fontSize: '0.75rem', color: '#8b92a5' }}>Total Scans</span>
                                <span style={{ fontSize: '0.75rem', fontWeight: 500, color: '#00d98e' }}>{qr.scans}</span>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button
                                onClick={() => toggleStatus(qr.id)}
                                style={{
                                    flex: 1,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.5rem',
                                    borderRadius: '0.5rem',
                                    padding: '0.5rem',
                                    fontSize: '0.75rem',
                                    fontWeight: 500,
                                    backgroundColor: qr.status === "active" ? 'rgba(255, 168, 0, 0.1)' : 'rgba(0, 217, 142, 0.1)',
                                    color: qr.status === "active" ? '#ffa800' : '#00d98e',
                                    border: 'none',
                                    cursor: 'pointer',
                                    transition: 'background-color 0.2s',
                                }}
                                className={qr.status === "active" ? "toggle-btn-warning" : "toggle-btn-success"}
                            >
                                {qr.status === "active" ? (
                                    <>
                                        <ToggleRight style={{ height: '14px', width: '14px' }} /> Disable
                                    </>
                                ) : (
                                    <>
                                        <ToggleLeft style={{ height: '14px', width: '14px' }} /> Enable
                                    </>
                                )}
                            </button>
                            <button
                                onClick={() => deleteQR(qr.id)}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.5rem',
                                    borderRadius: '0.5rem',
                                    padding: '0.5rem 0.75rem',
                                    fontSize: '0.75rem',
                                    fontWeight: 500,
                                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                                    color: '#ef4444',
                                    border: 'none',
                                    cursor: 'pointer',
                                    transition: 'background-color 0.2s',
                                }}
                                className="delete-btn"
                            >
                                <Trash2 style={{ height: '14px', width: '14px' }} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .add-btn:hover,
        .save-btn:hover {
          opacity: 0.9;
        }
        .cancel-btn:hover {
          color: #e4e8ee;
        }
        .form-input::placeholder {
          color: #8b92a5;
        }
        .form-input:focus {
          border-color: #00d98e;
          box-shadow: 0 0 0 1px #00d98e;
        }
        .qr-card:hover {
          border-color: ${qr => qr.status === "active" ? 'rgba(0, 217, 142, 0.4)' : '#2d3542'} !important;
        }
        .toggle-btn-warning:hover {
          background-color: rgba(255, 168, 0, 0.2) !important;
        }
        .toggle-btn-success:hover {
          background-color: rgba(0, 217, 142, 0.2) !important;
        }
        .delete-btn:hover {
          background-color: rgba(239, 68, 68, 0.2) !important;
        }
      `}</style>
        </AdminLayout>
    );
};

export default QRCodeManagement;