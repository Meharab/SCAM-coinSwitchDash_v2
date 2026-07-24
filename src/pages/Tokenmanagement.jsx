import { useState } from "react";
import AdminLayout from "../components/Adminlayout";
import { Coins, TrendingUp, TrendingDown, Save } from "lucide-react";

const TokenManagement = () => {
    const [tokenValue, setTokenValue] = useState("45.20");
    const [saved, setSaved] = useState(false);

    const handleSave = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    const priceHistory = [
        { date: "Feb 7", value: "₹45.20", change: "+0.8%" },
        { date: "Feb 6", value: "₹44.85", change: "-1.2%" },
        { date: "Feb 5", value: "₹45.40", change: "+2.1%" },
        { date: "Feb 4", value: "₹44.47", change: "+0.5%" },
        { date: "Feb 3", value: "₹44.25", change: "-0.3%" },
        { date: "Feb 2", value: "₹44.38", change: "+1.8%" },
        { date: "Feb 1", value: "₹43.60", change: "+3.2%" },
    ];

    return (
        <AdminLayout title="Token Management" subtitle="Set and manage token value">
            <div style={{ display: 'grid', gridTemplateColumns: window.innerWidth >= 1024 ? 'repeat(2, 1fr)' : '1fr', gap: '1.5rem' }}>
                {/* Set Token Value */}
                <div style={{ borderRadius: '0.75rem', border: '1px solid #2d3542', backgroundColor: '#181d26', padding: '1.5rem', animation: 'slideIn 0.3s ease-out' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                        <div
                            style={{
                                display: 'flex',
                                height: '40px',
                                width: '40px',
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderRadius: '0.5rem',
                                backgroundColor: 'rgba(0, 217, 142, 0.1)',
                                color: '#00d98e',
                            }}
                        >
                            <Coins style={{ height: '20px', width: '20px' }} />
                        </div>
                        <div>
                            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1rem', fontWeight: 600, color: '#e4e8ee' }}>
                                Set Token Value
                            </h3>
                            <p style={{ fontSize: '0.75rem', color: '#8b92a5' }}>
                                This value is reflected in all deposit & sell screens
                            </p>
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div>
                            <label style={{ marginBottom: '0.5rem', display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#e4e8ee' }}>
                                Token Value (₹)
                            </label>
                            <div style={{ position: 'relative' }}>
                                <span
                                    style={{
                                        position: 'absolute',
                                        left: '1rem',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        fontSize: '1.125rem',
                                        fontWeight: 700,
                                        color: '#00d98e',
                                    }}
                                >
                                    ₹
                                </span>
                                <input
                                    type="number"
                                    value={tokenValue}
                                    onChange={(e) => setTokenValue(e.target.value)}
                                    style={{
                                        height: '56px',
                                        width: '100%',
                                        borderRadius: '0.75rem',
                                        border: '1px solid #2d3542',
                                        backgroundColor: '#1a1f28',
                                        paddingLeft: '2.5rem',
                                        paddingRight: '1rem',
                                        fontSize: '1.5rem',
                                        fontFamily: "'Space Grotesk', sans-serif",
                                        fontWeight: 700,
                                        color: '#e4e8ee',
                                        outline: 'none',
                                        transition: 'all 0.2s',
                                    }}
                                    className="token-input"
                                    step="0.01"
                                />
                            </div>
                        </div>

                        <button
                            onClick={handleSave}
                            style={{
                                display: 'flex',
                                width: '100%',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.5rem',
                                borderRadius: '0.75rem',
                                padding: '0.75rem',
                                fontSize: '0.875rem',
                                fontWeight: 600,
                                backgroundColor: saved ? '#00d98e' : '#00d98e',
                                color: '#0f1419',
                                border: 'none',
                                cursor: 'pointer',
                                transition: 'all 0.3s',
                            }}
                            className="save-btn"
                        >
                            <Save style={{ height: '1rem', width: '1rem' }} />
                            {saved ? "Saved Successfully!" : "Update Token Value"}
                        </button>
                    </div>

                    {/* Current value display */}
                    <div style={{ marginTop: '1.5rem', borderRadius: '0.5rem', backgroundColor: '#1a1f28', padding: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <span style={{ fontSize: '0.875rem', color: '#8b92a5' }}>Current Live Value</span>
                            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.25rem', fontWeight: 700, color: '#00d98e' }}>
                                ₹{tokenValue}
                            </span>
                        </div>
                        <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                            <TrendingUp style={{ height: '12px', width: '12px', color: '#00d98e' }} />
                            <span style={{ fontSize: '0.75rem', color: '#00d98e' }}>+0.8% from yesterday</span>
                        </div>
                    </div>
                </div>

                {/* Price History */}
                <div style={{ borderRadius: '0.75rem', border: '1px solid #2d3542', backgroundColor: '#181d26', padding: '1.5rem', animation: 'slideIn 0.3s ease-out' }}>
                    <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1rem', fontWeight: 600, color: '#e4e8ee', marginBottom: '0.25rem' }}>
                        Price History
                    </h3>
                    <p style={{ fontSize: '0.75rem', color: '#8b92a5', marginBottom: '1.5rem' }}>Last 7 days</p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {priceHistory.map((entry) => (
                            <div
                                key={entry.date}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    borderRadius: '0.5rem',
                                    backgroundColor: '#1a1f28',
                                    padding: '0.875rem',
                                    transition: 'background-color 0.2s',
                                }}
                                className="history-item"
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <div
                                        style={{
                                            display: 'flex',
                                            height: '32px',
                                            width: '32px',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            borderRadius: '0.375rem',
                                            backgroundColor: '#181d26',
                                            fontSize: '0.75rem',
                                            fontWeight: 500,
                                            color: '#8b92a5',
                                        }}
                                    >
                                        {entry.date.split(" ")[1]}
                                    </div>
                                    <div>
                                        <p style={{ fontSize: '0.875rem', fontWeight: 500, color: '#e4e8ee' }}>{entry.date}</p>
                                        <p style={{ fontSize: '0.75rem', color: '#8b92a5' }}>Token Value Update</p>
                                    </div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <p style={{ fontSize: '0.875rem', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, color: '#e4e8ee' }}>
                                        {entry.value}
                                    </p>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.25rem' }}>
                                        {entry.change.startsWith("+") ? (
                                            <TrendingUp style={{ height: '12px', width: '12px', color: '#00d98e' }} />
                                        ) : (
                                            <TrendingDown style={{ height: '12px', width: '12px', color: '#ef4444' }} />
                                        )}
                                        <span
                                            style={{
                                                fontSize: '0.75rem',
                                                fontWeight: 500,
                                                color: entry.change.startsWith("+") ? '#00d98e' : '#ef4444',
                                            }}
                                        >
                                            {entry.change}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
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
        .token-input:focus {
          border-color: #00d98e;
          box-shadow: 0 0 0 1px #00d98e;
        }
        .save-btn:hover {
          opacity: 0.9;
        }
        .history-item:hover {
          background-color: #252c38;
        }
      `}</style>
        </AdminLayout>
    );
};

export default TokenManagement;