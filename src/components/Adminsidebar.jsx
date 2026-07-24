import { NavLink, useLocation } from "react-router-dom";
import {
    LayoutDashboard,
    ArrowLeftRight,
    Users,
    ShoppingCart,
    Coins,
    QrCode,
    MessageSquare,
    Shield,
    X,
} from "lucide-react";

const navItems = [
    { to: "/admin", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/transactions", icon: ArrowLeftRight, label: "Transactions" },
    { to: "/users", icon: Users, label: "User Management" },
    { to: "/sell-orders", icon: ShoppingCart, label: "Sell Orders" },
    { to: "/tokens", icon: Coins, label: "Token Management" },
    { to: "/qr-codes", icon: QrCode, label: "QR Codes" },
    { to: "/chatbot", icon: MessageSquare, label: "Chatbot" },
];

const AdminSidebar = ({ open, onClose }) => {
    const location = useLocation();

    return (
        <>
            {/* Mobile overlay */}
            {open && (
                <div
                    style={{
                        position: 'fixed',
                        inset: 0,
                        zIndex: 40,
                        backgroundColor: 'rgba(0, 0, 0, 0.6)',
                        backdropFilter: 'blur(4px)',
                        display: window.innerWidth >= 1024 ? 'none' : 'block'
                    }}
                    onClick={onClose}
                />
            )}

            <aside
                style={{
                    position: 'fixed',
                    left: 0,
                    top: 0,
                    zIndex: 50,
                    height: '100vh',
                    width: '260px',
                    borderRight: '1px solid #2d3542',
                    backgroundColor: '#0f1419',
                    transition: 'transform 0.3s ease',
                    transform: open ? 'translateX(0)' : 'translateX(-100%)',
                }}
                className="lg-translate-x-0"
            >
                {/* Logo */}
                <div
                    style={{
                        display: 'flex',
                        height: '64px',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        borderBottom: '1px solid #2d3542',
                        padding: '0 1rem',
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div
                            style={{
                                display: 'flex',
                                height: '36px',
                                width: '36px',
                                flexShrink: 0,
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderRadius: '0.5rem',
                                backgroundColor: '#00d98e',
                            }}
                        >
                            <Shield style={{ height: '20px', width: '20px', color: '#0f1419' }} />
                        </div>
                        <div>
                            <h1
                                style={{
                                    fontFamily: "'Space Grotesk', sans-serif",
                                    fontSize: '1.125rem',
                                    fontWeight: 700,
                                    color: '#e4e8ee',
                                }}
                            >
                                Admin Panel
                            </h1>
                            <p
                                style={{
                                    fontSize: '0.625rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em',
                                    color: '#8b92a5',
                                }}
                            >
                                Crypto Exchange
                            </p>
                        </div>
                    </div>
                    {/* Close button - mobile only */}
                    <button
                        onClick={onClose}
                        style={{
                            display: 'flex',
                            height: '32px',
                            width: '32px',
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: '0.5rem',
                            color: '#8b92a5',
                            backgroundColor: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                        }}
                        className="mobile-close-btn"
                    >
                        <X style={{ height: '20px', width: '20px' }} />
                    </button>
                </div>

                {/* Navigation */}
                <nav style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.25rem', padding: '0 0.75rem' }}>
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.to;
                        const Icon = item.icon;
                        return (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                onClick={onClose}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    borderRadius: '0.5rem',
                                    padding: '0.625rem 0.75rem',
                                    fontSize: '0.875rem',
                                    fontWeight: 500,
                                    textDecoration: 'none',
                                    transition: 'all 0.2s',
                                    backgroundColor: isActive ? 'rgba(0, 217, 142, 0.1)' : 'transparent',
                                    color: isActive ? '#00d98e' : '#b4b9c5',
                                    boxShadow: isActive ? '0 1px 3px rgba(0, 0, 0, 0.1)' : 'none',
                                }}
                                className="nav-link"
                            >
                                <Icon
                                    style={{
                                        height: '20px',
                                        width: '20px',
                                        flexShrink: 0,
                                        transition: 'color 0.2s',
                                        color: isActive ? '#00d98e' : '#8b92a5',
                                    }}
                                />
                                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                    {item.label}
                                </span>
                                {isActive && (
                                    <div
                                        style={{
                                            marginLeft: 'auto',
                                            height: '6px',
                                            width: '6px',
                                            borderRadius: '50%',
                                            backgroundColor: '#00d98e',
                                            animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                                        }}
                                    />
                                )}
                            </NavLink>
                        );
                    })}
                </nav>

                {/* Admin info */}
                <div
                    style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        borderTop: '1px solid #2d3542',
                        padding: '1rem',
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div
                            style={{
                                display: 'flex',
                                height: '32px',
                                width: '32px',
                                flexShrink: 0,
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderRadius: '50%',
                                backgroundColor: 'rgba(0, 217, 142, 0.2)',
                                color: '#00d98e',
                                fontSize: '0.75rem',
                                fontWeight: 700,
                            }}
                        >
                            A
                        </div>
                        <div>
                            <p style={{ fontSize: '0.875rem', fontWeight: 500, color: '#e4e8ee' }}>Admin</p>
                            <p style={{ fontSize: '0.75rem', color: '#8b92a5' }}>Super Admin</p>
                        </div>
                    </div>
                </div>
            </aside>

            <style>{`
        @media (min-width: 1024px) {
          aside {
            transform: translateX(0) !important;
            z-index: 40;
          }
          .mobile-close-btn {
            display: none !important;
          }
        }
        .nav-link:hover {
          background-color: #1a1f28 !important;
          color: #e4e8ee !important;
        }
        .mobile-close-btn:hover {
          background-color: #1a1f28 !important;
          color: #e4e8ee !important;
        }
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
      `}</style>
        </>
    );
};

export default AdminSidebar;