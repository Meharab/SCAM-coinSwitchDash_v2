"use client";

import React, { useEffect, useState } from "react";
import { Modal, ModalBody, ModalTitle } from "@/components/ui/modal";
import {
  Elements,
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import useApi from "@/hooks/useApi";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CreditCard, Loader2, Lock, Pencil } from "lucide-react";
import { trackSubscriptionPurchase } from "@/lib/gtag";
import { SupportedCardBrands, CardBrandLogo } from "@/components/billing/CardBrandIcons";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY);

const cardStyle = {
  style: {
    base: {
      fontSize: "14px",
      color: "#1a1a1a",
      "::placeholder": { color: "#a0a0a0" },
    },
    invalid: { color: "#e5424d" },
  },
};

function CardField({ label, children }) {
  return (
    <div className="space-y-2">
      <div className="text-md font-medium text-neutral-700">{label}</div>
      <div className="rounded-sm border border-neutral-300 bg-white px-3 py-2.5">
        {children}
      </div>
    </div>
  );
}

const parseAmount = (amount) => {
  const value = Number(String(amount ?? 0).replace(/[^0-9.-]+/g, ""));

  return Number.isFinite(value) ? value : 0;
};

function PlanModal({
  isOpen,
  setIsOpen,
  selectedPlan,
  currentActivePlan,
  hasPaymentMethod,
  defaultPaymentMethod,
}) {
  const api = useApi();
  const { data: session, update } = useSession();
  const stripe = useStripe();
  const elements = useElements();
  const [loader, setLoader] = useState(false);
  const [preview, setPreview] = useState(null);
  const [previewLoader, setPreviewLoader] = useState(false);

  const canPurchaseCurrentTrialPlan =
    selectedPlan?.id === currentActivePlan?.id &&
    selectedPlan?.is_on_trial &&
    !currentActivePlan?.is_subscribed;
  const isCurrentPlan =
    selectedPlan?.id === currentActivePlan?.id && !canPurchaseCurrentTrialPlan;
  const isPaidPlan = Number(selectedPlan?.price || 0) > 0;
  const planAmount = Number(selectedPlan?.price || 0);
  const isChange = Boolean(currentActivePlan?.is_subscribed);
  const currency = preview?.currency || selectedPlan?.currency_symbol || "$";
  const currentPlanAmount = Number(currentActivePlan?.price || 0);
  const isDowngrade = isChange && planAmount < currentPlanAmount;
  const fallbackUpgradeDue = Math.max(0, planAmount - currentPlanAmount);
  const walletAppliedAmount = isChange
    ? parseAmount(preview?.wallet_applied)
    : Math.min(Number(currentActivePlan?.wallet_credit_amount || 0), planAmount);
  const amountToPay = isChange
    ? isDowngrade
      ? planAmount
      : parseAmount(preview?.total_due_now ?? Math.max(0, fallbackUpgradeDue - walletAppliedAmount))
    : Math.max(0, planAmount - walletAppliedAmount);
  const totalDueToday = amountToPay;
  const currentPlanCreditAmount =
    isChange && !isDowngrade
      ? parseAmount(preview?.already_paid ?? currentPlanAmount)
      : 0;

  const [showCardOverride, setShowCardOverride] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setShowCardOverride(false);
    }
  }, [isOpen]);

  const needsCard =
    isPaidPlan && totalDueToday > 0 && (!hasPaymentMethod || showCardOverride);

  useEffect(() => {
    let isMounted = true;

    async function fetchPreview() {
      if (!isOpen || !isChange || !selectedPlan?.id) {
        setPreview(null);
        return;
      }

      setPreviewLoader(true);
      try {
        const { data, error } = await api.post("/api/plan/preview-change", {
          pricing_plan_id: selectedPlan.id,
        });

        if (!error && isMounted) {
          setPreview(data?.data ?? null);
        }
      } finally {
        if (isMounted) {
          setPreviewLoader(false);
        }
      }
    }

    fetchPreview();

    return () => {
      isMounted = false;
    };
  }, [api, isChange, isOpen, selectedPlan?.id]);

  const resolvePaymentMethod = async () => {
    if (!needsCard) return null;
    if (!stripe || !elements) throw new Error("Payment form is still loading.");

    const cardElement = elements.getElement(CardNumberElement);
    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card: cardElement,
    });

    if (error) {
      throw new Error(error.message);
    }

    return paymentMethod.id;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isCurrentPlan) return;

    setLoader(true);
    try {
      const paymentMethod = await resolvePaymentMethod();
      const endpoint = isChange
        ? selectedPlan?.is_downgrade
          ? "/api/plan/confirm-downgrade"
          : "/api/plan/confirm-upgrade"
        : "/api/business/subscribe";

      const { data } = await api.post(endpoint, {
        pricing_plan_id: selectedPlan.id,
        payment_method: paymentMethod,
      });

      await update({
        ...session,
        business: {
          ...session?.business,
          pricing_plan: data?.data?.pricing_plan || data?.data?.new_plan,
          entitlements: data?.data?.entitlements,
          trial_ends_at: data?.data?.trial_ends_at,
        },
        pricing_plan: data?.data?.pricing_plan || data?.data?.new_plan,
        entitlements: data?.data?.entitlements,
        has_plan: data?.data?.has_plan ?? session?.has_plan,
      });

      toast.success(data.message);
      setIsOpen(1, false);
      trackSubscriptionPurchase({
        plan_id: selectedPlan?.id,
        plan_name: selectedPlan?.title,
        value: Number(selectedPlan?.price || 0),
        currency: "USD",
      });
    } catch (error) {
      toast.error(error?.message || "Failed to update plan");
    } finally {
      setLoader(false);
    }
  };

  return (
    <div className="p-8">
      <Modal
        className="z-60 m-auto max-w-xl overflow-hidden"
        showModal={isOpen}
        setShowModal={() => setIsOpen(0, false)}
      >
        <ModalTitle
          className="text-lg font-semibold ml-0.5"
          title={
            isCurrentPlan
              ? "Current plan"
              : `${isChange ? "Change" : "Choose"} ${selectedPlan?.title}`
          }
          onClose={() => setIsOpen(0, false)}
        />
        <ModalBody>
          <form onSubmit={handleSubmit} className="space-y-6 px-6 pb-6">
            <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-base font-medium text-neutral-900">
                    {selectedPlan?.title}
                  </div>
                  <div className="mt-1 text-md text-neutral-600">
                    {selectedPlan?.description}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-medium text-neutral-900">
                    {selectedPlan?.currency_symbol}
                    {selectedPlan?.price}
                  </div>
                  <div className="text-xs text-neutral-500">
                    {selectedPlan?.period}
                  </div>
                </div>
              </div>
            </div>



            <Separator />

            <div className="space-y-3 text-md text-neutral-700">
              <div className="flex justify-between">
                <span>Base plan</span>
                <span>
                  {selectedPlan?.currency_symbol}
                  {selectedPlan?.price}
                </span>
              </div>
              {currentPlanCreditAmount > 0 && (
                <div className="flex justify-between">
                  <span>Current plan credit</span>
                  <span>
                    -{currency}
                    {currentPlanCreditAmount.toFixed(2)}
                  </span>
                </div>
              )}
              {walletAppliedAmount > 0 && (
                <div className="flex justify-between">
                  <span>Wallet credit</span>
                  <span>
                    -{currency}
                    {walletAppliedAmount.toFixed(2)}
                  </span>
                </div>
              )}
              <div className="flex justify-between font-medium text-neutral-900">
                <span>Total due today</span>
                <span>
                  {currency}
                  {totalDueToday.toFixed(2)}
                </span>
              </div>
            </div>

            {needsCard ? (
              <div className="space-y-4 border border-neutral-200 rounded-md p-4 bg-white">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-neutral-900 text-md">
                    Payment method
                  </span>
                  {hasPaymentMethod && (
                    <button
                      type="button"
                      className="text-md cursor-pointer text-neutral-600 hover:text-neutral-900 underline underline-offset-4 font-medium"
                      onClick={() => setShowCardOverride(false)}
                    >
                      Use saved card
                    </button>
                  )}
                </div>
                <CardField label="Card number">
                  <CardNumberElement
                    options={{ ...cardStyle, showIcon: true }}
                  />
                </CardField>
                <div className="grid grid-cols-2 gap-4">
                  <CardField label="Expiry">
                    <CardExpiryElement options={cardStyle} />
                  </CardField>
                  <CardField label="CVC">
                    <CardCvcElement options={cardStyle} />
                  </CardField>
                </div>
                <div className="flex items-center justify-between gap-3 pt-2">
                  <SupportedCardBrands />
                  <div className="flex items-center gap-1.5 text-xs text-neutral-500 font-medium">
                    <Lock className="size-3.5 text-neutral-400 shrink-0" />
                    <span>Secured by</span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/stripe-blurple.svg" alt={"stripe"} className="h-4 w-auto" />
                  </div>
                </div>
              </div>
            ) : (
              totalDueToday > 0 && hasPaymentMethod && defaultPaymentMethod && (() => {
                const card = defaultPaymentMethod.card || defaultPaymentMethod;
                const brand = card.display_brand || card.brand;
                const last4 = card.last4;
                const expMonth = card.exp_month;
                const expYear = card.exp_year;
                const expMonthPadded = expMonth
                  ? String(expMonth).padStart(2, "0")
                  : null;
                return (
                  <div className="rounded-md border border-neutral-200 bg-neutral-50/50 px-4 py-3 flex items-center justify-between">
                    <div className="flex-1">
                      <div className="text-sm tracking-wide font-medium text-neutral-800 mb-2">
                        Payment method
                      </div>
                      <div className="flex items-center gap-3">
                        <CardBrandLogo
                          brand={brand}
                          className="h-6 w-auto"
                          fallback={<CreditCard className="size-6 text-neutral-600" />}
                        />
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <span className="capitalize font-medium text-neutral-900 text-md">
                              {brand}
                            </span>
                            <span className="text-neutral-400 text-xs flex gap-0.5 items-center">
                              <span>●</span><span>●</span><span>●</span><span>●</span>
                            </span>
                            <span className="font-medium text-neutral-900 text-md">
                              {last4}
                            </span>
                          </div>
                          {expMonthPadded && expYear && (
                            <span className="text-xs text-neutral-600">
                              Expires {expMonthPadded}/{expYear}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="text-neutral-500 hover:text-neutral-800 p-1 rounded-md hover:bg-neutral-100 transition-colors"
                      onClick={() => setShowCardOverride(true)}
                    >
                      <Pencil className="size-4" />
                    </button>
                  </div>
                );
              })()
            )}
            <div className="flex justify-end gap-3">
              <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsOpen(0, false)}
              >
                Cancel
              </Button>
              <Button
                  type="submit"
                  disabled={loader || isCurrentPlan}
              >
                {loader && <Loader2 className="animate-spin" />}
                Confirm
              </Button>
            </div>
          </form>
        </ModalBody>
      </Modal>
    </div>
  );
}

export default function UpgradePlanModal(props) {
  return (
    <Elements stripe={stripePromise}>
      <PlanModal {...props} />
    </Elements>
  );
}
