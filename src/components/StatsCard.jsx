const StatsCard = ({ title, value, change, changeType = "neutral", icon: Icon }) => {
    const changeColor = {
        positive: "text-[#16a34a]",   // green
        negative: "text-[#dc2626]",   // red
        neutral: "text-[#6b7280]",    // gray
    };

    return (
        <div className="group rounded-xl border border-[#e5e7eb] bg-white p-5 transition-all duration-300 hover:border-[#93c5fd] hover:shadow-lg">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium text-[#6b7280]">
                        {title}
                    </p>

                    <p className="mt-2 text-2xl font-bold text-[#111827]">
                        {value}
                    </p>

                    {change && (
                        <p className={`mt-1 text-xs font-medium ${changeColor[changeType]}`}>
                            {change}
                        </p>
                    )}
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#e0e7ff] text-[#2563eb] transition-colors group-hover:bg-[#c7d2fe]">
                    <Icon className="h-5 w-5" />
                </div>
            </div>
        </div>
    );
};

export default StatsCard;
