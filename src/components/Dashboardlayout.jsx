
import { Home, TrendingUp, Wallet, User, DollarSign } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const BottomNav = () => {
  const location = useLocation();

  const navItems = [
    { icon: Home, label: "Home", path: "/dashboard" },
    { icon: TrendingUp, label: "Market", path: "/market" },
    { icon: DollarSign, label: "Deposit", path: "/all-qrcodes" },
    { icon: Wallet, label: "Wallet", path: "/wallet" },
    { icon: User, label: "Profile", path: "/profile" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#111827] border-t border-[#1F2937] flex justify-around py-2 z-30">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            className="flex flex-col items-center text-xs"
          >
            <item.icon size={22} color={isActive ? "#00D395" : "#8B92A4"} />
            <span
              className={`mt-1 ${isActive ? "text-[#00D395]" : "text-[#8B92A4]"
                }`}
            >
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
};

const DashboardLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#0F1419]">
      <main className="pb-20">{children}</main>
      <BottomNav />
    </div>
  );
};

export default DashboardLayout;