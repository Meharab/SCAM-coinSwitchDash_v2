"use client";

import React from "react";
import { Sparkles, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Modal,
  ModalBody,
  ModalFooter,
  ModalTitle,
} from "@/components/ui/modal";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export default function PurchaseCreditsModal({
  isOpen,
  setIsOpen,
  packs = [],
  creditSummary,
  walletSummary,
  purchaseCreditPack,
  purchasingPackId,
  selectedPack,
  selectedPackDue = 0,
  selectCreditPack,
  isOnTrial = false,
  onUpgradeClick,
}) {
  const walletAvailable = Number(walletSummary?.available_credit ?? 0);

  const handleConfirm = async () => {
    if (!selectedPack) return;
    await purchaseCreditPack();
  };

  return (
    <Modal
      showModal={isOpen}
      setShowModal={(value) => {
        if (!value) setIsOpen(false);
      }}
      className="max-w-xl"
    >
      <ModalTitle
        title="Buy SMS credits"
        description={
          isOnTrial
            ? `You're on a free trial. Upgrade your plan to add a payment method before purchasing SMS credits.`
            : "Purchased credits never expire and roll over month to month."
        }
        onClose={() => setIsOpen(false)}
      />
      <ModalBody>
        <div className="space-y-3 px-4 pt-2 pb-4 md:px-6">
          {!isOnTrial && creditSummary && (
            <CreditBreakdown
              summary={creditSummary}
              walletSummary={walletSummary}
            />
          )}
          {isOnTrial && (
            <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
              SMS credit packs are billed to your card on file. Upgrade your
              trial to a paid plan first to keep sending campaigns beyond your
              monthly free credits.
            </div>
          )}
          {packs.length === 0 && !isOnTrial && (
            <p className="text-sm text-neutral-500">
              No credit packs are available right now. Please contact support.
            </p>
          )}
          {packs.map((pack) => {
            const isSelected = selectedPack?.id === pack.id;
            const price = Number(pack.price ?? 0);
            const appliedCredit = Math.min(walletAvailable, price);
            const dueNow = Math.max(0, price - walletAvailable);
            return (
              <button
                type="button"
                key={pack.id}
                onClick={() => selectCreditPack(pack.id)}
                className={cn(
                  "flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors",
                  isSelected
                    ? "border-neutral-900 bg-neutral-50"
                    : "border-neutral-200 hover:border-neutral-400",
                )}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-neutral-100">
                    <Sparkles className="size-5 text-neutral-700" />
                  </div>
                  <div className="min-w-0">
                    <p className="flex items-center gap-2 text-sm font-semibold text-neutral-900">
                      {pack.credits} credits
                      {pack.highlight && (
                        <Badge className="border-amber-300 bg-amber-100 text-[11px] tracking-wider text-amber-700">
                          Recommended
                        </Badge>
                      )}
                    </p>
                    <p className="truncate text-xs text-neutral-500">
                      {pack.title}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <div className="text-right">
                    <div className="text-base font-semibold text-neutral-900">
                      ${dueNow.toFixed(2)}
                    </div>
                    {walletAvailable > 0 && (
                      <div className="text-[11px] text-neutral-500">
                        {dueNow === 0
                          ? `Covered by $${appliedCredit.toFixed(2)} credit`
                          : `After $${appliedCredit.toFixed(2)} credit`}
                      </div>
                    )}
                  </div>
                  {isSelected && (
                    <span className="flex size-6 items-center justify-center rounded-full bg-neutral-900 text-white">
                      <Check className="size-4" strokeWidth={3} />
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </ModalBody>
      <ModalFooter className="border-t bg-white">
        <Button variant="outline" onClick={() => setIsOpen(false)}>
          Cancel
        </Button>
        {isOnTrial ? (
          <Button
            onClick={() => {
              setIsOpen(false);
              onUpgradeClick?.();
            }}
          >
            Buy credit
          </Button>
        ) : (
          <Button
            onClick={handleConfirm}
            disabled={!selectedPack || Boolean(purchasingPackId)}
          >
            {purchasingPackId
              ? "Processing…"
              : selectedPack
                ? selectedPackDue === 0
                  ? `Get ${selectedPack.credits} credits for $0.00`
                  : `Purchase for $${selectedPackDue.toFixed(2)}`
                : "Purchase"}
          </Button>
        )}
      </ModalFooter>
    </Modal>
  );
}

function CreditBreakdown({ summary, walletSummary }) {
  const free = summary.free_credits_remaining ?? 0;
  const paid = summary.paid_credits_remaining ?? 0;
  const wallet = walletSummary?.formatted_available_credit ?? "$0.00";
  const periodEnd = summary.period_end
    ? new Date(summary.period_end).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })
    : null;

  return (
    <div className="grid grid-cols-1 gap-3 rounded-lg border border-neutral-200 bg-neutral-50 p-3 sm:grid-cols-3">
      <div>
        <p className="text-xs tracking-wider text-neutral-500 uppercase">
          Monthly free
        </p>
        <p className="mt-1 text-lg font-semibold text-neutral-900">{free}</p>
        <p className="mt-0.5 text-[11px] text-neutral-500">
          {periodEnd ? `Expires ${periodEnd}` : "Resets monthly"}
        </p>
      </div>
      <div>
        <p className="text-xs tracking-wider text-neutral-500 uppercase">
          Purchased
        </p>
        <p className="mt-1 text-lg font-semibold text-neutral-900">{paid}</p>
        <p className="mt-0.5 text-[11px] text-neutral-500">Never expire</p>
      </div>
      <div>
        <p className="text-xs tracking-wider text-neutral-500 uppercase">
          Wallet credit
        </p>
        <p className="mt-1 text-lg font-semibold text-neutral-900">{wallet}</p>
        <p className="mt-0.5 text-[11px] text-neutral-500">
          Applies before your card is charged
        </p>
      </div>
    </div>
  );
}
