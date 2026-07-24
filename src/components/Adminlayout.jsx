import { useState } from "react";
import AdminSidebar from "./Adminsidebar";
import { Bell, Search, Menu } from "lucide-react";

const AdminLayout = ({ children, title, subtitle }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#12171f' }}>
            <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <div
                style={{
                    transition: 'all 0.3s',
                    marginLeft: window.innerWidth >= 1024 ? '260px' : 0,
                }}
                className="main-content"
            >
                {/* Top bar */}
                <header
                    style={{
                        position: 'sticky',
                        top: 0,
                        zIndex: 30,
                        display: 'flex',
                        height: window.innerWidth >= 640 ? '64px' : '56px',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        borderBottom: '1px solid #2d3542',
                        backgroundColor: 'rgba(18, 23, 31, 0.8)',
                        padding: '0 1rem',
                        backdropFilter: 'blur(12px)',
                        gap: '0.75rem',
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
                        {/* Hamburger - mobile only */}
                        <button
                            onClick={() => setSidebarOpen(true)}
                            style={{
                                display: 'flex',
                                height: '36px',
                                width: '36px',
                                flexShrink: 0,
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderRadius: '0.5rem',
                                border: '1px solid #2d3542',
                                backgroundColor: '#1a1f28',
                                color: '#8b92a5',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                            }}
                            className="hamburger-btn"
                        >
                            <Menu style={{ height: '20px', width: '20px' }} />
                        </button>
                        <div style={{ minWidth: 0 }}>
                            <h2
                                style={{
                                    fontFamily: "'Space Grotesk', sans-serif",
                                    fontSize: window.innerWidth >= 640 ? '1.125rem' : '1rem',
                                    fontWeight: 600,
                                    color: '#e4e8ee',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    whiteSpace: 'nowrap',
                                }}
                            >
                                {title}
                            </h2>
                            {subtitle && (
                                <p
                                    style={{
                                        fontSize: '0.75rem',
                                        color: '#8b92a5',
                                        display: window.innerWidth >= 640 ? 'block' : 'none',
                                    }}
                                >
                                    {subtitle}
                                </p>
                            )}
                        </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: window.innerWidth >= 640 ? '1rem' : '0.5rem' }}>
                        <div
                            style={{
                                position: 'relative',
                                display: window.innerWidth >= 640 ? 'block' : 'none',
                            }}
                        >
                            <Search
                                style={{
                                    position: 'absolute',
                                    left: '0.75rem',
                                    top: '50%',
                                    height: '1rem',
                                    width: '1rem',
                                    transform: 'translateY(-50%)',
                                    color: '#8b92a5',
                                }}
                            />
                            <input
                                type="text"
                                placeholder="Search..."
                                style={{
                                    height: '36px',
                                    width: window.innerWidth >= 1024 ? '256px' : '192px',
                                    borderRadius: '0.5rem',
                                    border: '1px solid #2d3542',
                                    backgroundColor: '#1a1f28',
                                    paddingLeft: '2.25rem',
                                    paddingRight: '1rem',
                                    fontSize: '0.875rem',
                                    color: '#e4e8ee',
                                    outline: 'none',
                                    transition: 'all 0.2s',
                                }}
                                className="search-input"
                            />
                        </div>
                        <button
                            style={{
                                position: 'relative',
                                display: 'flex',
                                height: '36px',
                                width: '36px',
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderRadius: '0.5rem',
                                border: '1px solid #2d3542',
                                backgroundColor: '#1a1f28',
                                color: '#8b92a5',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                            }}
                            className="notification-btn"
                        >
                            <Bell style={{ height: '1rem', width: '1rem' }} />
                            <span
                                style={{
                                    position: 'absolute',
                                    right: '-4px',
                                    top: '-4px',
                                    display: 'flex',
                                    height: '16px',
                                    width: '16px',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    borderRadius: '50%',
                                    backgroundColor: '#00d98e',
                                    fontSize: '0.625rem',
                                    fontWeight: 700,
                                    color: '#0f1419',
                                }}
                            >
                                3
                            </span>
                        </button>
                    </div>
                </header>

                {/* Content */}
                <main style={{ padding: window.innerWidth >= 640 ? '1.5rem' : '1rem' }}>
                    {children}
                </main>
            </div>

            <style>{`
        @media (min-width: 1024px) {
          .main-content {
            margin-left: 260px !important;
          }
          .hamburger-btn {
            display: none !important;
          }
        }
        .hamburger-btn:hover,
        .notification-btn:hover {
          background-color: #252c38 !important;
          color: #e4e8ee !important;
        }
        .search-input:focus {
          border-color: #00d98e !important;
          box-shadow: 0 0 0 1px #00d98e !important;
        }
        .search-input::placeholder {
          color: #8b92a5;
        }
      `}</style>
        </div>
    );
};

export default AdminLayout;