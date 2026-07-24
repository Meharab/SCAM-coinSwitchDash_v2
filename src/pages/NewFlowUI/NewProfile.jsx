import React, { useState, useEffect } from "react";
import {
  Bell,
  Eye,
  EyeOff,
  Star,
  ChevronLeft,
  Users,
  Headphones,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import MobileBottomNav from "../../components/new/MobileBottomNav";
import { motion } from "framer-motion";
import {
  getFoundTransferOptions,
  getAllBanner,
  getProfile,
} from "../../api/auth";

const ITEM_COLORS = [
  "#f8faf8ff",
  "#f8faf8ff",
  "#f8faf8ff",
  "#f8faf8ff",
  "#f8faf8ff",
  "#f8faf8ff",
];

const theme = {
  bg: "#0B1118",
  card: "#111827",
  border: "#1F2937",
  primary: "#00D395",
  secondary: "#2563EB",
  textMuted: "#f8faf8ff",
  textTiming: "#f8faf8ff",
};

const descMap = {
  upi: "Unified Payment Interface",
  imps: "Immediate Payment Service",
  cdm: "Cash Deposit Machine",
  rtgs: "Real Time Gross Settlement",
};

const METHOD_TIMING = {
  upi: "20 minutes to 1 hour",
  cdm: "1 hour to 2 hours",
  imps: "30 minutes to 1 hour",
  rtgs: "10 minutes to 30 minutes",
};

const NewProfile = () => {
  const [hideBalance, setHideBalance] = useState(false);

  const [profile, setProfile] = useState({
    name: "Loading...",
    _id: "",
    image: null,
    userName: null,
    isKyc: false,
  });

  const [todayWithdraw, setTodayWithdraw] = useState(0);
  const [notificationCount, setNotificationCount] = useState(0);
  const [remaneBalance, setRemaneBalance] = useState(0);

  const [transferOptions, setTransferOptions] = useState([]);
  const [topBanners, setTopBanners] = useState([]);
  const [bottomBanners, setBottomBanners] = useState([]);

  const [sliderIndex, setSliderIndex] = useState(0);
  const [bottomSliderIndex, setBottomSliderIndex] = useState(0);

  const [loadingTransfer, setLoadingTransfer] = useState(true);
  const [loadingBanner, setLoadingBanner] = useState(true);
  const [loadingProfile, setLoadingProfile] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    getProfile()
      .then((res) => {
        const { user, stats, notificationCount } = res.data?.data || {};

        if (user)
          setProfile({
            name: user.name,
            userName: user.userName,
            _id: user._id,
            image: user.image,
            isKyc: user.isKyc,
          });

        localStorage.setItem("userId", user._id);

        if (stats) {
          setTodayWithdraw(stats.todayWithdraw || 0);
          setRemaneBalance(stats.remainBalance || 0);
        }

        if (notificationCount) {
          setNotificationCount(notificationCount || 0);
        }
      })
      .catch(console.error)
      .finally(() => setLoadingProfile(false));

    getFoundTransferOptions()
      .then((res) => {
        const data = res.data?.data || {};

        setTransferOptions(
          Object.entries(data)
            .filter(([key, value]) => value > 0)
            .map(([key, value]) => ({ key, value })),
        );
      })
      .catch(console.error)
      .finally(() => setLoadingTransfer(false));

    getAllBanner()
      .then((res) => {
        const banners = res.data?.data || res.data || [];

        setTopBanners(banners.filter((b) => b.type === "top"));
        setBottomBanners(banners.filter((b) => b.type === "bottom"));
      })
      .catch(console.error)
      .finally(() => setLoadingBanner(false));
  }, []);

  // ─── Auto-slide for top banners ─────────────────────────────

  useEffect(() => {
    if (topBanners.length <= 1) return;

    const interval = setInterval(() => {
      setSliderIndex((prev) => (prev + 1) % topBanners.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [topBanners]);

  // ─── Auto-slide for bottom banners ──────────────────────────

  useEffect(() => {
    if (bottomBanners.length <= 1) return;

    const interval = setInterval(() => {
      setBottomSliderIndex((prev) => (prev + 1) % bottomBanners.length);
    }, 3500);

    return () => clearInterval(interval);
  }, [bottomBanners]);

  const ICON_MAP = {
    upi: (
      <img
        src="/image/transfermethod/upi.png"
        alt="upi"
        style={{ width: "100%", height: "100%", objectFit: "fill" }}
      />
    ),
    imps: (
      <img
        src="/image/transfermethod/imps.png"
        alt="imps"
        style={{ width: "100%", height: "100%", objectFit: "fill" }}
      />
    ),
    cdm: (
      <img
        src="/image/transfermethod/cdm.jpeg"
        alt="cdm"
        style={{ width: "100%", height: "100%", objectFit: "fill" }}
      />
    ),
    rtgs: (
      <img
        src="/image/transfermethod/rtgs.png"
        alt="rtgs"
        style={{ width: "100%", height: "100%", objectFit: "fill" }}
      />
    ),
  };

  const c = (min, mid, max) => `clamp(${min}, ${mid}, ${max})`;

  const [offset, setOffset] = React.useState(0);

  useEffect(() => {
    if (offset > window.innerWidth * 2) {
      setOffset(0);
    }
  }, [offset]);

  const BannerSlider = ({ banners = [], index, setIndex, fallback }) => {
    const dragStart = React.useRef(null);
    const len = banners.length;

    const handleDragStart = (clientX) => {
      dragStart.current = clientX;
    };
    const handleDragEnd = (clientX) => {
      if (dragStart.current === null) return;
      const diff = dragStart.current - clientX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) setIndex((prev) => (prev + 1) % len);
        else setIndex((prev) => (prev - 1 + len) % len);
      }
      dragStart.current = null;
    };

    const activeIndex = ((index % len) + len) % len;

    // CSS keyframes for infinite right-to-left slide
    const slideStyle = `
    @keyframes slideInFromRight {
      from { transform: translateX(100%); }
      to   { transform: translateX(0%); }
    }
    @keyframes slideOutToLeft {
      from { transform: translateX(0%); }
      to   { transform: translateX(-100%); }
    }
    .banner-enter {
      animation: slideInFromRight 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
    }
    .banner-exit {
      animation: slideOutToLeft 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
    }
  `;

    return (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          borderRadius: "inherit",
          cursor: len > 1 ? "grab" : "default",
          userSelect: "none",
          background: "#000",
        }}
        onMouseDown={(e) => handleDragStart(e.clientX)}
        onMouseUp={(e) => handleDragEnd(e.clientX)}
        onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
        onTouchEnd={(e) => handleDragEnd(e.changedTouches[0].clientX)}
      >
        <style>{slideStyle}</style>

        {banners.length > 0 ? (
          <>
            {banners.map((banner, i) => {
              const isActive = i === activeIndex;
              const wasPrev = i === (activeIndex - 1 + len) % len;

              return (
                <img
                  key={i}
                  src={banner.image}
                  alt={`banner-${i}`}
                  draggable={false}
                  // ✅ Sirf tab animate karo jab banners > 1 ho
                  className={
                    len > 1
                      ? isActive
                        ? "banner-enter"
                        : wasPrev
                          ? "banner-exit"
                          : ""
                      : ""
                  }
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "fill",
                    zIndex: isActive ? 2 : wasPrev ? 1 : 0,
                    opacity: isActive || (len > 1 && wasPrev) ? 1 : 0,
                    pointerEvents: "none",
                  }}
                />
              );
            })}

            {/* Dot indicators */}
            {len > 1 && (
              <div
                style={{
                  position: "absolute",
                  bottom: 10,
                  left: "50%",
                  transform: "translateX(-50%)",
                  display: "flex",
                  gap: 6,
                  zIndex: 10,
                }}
              >
                {banners.map((_, i) => (
                  <div
                    key={i}
                    onClick={(e) => {
                      e.stopPropagation();
                      setIndex(i);
                    }}
                    style={{
                      width: i === activeIndex ? 20 : 6,
                      height: 6,
                      borderRadius: 3,
                      background:
                        i === activeIndex
                          ? theme.primary
                          : "rgba(255,255,255,0.4)",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                    }}
                  />
                ))}
              </div>
            )}
          </>
        ) : (
          fallback
        )}
      </div>
    );
  };

  // ─── Shared Header ────────────────────────────────────────────────────────
  const Header = () => {
    return (
      <header
        style={{
          width: "100%",
          padding: "clamp(8px,1.2vw,16px) clamp(12px,2vw,24px)",
          borderBottom: `1px solid ${theme.border}`,
          background: `${theme.bg}EE`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          backdropFilter: "blur(8px)",
          position: "sticky",
          top: 0,
          zIndex: 50,
        }}
      >
        {/* LEFT SIDE */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "clamp(10px,1.5vw,18px)",
            minWidth: 0,
          }}
        >
          {/* Back Button */}
          <button
            onClick={() => navigate("/profile-page")}
            style={{
              border: "none",
              background: "transparent",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 4,
            }}
          >
            <ChevronLeft
              size={22}
              style={{ minWidth: 22 }}
              color={theme.textMuted}
            />
          </button>

          {/* PROFILE IMAGE */}
          <div
            onClick={() => navigate("/profile-page")}
            style={{
              position: "relative",
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: "clamp(36px,5vw,46px)",
                height: "clamp(36px,5vw,46px)",
                borderRadius: "50%",
                overflow: "hidden",
                border: `2px solid ${theme.primary}`,
                background: theme.card,
              }}
            >
              {loadingProfile ? (
                <div style={{ width: "100%", height: "100%" }} />
              ) : (
                <img
                  src={
                    profile.image ||
                    `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.name}`
                  }
                  alt="profile"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              )}
            </div>

            {/* overlay icon */}
            <div
              style={{
                position: "absolute",
                right: -2,
                bottom: -2,
                background: theme.primary,
                borderRadius: "50%",
                padding: 3,
                border: `2px solid ${theme.bg}`,
                display: "flex",
              }}
            >
              <Users size={10} color="#000" strokeWidth={3} />
            </div>
          </div>

          {/* USER TEXT */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              minWidth: 0,
            }}
          >
            {loadingProfile ? (
              <div
                style={{
                  height: 12,
                  width: 80,
                  borderRadius: 5,
                  background: theme.border,
                }}
              />
            ) : (
              <>
                <h1
                  style={{
                    fontWeight: 700,
                    fontSize: "clamp(14px,1.8vw,18px)",
                    margin: 0,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    maxWidth: "140px",
                  }}
                >
                  {profile.userName}
                </h1>
              </>
            )}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "clamp(8px, 1vw, 12px)", // responsive gap
          }}
        >
          {/* SUPPORT BUTTON */}
          <button
            onClick={() => navigate("/customer-support")}
            style={{
              width: "clamp(36px,4vw,40px)",
              height: "clamp(36px,4vw,40px)",
              borderRadius: "50%",
              border: `1px solid ${theme.border}`,
              background: theme.card,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              transition: "0.2s ease",
            }}
          >
            <Headphones size={18} color={theme.primary} />
          </button>

          {/* NOTIFICATION BUTTON */}
          <button
            onClick={() => navigate("/notification")}
            style={{
              width: "clamp(36px,4vw,40px)",
              height: "clamp(36px,4vw,40px)",
              borderRadius: "50%",
              border: `1px solid ${theme.border}`,
              background: theme.card,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              position: "relative",
              transition: "0.2s ease",
            }}
          >
            <Bell size={18} color={theme.primary} />

            {/* Notification Badge */}
            {notificationCount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "-2px",
                  right: "-2px",
                  background: "red",
                  color: "white",
                  fontSize: "10px",
                  fontWeight: "bold",
                  borderRadius: "50%",
                  width: "clamp(16px,2.5vw,18px)",
                  height: "clamp(16px,2.5vw,18px)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: `2px solid ${theme.card}`,
                }}
              >
                {notificationCount > 9 ? "9+" : notificationCount}
              </span>
            )}
          </button>
        </div>
      </header>
    );
  };

  // ─── Transfer Options List (shared) ──────────────────────────────────────
  const TransferList = () => (
    <div
      style={{
        backgroundColor: theme.card,
        border: `1px solid ${theme.border}`,
        borderRadius: c("10px", "1.5vw", "16px"),
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      <div
        style={{
          flexShrink: 0,
          padding: `${c("7px", "1.2vh", "11px")} ${c("10px", "2vw", "16px")}`,
          borderBottom: `1px solid ${theme.border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <Bell size={12} color={theme.primary} />
          <span
            style={{
              color: theme.primary,
              fontWeight: 700,
              fontSize: c("9px", "1.3vh", "11px"),
              textTransform: "uppercase",
              letterSpacing: "0.12em",
            }}
          >
            Fund Transfer Options
          </span>
        </div>
      </div>

      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: "flex",
          flexDirection: "column",
          padding: c("3px", "0.5vh", "6px"),
          overflowY: "auto",
        }}
      >
        {loadingTransfer ? (
          [1, 2, 3, 4].map((i) => (
            <div
              key={i}
              style={{
                flex: 1,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: `0 ${c("8px", "1.5vw", "14px")}`,
                borderBottom: `1px solid ${theme.border}66`,
                minHeight: 52,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 9,
                    backgroundColor: "#374151",
                  }}
                />
                <div>
                  <div
                    style={{
                      height: 9,
                      width: 55,
                      borderRadius: 4,
                      backgroundColor: "#374151",
                      marginBottom: 3,
                    }}
                  />
                  <div
                    style={{
                      height: 7,
                      width: 85,
                      borderRadius: 4,
                      backgroundColor: "#1F2937",
                    }}
                  />
                </div>
              </div>
              <div
                style={{
                  height: 9,
                  width: 50,
                  borderRadius: 4,
                  backgroundColor: "#374151",
                }}
              />
            </div>
          ))
        ) : transferOptions.length > 0 ? (
          transferOptions.map((item, idx) => {
            const color = ITEM_COLORS[idx % ITEM_COLORS.length];

            return (
              <div
                key={item.key}
                style={{
                  flex: 1,
                  minHeight: 52,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: `0 ${c("8px", "1.5vw", "14px")}`,
                  borderBottom: `1px solid ${theme.border}66`,
                  borderRadius: 8,
                  cursor: "pointer",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor =
                    "rgba(255,255,255,0.04)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "transparent")
                }
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: c("8px", "1.5vw", "13px"),
                  }}
                >
                  <div
                    style={{
                      width: c("30px", "4.5vh", "40px"),
                      height: c("30px", "4.5vh", "40px"),
                      borderRadius: c("7px", "1vw", "10px"),
                      backgroundColor: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      overflow: "hidden",
                    }}
                  >
                    {ICON_MAP[item.key] || (
                      <img
                        src={`/image/transfermethod/${item.key}.png`}
                        alt={item.key}
                        style={{
                          width: "80%",
                          height: "80%",
                          objectFit: "contain",
                        }}
                      />
                    )}
                  </div>

                  <div>
                    <p
                      style={{
                        fontWeight: 700,
                        fontSize: c("10px", "1.6vh", "13px"),
                        textTransform: "uppercase",
                        margin: 0,
                        lineHeight: 1.2,
                      }}
                    >
                      {item.key}
                    </p>

                    <p
                      style={{
                        color: theme.textMuted,
                        fontSize: c("8px", "1.2vh", "10px"),
                        margin: "1px 0 0",
                        lineHeight: 1.2,
                      }}
                    >
                      {descMap[item.key] || item.key}
                    </p>

                    <p
                      style={{
                        color: theme.textTiming,
                        fontSize: c("8px", "1.2vh", "10px"),
                        margin: "1px 0 0",
                        lineHeight: 1.2,
                      }}
                    >
                      {METHOD_TIMING[item.key] || item.key}
                    </p>
                  </div>
                </div>

                <div style={{ textAlign: "right" }}>
                  <p
                    style={{
                      color,
                      fontWeight: 900,
                      fontSize: c("10px", "1.6vh", "13px"),
                      margin: 0,
                    }}
                  >
                    {item.value} INR
                  </p>

                  <p
                    style={{
                      color: theme.textMuted,
                      fontSize: c("7px", "1.1vh", "9px"),
                      textTransform: "uppercase",
                      margin: "1px 0 0",
                    }}
                  >
                    per usdt
                  </p>
                </div>
              </div>
            );
          })
        ) : (
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: theme.textMuted,
              fontSize: 12,
            }}
          >
            No transfer options available
          </div>
        )}
      </div>
    </div>
  );

  return (
    <motion.div
      initial={{ x: "100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: "-100%", opacity: 0 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="min-h-screen w-full flex flex-col"
      style={{ backgroundColor: theme.bg, color: "white" }}
    >
      <Header />

      {/* Main Container: Mobile se Desktop tak auto-adjust hoga */}
      <main className="flex-1 flex flex-col w-full max-w-7xl mx-auto p-3 md:p-6 lg:p-8 gap-4 md:gap-6 pb-24 md:pb-12">
        {/* TOP SECTION: Banners and Balance */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
          {/* Banner Slider - Full width on mobile, 2/3 width on desktop */}
          <div
            className="lg:col-span-2 rounded-2xl md:rounded-[2rem] overflow-hidden border shadow-lg h-[150px] md:h-[220px] lg:h-[280px]"
            style={{
              borderColor: `${theme.primary}44`,
              background: `linear-gradient(135deg,${theme.primary}22 0%,${theme.secondary}22 100%)`,
            }}
          >
            <BannerSlider
              banners={topBanners}
              index={sliderIndex}
              setIndex={setSliderIndex}
              fallback={
                <div className="flex items-center gap-4 p-4 md:p-6 h-full">
                  <div
                    className="p-3 rounded-xl"
                    style={{ backgroundColor: `${theme.primary}22` }}
                  >
                    <Bell size={20} color={theme.primary} />
                  </div>
                  <div>
                    <h2
                      className="font-black text-sm md:text-lg lg:text-xl"
                      style={{ color: theme.primary }}
                    >
                      Exciting Update!
                    </h2>
                    <p className="text-xs md:text-sm opacity-80">
                      UPI orders are now 2x faster!
                    </p>
                  </div>
                </div>
              }
            />
          </div>

          {/* BALANCE CARDS: Grid of 2 on mobile/tablet, Stacked on Desktop */}
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-3 md:gap-4">
            {/* Remain Balance */}
            <div
              className="relative p-4 md:p-6 rounded-xl md:rounded-3xl border flex flex-col justify-center"
              style={{ backgroundColor: theme.card, borderColor: theme.border }}
            >
              {/* <button
                onClick={() => setHideBalance(!hideBalance)}
                className="absolute top-2 right-2 md:top-4 md:right-4"
              >
                {hideBalance ? (
                  <EyeOff size={14} color={theme.textMuted} />
                ) : (
                  <Eye size={14} color={theme.textMuted} />
                )}
              </button> */}
              <p
                className="text-[10px] md:text-xs uppercase tracking-wider mb-1"
                style={{ color: theme.textMuted }}
              >
                Remaining Balance
              </p>
              {loadingProfile ? (
                <div className="h-6 w-20 animate-pulse rounded bg-gray-700" />
              ) : (
                <p
                  className="text-lg md:text-2xl font-bold"
                  style={{ color: theme.primary }}
                >
                  {hideBalance ? "••••••" : `₹ ${remaneBalance.toFixed(2)}`}
                </p>
              )}
            </div>

            {/* Today Withdraw */}
            <div
              className="p-4 md:p-6 rounded-xl md:rounded-3xl border-l-4 border-y border-r flex flex-col justify-center"
              style={{
                backgroundColor: theme.card,
                borderLeftColor: theme.primary,
                borderColor: theme.border,
              }}
            >
              <p
                className="text-[10px] md:text-xs uppercase tracking-wider mb-1"
                style={{ color: theme.textMuted }}
              >
                Today's Withdraw
              </p>
              {loadingProfile ? (
                <div className="h-6 w-20 animate-pulse rounded bg-gray-700" />
              ) : (
                <p className="text-lg md:text-2xl font-bold text-white">
                  ₹ {todayWithdraw.toFixed(2)}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* BOTTOM SECTION: Transfer List and Side Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Transfer List - Takes priority on mobile */}
          <div className="order-1 lg:order-none min-h-[300px] md:min-h-[400px]">
            <TransferList />
          </div>

          {/* Right Column: Mini Banner & Pro Tip */}
          <div className="order-2 lg:order-none flex flex-col gap-4 md:gap-6">
            <div
              className="rounded-2xl overflow-hidden border h-32 md:h-40"
              style={{ borderColor: `${theme.primary}44` }}
            >
              <BannerSlider
                banners={bottomBanners}
                index={bottomSliderIndex}
                setIndex={setBottomSliderIndex}
              />
            </div>

            <div
              className="p-5 md:p-7 rounded-2xl border hidden md:block"
              style={{ backgroundColor: theme.card, borderColor: theme.border }}
            >
              <h4
                className="font-bold text-sm flex items-center gap-2 mb-2"
                style={{ color: theme.primary }}
              >
                <Star size={16} /> Pro Tip
              </h4>
              <p
                className="text-xs md:text-sm leading-relaxed"
                style={{ color: theme.textMuted }}
              >
                Always check the merchant rating before starting a P2P trade to
                ensure a smooth transaction.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Navigation - Always at bottom */}
      <nav className="fixed bottom-0 left-0 w-full z-50">
        <MobileBottomNav />
      </nav>
    </motion.div>
  );
};

export default NewProfile;
