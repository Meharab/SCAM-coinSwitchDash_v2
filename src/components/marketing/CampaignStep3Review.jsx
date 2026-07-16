import React from "react";
import CampaignPreview from "./CampaignPreview";
import { useMarketingCampaign } from "@/app/(auth)/marketing/actions/MarketingContext";
import { MARKETING_TYPES } from "@/app/(auth)/marketing/actions/useMarketingUtils";

export default function CampaignStep3Review({ type }) {
  const campaign = useMarketingCampaign(type);
  const { formValues, selectedClientsCount } = campaign;
  const phoneHeight = type === MARKETING_TYPES.SMS ? 570 : 520;

  return (
    <div className="flex flex-1 min-h-0 overflow-y-auto mx-5 mt-6 mb-7 rounded-lg bg-[#e8e0dc]">
      <div className="max-lg:hidden w-full flex flex-col justify-center px-12 py-10 max-w-[480px] gap-8">
        <h2 className="text-5xl font-bold text-neutral-800 leading-tight tracking-tight">
          Looks great!
          <br />
          Ready to send?
        </h2>
        <ReviewStats campaign={campaign} />
        <PurchaseButton campaign={campaign} />
      </div>

      <div className="w-[360px] mx-auto shrink-0 flex items-end justify-end px-8 pb-0 overflow-hidden">
        <CampaignPreview
          type={type}
          formValues={formValues}
          clientCount={selectedClientsCount}
          phoneHeight={phoneHeight}
        />
      </div>
    </div>
  );
}

function ReviewStats({ campaign }) {
  const { reviewStats } = campaign;

  if (!reviewStats.length) return null;

  return (
    <div className="flex flex-wrap gap-x-10 gap-y-4">
      {reviewStats.map((stat) => (
        <Stat key={stat.label} stat={stat} />
      ))}
    </div>
  );
}

function PurchaseButton({ campaign }) {
  const { insufficientCredits, setIsPurchaseModalOpen } = campaign;

  if (!insufficientCredits) return null;

  return (
    <button
      type="button"
      onClick={() => setIsPurchaseModalOpen(true)}
      className="self-start rounded-full bg-neutral-900 text-white text-sm font-medium px-5 py-2 hover:bg-neutral-800 transition"
    >
      Buy more credits
    </button>
  );
}

function Stat({ stat }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-wider text-neutral-500">
        {stat.label}
      </p>
      <p
        className={`text-xl font-semibold ${
          stat.highlight ? "text-red-600" : "text-neutral-900"
        }`}
      >
        {stat.value}
      </p>
    </div>
  );
}
