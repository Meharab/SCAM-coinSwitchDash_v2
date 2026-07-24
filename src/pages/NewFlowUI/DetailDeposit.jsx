import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const theme = {
  bg: "#080C10",
  card: "#121820",
  border: "#1F2937",
};

const TransactionDetail = () => {
  const { state: tx } = useLocation();
  const navigate = useNavigate();

  if (!tx) {
    return <div className="p-6 text-white">Transaction not found</div>;
  }

  const formatDate = (t) => new Date(Number(t)).toFixed(2);

  return (
    <div
      className="min-h-screen text-white p-4"
      style={{ backgroundColor: theme.bg }}
    >
      <button onClick={() => navigate(-1)} className="mb-4">
        <ArrowLeft />
      </button>

      <div
        className="rounded-2xl p-5 space-y-3"
        style={{
          backgroundColor: theme.card,
          border: `1px solid ${theme.border}`,
        }}
      >
        <h2 className="text-xl font-bold">Transaction Detail</h2>

        <Row label="Amount" value={tx.amount} />
        <Row label="Wallet Type" value={tx.walletType} />
        <Row label="Network" value={tx.network} />
        <Row label="Status" value={tx.status} />
        <Row label="Wallet Address" value={tx.walletAddress} />
        <Row label="Created" value={formatDate(tx.createdAt)} />
        <Row label="Expires" value={formatDate(tx.expiresAt)} />

        {tx.image && (
          <img src={tx.image} alt="proof" className="rounded-xl mt-3" />
        )}
      </div>
    </div>
  );
};

const Row = ({ label, value }) => (
  <div className="flex justify-between text-sm">
    <span className="text-white/60">{label}</span>
    <span className="font-semibold">{value || "-"}</span>
  </div>
);

export default TransactionDetail;
