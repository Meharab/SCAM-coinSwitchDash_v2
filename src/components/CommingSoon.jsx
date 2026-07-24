import { Smartphone, CalendarDays, Shield, Clock } from "lucide-react";

const P2PComingSoon = () => {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#1A2635] bg-[#0C1420] p-5 md:p-8 shadow-[0_0_40px_rgba(0,0,0,0.4)]">
      <div className="absolute left-1/2 top-0 h-40 w-40 -translate-x-1/2 rounded-full bg-[#00D395]/10 blur-[80px]" />

      <div className="relative mx-auto mb-5 flex h-32 w-32 items-center justify-center">
        <div className="absolute inset-0 rounded-full border border-dashed border-[#314155] animate-spin [animation-duration:20s]" />

        <svg
          viewBox="0 0 100 100"
          className="absolute h-full w-full scale-110 text-[#6B7280]"
        >
          <path
            d="M50 10 A40 40 0 0 1 85 35"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <polygon points="85,35 77,32 87,27" fill="currentColor" />

          <path
            d="M50 90 A40 40 0 0 1 15 65"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <polygon points="15,65 23,68 13,73" fill="currentColor" />
        </svg>

        <img
          src="/image/usdtLogo.png"
          alt="USDT"
          className="h-25 w-20 object-contain"
        />
      </div>

      {/* Title */}
      <div className="text-center">
        <h2 className="text-3xl font-black text-white md:text-4xl">
          P2P Exchange
        </h2>

        <h3 className="mt-1 text-4xl font-black text-[#00D395] md:text-5xl">
          Coming Soon!
        </h3>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-[#9CA3AF] md:text-base">
          Our team is working on the legal and compliance process to launch the{" "}
          <span className="font-bold text-[#00D395]">USDT to INR</span> P2P
          Exchange legally in India.
        </p>
      </div>

      {/* Features */}
      <div className="grid grid-cols-3 gap-3 mt-6">
        <Feature
          icon={<Shield className="h-5 w-5" style={{ color: "#16E39A" }} />}
          title="Secure"
          subtitle={"Your security is\nour priority"}
        />
        <Feature
          icon={<Clock className="h-5 w-5" style={{ color: "#16E39A" }} />}
          title="Fast"
          subtitle={"Smooth and fast\ntransactions"}
        />
        <Feature
          icon={<Smartphone className="h-5 w-5" style={{ color: "#16E39A" }} />}
          title="Coming Soon"
          subtitle={"Official app\non Play Store"}
        />
      </div>

      {/* Bottom Banner */}
      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#1A2635] bg-[#0B1118] px-4 py-4">
        <div className="mt-0.5 text-[#00D395]">
          <CalendarDays size={22} />
        </div>

        <p className="text-sm leading-6 text-[#D1D5DB]">
          We are working 24/7 to launch soon.
          <br />
          Thank you for your patience and support! ❤️
        </p>
      </div>
    </div>
  );
};

function Feature({ icon, title, subtitle }) {
  return (
    <div className="grid place-items-center text-center">
      <div
        className="h-11 w-11 rounded-full grid place-items-center border border-white/10"
        style={{ backgroundColor: "rgba(22,227,154,0.06)" }}
      >
        {icon}
      </div>
      <p className="mt-2 text-white text-[12px] font-semibold">{title}</p>
      <p className="text-[10px] text-white/50 leading-tight whitespace-pre-line mt-0.5">
        {subtitle}
      </p>
    </div>
  );
}

export default P2PComingSoon;
