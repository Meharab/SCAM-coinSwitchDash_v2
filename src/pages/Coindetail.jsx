import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, TrendingUp } from "lucide-react";
import DashboardLayout from "../components/Dashboardlayout";
import { useState } from "react";

const cryptoDetails = {
  bitcoin: {
    name: "Bitcoin",
    symbol: "BTC",
    price: 45230.5,
    change: 2.45,
    color: "#F97316",
    marketCap: "$850B",
    volume24h: "$42B",
    low24h: 43100,
    high24h: 46000,
  },
  ethereum: {
    name: "Ethereum",
    symbol: "ETH",
    price: 3200.0,
    change: 1.82,
    color: "#3B82F6",
    marketCap: "$380B",
    volume24h: "$18B",
    low24h: 3050,
    high24h: 3280,
  },
  ripple: {
    name: "Ripple",
    symbol: "XRP",
    price: 1.25,
    change: 0.56,
    color: "#10B981",
    marketCap: "$65B",
    volume24h: "$3.2B",
    low24h: 1.18,
    high24h: 1.32,
  },
  solana: {
    name: "Solana",
    symbol: "SOL",
    price: 98.5,
    change: -1.23,
    color: "#A855F7",
    marketCap: "$42B",
    volume24h: "$2.8B",
    low24h: 94.2,
    high24h: 102.5,
  },
  cardano: {
    name: "Cardano",
    symbol: "ADA",
    price: 0.65,
    change: 3.12,
    color: "#06B6D4",
    marketCap: "$22B",
    volume24h: "$890M",
    low24h: 0.58,
    high24h: 0.68,
  },
};

const timeRanges = ["1D", "7D", "30D", "90D", "1Y"];

const CoinDetail = () => {
  const { coinId } = useParams();
  const navigate = useNavigate();
  const [selectedRange, setSelectedRange] = useState("7D");

  const coin = coinId ? cryptoDetails[coinId] : null;

  if (!coin) {
    return (
      <DashboardLayout>
        <div
          style={{
            minHeight: "100vh",
            background: "#0F1419",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <p style={{ color: "#8B92A4" }}>Coin not found</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div style={{ minHeight: "100vh", background: "#0F1419" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            padding: "1rem",
            paddingTop: "1.5rem",
          }}
        >
          <button
            onClick={() => navigate(-1)}
            style={{
              background: "transparent",
              border: "none",
              color: "#FFFFFF",
              cursor: "pointer",
              padding: "0.5rem",
              borderRadius: "0.375rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "transparent")
            }
          >
            <ArrowLeft style={{ width: "1.5rem", height: "1.5rem" }} />
          </button>
          <h1
            style={{ fontSize: "1.25rem", fontWeight: "600", color: "#FFFFFF" }}
          >
            {coin.name}
          </h1>
        </div>

        {/* Price Section */}
        <div style={{ padding: "0 1rem 1rem" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1rem",
              marginBottom: "1rem",
            }}
          >
            <div
              style={{
                width: "3.5rem",
                height: "3.5rem",
                borderRadius: "50%",
                background: coin.color,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  color: "#FFFFFF",
                  fontWeight: "700",
                  fontSize: "1.25rem",
                }}
              >
                {coin.symbol.charAt(0)}
              </span>
            </div>
            <div>
              <p style={{ color: "#8B92A4", fontSize: "0.875rem" }}>
                {coin.symbol}
              </p>
              <p
                style={{
                  fontSize: "1.875rem",
                  fontWeight: "700",
                  color: "#FFFFFF",
                }}
              >
                $
                {coin.price.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                })}
              </p>
              <p
                style={{
                  fontSize: "0.875rem",
                  fontWeight: "500",
                  color: coin.change >= 0 ? "#00D1A0" : "#EF4444",
                }}
              >
                {coin.change >= 0 ? "+" : ""}
                {coin.change.toFixed(2)}%
              </p>
            </div>
          </div>

          {/* Time Range Selector */}
          <div
            style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem" }}
          >
            {timeRanges.map((range) => (
              <button
                key={range}
                onClick={() => setSelectedRange(range)}
                style={{
                  borderRadius: "9999px",
                  padding: "0.5rem 1rem",
                  background: selectedRange === range ? "#00D1A0" : "#1A2332",
                  color: selectedRange === range ? "#0F1419" : "#FFFFFF",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "0.875rem",
                  fontWeight: "500",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  if (selectedRange !== range) {
                    e.currentTarget.style.background = "#2D3748";
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedRange !== range) {
                    e.currentTarget.style.background = "#1A2332";
                  }
                }}
              >
                {range}
              </button>
            ))}
          </div>

          {/* Chart Placeholder */}
          <div
            style={{
              background: "#1A2332",
              borderRadius: "1rem",
              border: "1px solid #2D3748",
              padding: "1.5rem",
              marginBottom: "1.5rem",
              height: "12rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ textAlign: "center" }}>
              <TrendingUp
                style={{
                  width: "3rem",
                  height: "3rem",
                  color: "#00D1A0",
                  margin: "0 auto 0.5rem",
                }}
              />
              <p style={{ color: "#8B92A4", fontSize: "0.875rem" }}>
                Chart Preview
              </p>
            </div>
          </div>

          {/* Market Statistics */}
          <h3
            style={{
              color: "#FFFFFF",
              fontWeight: "600",
              marginBottom: "0.75rem",
            }}
          >
            Market Statistics
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "0.75rem",
              marginBottom: "1.5rem",
            }}
          >
            <div
              style={{
                background: "#1A2332",
                borderRadius: "0.75rem",
                border: "1px solid #2D3748",
                padding: "1rem",
              }}
            >
              <p
                style={{
                  color: "#8B92A4",
                  fontSize: "0.75rem",
                  marginBottom: "0.25rem",
                }}
              >
                Market Cap
              </p>
              <p style={{ color: "#FFFFFF", fontWeight: "600" }}>
                {coin.marketCap}
              </p>
            </div>
            <div
              style={{
                background: "#1A2332",
                borderRadius: "0.75rem",
                border: "1px solid #2D3748",
                padding: "1rem",
              }}
            >
              <p
                style={{
                  color: "#8B92A4",
                  fontSize: "0.75rem",
                  marginBottom: "0.25rem",
                }}
              >
                24h Volume
              </p>
              <p style={{ color: "#FFFFFF", fontWeight: "600" }}>
                {coin.volume24h}
              </p>
            </div>
          </div>

          {/* 24h Price Range */}
          <h3
            style={{
              color: "#FFFFFF",
              fontWeight: "600",
              marginBottom: "0.75rem",
            }}
          >
            24h Price Range
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "0.75rem",
            }}
          >
            <div
              style={{
                background: "rgba(239, 68, 68, 0.1)",
                borderRadius: "0.75rem",
                padding: "1rem",
              }}
            >
              <p
                style={{
                  color: "#8B92A4",
                  fontSize: "0.75rem",
                  marginBottom: "0.25rem",
                }}
              >
                Low
              </p>
              <p style={{ color: "#EF4444", fontWeight: "600" }}>
                $
                {coin.low24h.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                })}
              </p>
            </div>
            <div
              style={{
                background: "rgba(0, 209, 160, 0.1)",
                borderRadius: "0.75rem",
                padding: "1rem",
              }}
            >
              <p
                style={{
                  color: "#8B92A4",
                  fontSize: "0.75rem",
                  marginBottom: "0.25rem",
                }}
              >
                High
              </p>
              <p style={{ color: "#00D1A0", fontWeight: "600" }}>
                $
                {coin.high24h.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                })}
              </p>
            </div>
          </div>

          {/* Buy/Sell Buttons */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "0.75rem",
              marginTop: "1.5rem",
            }}
          >
            <button
              style={{
                background: "#00D1A0",
                color: "#0F1419",
                height: "3rem",
                borderRadius: "0.75rem",
                fontWeight: "600",
                border: "none",
                cursor: "pointer",
                fontSize: "1rem",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#00BF90";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#00D1A0";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Buy
            </button>
            <button
              style={{
                height: "3rem",
                borderRadius: "0.75rem",
                fontWeight: "600",
                border: "1px solid #00D1A0",
                color: "#00D1A0",
                background: "rgba(0, 209, 160, 0.1)",
                cursor: "pointer",
                fontSize: "1rem",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(0, 209, 160, 0.2)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(0, 209, 160, 0.1)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Sell
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CoinDetail;
