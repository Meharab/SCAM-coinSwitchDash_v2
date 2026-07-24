import { useState } from "react";
import AdminLayout from "../components/Adminlayout";
import StatusBadge from "../components/Statusbadge";
import { Search, Eye, X } from "lucide-react";

const mockUsers = [
    { id: "USR-4521", name: "Rahul Sharma", email: "rahul@email.com", phone: "+91 98xxx xxxx0", joinDate: "2025-08-15", totalTransactions: 145, totalVolume: "₹12.5L", status: "active" },
    { id: "USR-3892", name: "Priya Patel", email: "priya@email.com", phone: "+91 97xxx xxxx5", joinDate: "2025-09-22", totalTransactions: 89, totalVolume: "₹6.2L", status: "active" },
    { id: "USR-7201", name: "Amit Kumar", email: "amit@email.com", phone: "+91 96xxx xxxx3", joinDate: "2025-11-01", totalTransactions: 234, totalVolume: "₹28.7L", status: "active" },
    { id: "USR-1045", name: "Sneha Gupta", email: "sneha@email.com", phone: "+91 95xxx xxxx8", joinDate: "2025-12-10", totalTransactions: 12, totalVolume: "₹0.8L", status: "disabled" },
    { id: "USR-6334", name: "Vikram Singh", email: "vikram@email.com", phone: "+91 94xxx xxxx2", joinDate: "2026-01-05", totalTransactions: 67, totalVolume: "₹4.1L", status: "active" },
];

const mockHistory = [
    { id: "TXN-101", type: "Deposit", amount: "₹10,000", status: "approved", date: "2026-02-07" },
    { id: "TXN-102", type: "Sell", amount: "₹5,500", status: "approved", date: "2026-02-06" },
    { id: "TXN-103", type: "P2P", amount: "₹3,200", status: "pending", date: "2026-02-05" },
    { id: "TXN-104", type: "Deposit", amount: "₹25,000", status: "approved", date: "2026-02-04" },
    { id: "TXN-105", type: "Sell", amount: "₹8,000", status: "rejected", date: "2026-02-03" },
];

const UserManagement = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedUser, setSelectedUser] = useState(null);

    const filteredUsers = mockUsers.filter(
        (user) =>
            user.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            user.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <AdminLayout title="User Management" subtitle="Search and manage user accounts">
            {/* Search */}
            <div style={{ position: 'relative', marginBottom: '1.5rem', maxWidth: '448px', animation: 'slideIn 0.3s ease-out' }}>
                <Search style={{ position: 'absolute', left: '1rem', top: '50%', height: '1rem', width: '1rem', transform: 'translateY(-50%)', color: '#8b92a5' }} />
                <input
                    type="text"
                    placeholder="Search by User ID, name, or email..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{
                        height: '44px',
                        width: '100%',
                        borderRadius: '0.75rem',
                        border: '1px solid #2d3542',
                        backgroundColor: '#181d26',
                        paddingLeft: '2.75rem',
                        paddingRight: '1rem',
                        fontSize: '0.875rem',
                        color: '#e4e8ee',
                        outline: 'none',
                        transition: 'all 0.2s',
                    }}
                    className="search-input"
                />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: window.innerWidth >= 1280 ? '2fr 1fr' : '1fr', gap: '1.5rem' }}>
                {/* Users Table */}
                <div style={{ borderRadius: '0.75rem', border: '1px solid #2d3542', backgroundColor: '#181d26', animation: 'slideIn 0.3s ease-out' }}>
                    <div style={{ borderBottom: '1px solid #2d3542', padding: '1.25rem' }}>
                        <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1rem', fontWeight: 600, color: '#e4e8ee' }}>Users</h3>
                        <p style={{ fontSize: '0.75rem', color: '#8b92a5' }}>{filteredUsers.length} users found</p>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid #2d3542' }}>
                                    <th style={{ padding: '0.75rem 1.25rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#8b92a5' }}>User ID</th>
                                    <th style={{ padding: '0.75rem 1.25rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#8b92a5' }}>Name</th>
                                    <th style={{ padding: '0.75rem 1.25rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#8b92a5' }}>Transactions</th>
                                    <th style={{ padding: '0.75rem 1.25rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#8b92a5' }}>Volume</th>
                                    <th style={{ padding: '0.75rem 1.25rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#8b92a5' }}>Status</th>
                                    <th style={{ padding: '0.75rem 1.25rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#8b92a5' }}>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredUsers.map((user) => (
                                    <tr key={user.id} style={{ borderBottom: '1px solid #2d3542', transition: 'background-color 0.2s' }} className="table-row">
                                        <td style={{ padding: '0.875rem 1.25rem', fontSize: '0.875rem', fontWeight: 500, color: '#00d98e' }}>{user.id}</td>
                                        <td style={{ padding: '0.875rem 1.25rem' }}>
                                            <div>
                                                <p style={{ fontSize: '0.875rem', fontWeight: 500, color: '#e4e8ee' }}>{user.name}</p>
                                                <p style={{ fontSize: '0.75rem', color: '#8b92a5' }}>{user.email}</p>
                                            </div>
                                        </td>
                                        <td style={{ padding: '0.875rem 1.25rem', fontSize: '0.875rem', color: '#e4e8ee' }}>{user.totalTransactions}</td>
                                        <td style={{ padding: '0.875rem 1.25rem', fontSize: '0.875rem', fontWeight: 500, color: '#e4e8ee' }}>{user.totalVolume}</td>
                                        <td style={{ padding: '0.875rem 1.25rem' }}>
                                            <StatusBadge status={user.status} />
                                        </td>
                                        <td style={{ padding: '0.875rem 1.25rem' }}>
                                            <button
                                                onClick={() => setSelectedUser(user)}
                                                style={{
                                                    display: 'flex',
                                                    height: '32px',
                                                    width: '32px',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    borderRadius: '0.5rem',
                                                    backgroundColor: 'rgba(0, 217, 142, 0.1)',
                                                    color: '#00d98e',
                                                    border: 'none',
                                                    cursor: 'pointer',
                                                    transition: 'background-color 0.2s',
                                                }}
                                                title="View Details"
                                                className="view-btn"
                                            >
                                                <Eye style={{ height: '1rem', width: '1rem' }} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* User Detail Panel */}
                <div style={{ borderRadius: '0.75rem', border: '1px solid #2d3542', backgroundColor: '#181d26', animation: 'slideIn 0.3s ease-out' }}>
                    {selectedUser ? (
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #2d3542', padding: '1.25rem' }}>
                                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1rem', fontWeight: 600, color: '#e4e8ee' }}>User Details</h3>
                                <button
                                    onClick={() => setSelectedUser(null)}
                                    style={{
                                        display: 'flex',
                                        height: '28px',
                                        width: '28px',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        borderRadius: '0.375rem',
                                        color: '#8b92a5',
                                        backgroundColor: 'transparent',
                                        border: 'none',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s',
                                    }}
                                    className="close-detail-btn"
                                >
                                    <X style={{ height: '1rem', width: '1rem' }} />
                                </button>
                            </div>
                            <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <div
                                        style={{
                                            display: 'flex',
                                            height: '48px',
                                            width: '48px',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            borderRadius: '50%',
                                            backgroundColor: 'rgba(0, 217, 142, 0.2)',
                                            color: '#00d98e',
                                            fontFamily: "'Space Grotesk', sans-serif",
                                            fontWeight: 700,
                                            fontSize: '1.125rem',
                                        }}
                                    >
                                        {selectedUser.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p style={{ fontWeight: 500, color: '#e4e8ee' }}>{selectedUser.name}</p>
                                        <p style={{ fontSize: '0.75rem', color: '#8b92a5' }}>{selectedUser.id}</p>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', borderRadius: '0.5rem', backgroundColor: '#1a1f28', padding: '1rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <span style={{ fontSize: '0.75rem', color: '#8b92a5' }}>Email</span>
                                        <span style={{ fontSize: '0.75rem', color: '#e4e8ee' }}>{selectedUser.email}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <span style={{ fontSize: '0.75rem', color: '#8b92a5' }}>Phone</span>
                                        <span style={{ fontSize: '0.75rem', color: '#e4e8ee' }}>{selectedUser.phone}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <span style={{ fontSize: '0.75rem', color: '#8b92a5' }}>Joined</span>
                                        <span style={{ fontSize: '0.75rem', color: '#e4e8ee' }}>{selectedUser.joinDate}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <span style={{ fontSize: '0.75rem', color: '#8b92a5' }}>Total Volume</span>
                                        <span style={{ fontSize: '0.75rem', fontWeight: 500, color: '#00d98e' }}>{selectedUser.totalVolume}</span>
                                    </div>
                                </div>

                                {/* Transaction History */}
                                <div>
                                    <h4 style={{ marginBottom: '0.75rem', fontSize: '0.875rem', fontWeight: 500, color: '#e4e8ee' }}>Transaction History</h4>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                        {mockHistory.map((tx) => (
                                            <div key={tx.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '0.5rem', backgroundColor: '#1a1f28', padding: '0.75rem' }}>
                                                <div>
                                                    <p style={{ fontSize: '0.75rem', fontWeight: 500, color: '#e4e8ee' }}>{tx.type}</p>
                                                    <p style={{ fontSize: '0.625rem', color: '#8b92a5' }}>{tx.date}</p>
                                                </div>
                                                <div style={{ textAlign: 'right' }}>
                                                    <p style={{ fontSize: '0.75rem', fontWeight: 500, color: '#e4e8ee' }}>{tx.amount}</p>
                                                    <StatusBadge status={tx.status} />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', height: '384px', alignItems: 'center', justifyContent: 'center', padding: '1.25rem' }}>
                            <div style={{ textAlign: 'center' }}>
                                <Eye style={{ margin: '0 auto', height: '40px', width: '40px', color: 'rgba(139, 146, 165, 0.3)' }} />
                                <p style={{ marginTop: '0.75rem', fontSize: '0.875rem', color: '#8b92a5' }}>Select a user to view details</p>
                            </div>
                        </div>
                    )}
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
        .search-input::placeholder {
          color: #8b92a5;
        }
        .search-input:focus {
          border-color: #00d98e;
          box-shadow: 0 0 0 1px #00d98e;
        }
        .table-row:hover {
          background-color: rgba(26, 31, 40, 0.5);
        }
        .view-btn:hover {
          background-color: rgba(0, 217, 142, 0.2);
        }
        .close-detail-btn:hover {
          background-color: #1a1f28;
          color: #e4e8ee;
        }
      `}</style>
        </AdminLayout>
    );
};

export default UserManagement;