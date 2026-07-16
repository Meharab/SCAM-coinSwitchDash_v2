import {
  Modal,
  ModalBody,
  ModalFooter,
  ModalTitle,
} from "@/components/ui/modal";
import { cn, formatCurrency } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import React, { useEffect, useMemo, useState } from "react";
import useApi from "@/hooks/useApi";
import { toast } from "sonner";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

export const RefundAmountModal = ({
  refundData,
  setIsOpen,
  isOpen,
  editId,
  fetchCartShow,
  fetchSalesHistory,
}) => {
  const api = useApi();
  const [loading, setLoading] = useState(false);
  const isConfirmOnly = Boolean(refundData?.confirm_only);

  const maxRefundAmount = refundData?.refund_amount ?? 0;
  const refundSummary = refundData?.refund_summary || null;
  const onlineRefundableAmount =
    Number(refundSummary?.deposit_refundable_amount || 0) +
    (refundSummary?.cart_payment_mode === "online"
      ? Number(refundSummary?.cart_payment_refundable_amount || 0)
      : 0);
  const shouldShowRefundMethod =
    onlineRefundableAmount > 0 ||
    Number(refundSummary?.waivable_amount || 0) > 0;
  const hasOriginalOnlinePayment =
    Number(refundSummary?.paid_online_amount || 0) > 0;

  const formSchema = useMemo(
    () =>
      z.object({
        mode: isConfirmOnly
          ? z.literal("original_payment_methods")
          : z.enum(["original_payment_methods", "cash"]),
        amount: isConfirmOnly
          ? z.coerce
              .number({ invalid_type_error: "Amount must be a number" })
              .gt(0, "Amount must be greater than 0")
              .lte(
                maxRefundAmount,
                `
Max refundable amount should not exceed  ${maxRefundAmount.toFixed(2)}`,
              )
          : z.coerce
              .number({ invalid_type_error: "Amount must be a number" })
              .gt(0, "Amount must be greater than 0")
              .lte(
                maxRefundAmount,
                `
Max refundable amount should not exceed  ${maxRefundAmount.toFixed(2)}`,
              ),
        reason: isConfirmOnly
          ? z
              .string()
              .trim()
              .min(1, "Reason is required")
              .max(255, "Reason is too long")
          : z.string().trim().max(255, "Reason is too long").optional(),
        note: isConfirmOnly
          ? z.string().trim().max(1000, "Note is too long").optional()
          : z.string().trim().max(1000, "Note is too long").optional(),
      }),
    [isConfirmOnly, maxRefundAmount],
  );;

  const form = useForm({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    defaultValues: {
      mode: "original_payment_methods",
      amount: 0,
      reason: "",
      note: "",
    },
  });
  const currentRefundAmount = form.watch("amount");
  const currentRefundMode = form.watch("mode");

  const refundBreakdown = useMemo(() => {
    const requestedAmount = Number(currentRefundAmount || 0);
    const normalizedAmount = Math.max(
      0,
      Math.min(requestedAmount, Number(maxRefundAmount || 0)),
    );

    if (currentRefundMode === "cash") {
      return {
        mode: "cash",
        depositRefund: 0,
        cartPaymentRefund: 0,
        manualRefund: normalizedAmount,
        waivedAmount: 0,
        cartPaymentMode: refundSummary?.cart_payment_mode || "cash",
      };
    }

    const depositRefund = Math.min(
      normalizedAmount,
      Number(refundSummary?.deposit_refundable_amount || 0),
    );

    const afterDeposit = normalizedAmount - depositRefund;

    const cartPaymentRefund = Math.min(
      afterDeposit,
      Number(refundSummary?.cart_payment_refundable_amount || 0),
    );

    const afterCartPayment = afterDeposit - cartPaymentRefund;

    const waivedAmount = Math.min(
      afterCartPayment,
      Number(refundSummary?.waivable_amount || 0),
    );

    return {
      mode: "original_payment_methods",
      depositRefund,
      cartPaymentRefund,
      manualRefund: 0,
      waivedAmount,
      cartPaymentMode: refundSummary?.cart_payment_mode || "cash",
    };
  }, [currentRefundAmount, currentRefundMode, maxRefundAmount, refundSummary]);

  useEffect(() => {
    if (isOpen && refundData) {
      form.reset({
        mode: isConfirmOnly
          ? "original_payment_methods"
          : shouldShowRefundMethod
            ? (refundData?.refund_mode ?? "original_payment_methods")
            : "cash",
        amount: Number(refundData?.refund_amount.toFixed(2)) ?? 0,
        reason:
          refundData?.reason ||
          (isConfirmOnly ? "Refund due to checkout adjustment" : ""),
        note: "",
      });
    }
  }, [isConfirmOnly, isOpen, refundData, form, shouldShowRefundMethod]);

  const handleRefundCart = async (values) => {
    if (!editId) return;

    try {
      setLoading(true);

      const payload = {
        mode: values.mode,
        amount: values.amount,
        reason: values.reason || null,
        note: values.note || null,
      };

      const { data } = await api.post(
        `/api/cart/refund-payment/${editId}`,
        payload,
      );

      if (data) {
        toast.success("Refunded payment successfully.");
        fetchCartShow(editId);
        fetchSalesHistory?.();
        setIsOpen(false);
      }
    } catch (error) {
      toast.error("Failed to refund payment");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      showModal={isOpen}
      setShowModal={() => setIsOpen(false)}
      className="z-[60] mx-auto flex max-h-[calc(100dvh-32px)] max-w-xl flex-col overflow-hidden md:max-h-[calc(100dvh-80px)]"
    >
      <ModalTitle
        title={isConfirmOnly ? "Do you want to give refund?" : "Issue refund"}
        onClose={() => setIsOpen(false)}
      />

      <Form {...form}>
        <form
          id="refund-amount-form"
          onSubmit={form.handleSubmit(handleRefundCart)}
          className="flex min-h-0 flex-1 flex-col"
        >
          <ModalBody
            className={cn("min-h-0 flex-1 overflow-y-auto px-4 py-4 md:px-6")}
          >
            <div className="space-y-4">
              {isConfirmOnly ? (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-neutral-900">
                      Refund reason
                    </p>
                    <p className="text-sm text-neutral-600">
                      {refundData?.reason}
                    </p>
                  </div>

                  <div className="rounded-xl border bg-neutral-50 p-4">
                    <p className="text-sm font-medium text-neutral-900">
                      Refund amount
                    </p>
                    <p className="mt-1 text-sm text-neutral-600">
                      {formatCurrency(maxRefundAmount)}
                    </p>
                  </div>
                </div>
              ) : shouldShowRefundMethod ? (
                <FormField
                  control={form.control}
                  name="mode"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>Refund Method</FormLabel>
                      <FormControl>
                        <RadioGroup
                          value={field.value}
                          onValueChange={field.onChange}
                          className="gap-2"
                        >
                          <label className="flex cursor-pointer items-start gap-3 rounded-xl border p-3">
                            <RadioGroupItem
                              value="original_payment_methods"
                              className="mt-1"
                            />
                            <div className="space-y-1">
                              <p className="text-sm font-medium text-neutral-900">
                                Original payment methods
                              </p>
                              <p className="text-sm text-neutral-600">
                                Refund to Stripe where possible, refund cash
                                payments manually, and waive any unpaid balance.
                              </p>
                            </div>
                          </label>

                          <label className="flex cursor-pointer items-start gap-3 rounded-xl border p-3">
                            <RadioGroupItem value="cash" className="mt-1" />
                            <div className="space-y-1">
                              <p className="text-sm font-medium text-neutral-900">
                                Cash refund
                              </p>
                              <p className="text-sm text-neutral-600">
                                Record this entire refund as cash/manual,
                                without sending anything back through Stripe.
                              </p>
                            </div>
                          </label>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ) : (
                <div className="rounded-xl border bg-neutral-50 p-4">
                  <p className="text-sm font-medium text-neutral-900">
                    Refund method
                  </p>
                  <p className="mt-1 text-sm text-neutral-600">
                    {hasOriginalOnlinePayment
                      ? "The remaining refundable amount is cash-only because the online refundable amount has already been fully refunded."
                      : "This payment was collected fully in cash, so the refund will be recorded as a cash/manual refund."}
                  </p>
                </div>
              )}

              {!isConfirmOnly && (
                <>
                  <FormField
                    control={form.control}
                    name="amount"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input
                            label="Refund Amount"
                            type="number"
                            {...field}
                            value={field.value ?? ""}
                          />
                        </FormControl>

                        {form.formState.errors.amount ? (
                          <FormMessage />
                        ) : (
                          <p className="mt-2 text-sm text-neutral-600">
                            Max refundable amount: ${maxRefundAmount.toFixed(2)}
                          </p>
                        )}
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="reason"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input
                            label="Refund reason"
                            // placeholder="Example: Client requested a refund"
                            {...field}
                            value={field.value ?? ""}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="note"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Textarea
                            label="Refund note"
                            // placeholder="Optional note shown in the refund email"
                            {...field}
                            value={field.value ?? ""}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </>
              )}

              {refundSummary && (
                <div className="space-y-3 rounded-xl border bg-neutral-50 p-4">
                  <p className="text-sm font-medium text-neutral-900">
                    Refund breakdown
                  </p>

                  <div className="space-y-2 text-sm text-neutral-700">
                    {refundBreakdown.manualRefund > 0 && (
                      <div className="flex items-center justify-between gap-3">
                        <span>Refund manually in cash</span>
                        <span className="font-medium">
                          {formatCurrency(refundBreakdown.manualRefund)}
                        </span>
                      </div>
                    )}

                    {refundBreakdown.depositRefund > 0 && (
                      <div className="flex items-center justify-between gap-3">
                        <span>Deposit refunded to Stripe</span>
                        <span className="font-medium">
                          {formatCurrency(refundBreakdown.depositRefund)}
                        </span>
                      </div>
                    )}

                    {refundBreakdown.cartPaymentRefund > 0 && (
                      <div className="flex items-center justify-between gap-3">
                        <span>
                          Checkout refunded{" "}
                          {refundBreakdown.cartPaymentMode === "online"
                            ? "to Stripe"
                            : "manually in salon"}
                        </span>
                        <span className="font-medium">
                          {formatCurrency(refundBreakdown.cartPaymentRefund)}
                        </span>
                      </div>
                    )}

                    {refundBreakdown.waivedAmount > 0 && (
                      <div className="flex items-center justify-between gap-3">
                        <span>Remaining amount waived</span>
                        <span className="font-medium">
                          {formatCurrency(refundBreakdown.waivedAmount)}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-1 text-xs text-neutral-600">
                    {Number(refundSummary.money_refundable_amount || 0) > 0 &&
                      currentRefundMode === "original_payment_methods" && (
                        <p>
                          Money refundable from paid amounts:{" "}
                          {formatCurrency(
                            Number(refundSummary.money_refundable_amount || 0),
                          )}
                        </p>
                      )}

                    {Number(refundSummary.cash_refundable_amount || 0) > 0 &&
                      currentRefundMode === "cash" && (
                        <p>
                          Cash refundable amount available:{" "}
                          {formatCurrency(
                            Number(refundSummary.cash_refundable_amount || 0),
                          )}
                        </p>
                      )}

                    {Number(refundSummary.waivable_amount || 0) > 0 &&
                      currentRefundMode === "original_payment_methods" && (
                        <p>
                          Unpaid balance available to waive:{" "}
                          {formatCurrency(
                            Number(refundSummary.waivable_amount || 0),
                          )}
                        </p>
                      )}
                  </div>
                </div>
              )}

              {!isConfirmOnly && (
                <p className="pb-8 text-sm text-neutral-600">
                  {currentRefundMode !== "cash" &&
                    "Online payments are refunded back to the original card, cash payments should be refunded manually, and any unpaid portion is waived instead of being sent as a money refund."}
                </p>
              )}
            </div>
          </ModalBody>

          <ModalFooter className="shrink-0">
            {isConfirmOnly ? (
              <div className="flex w-full gap-2">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={() => setIsOpen(false)}
                  disabled={loading}
                >
                  No
                </Button>
                <Button
                  type="submit"
                  form="refund-amount-form"
                  className="flex-1"
                  disabled={loading}
                >
                  {loading ? "Processing..." : "Yes, refund"}
                </Button>
              </div>
            ) : (
              <Button
                type="submit"
                form="refund-amount-form"
                disabled={loading}
              >
                {loading ? "Processing..." : "Refund"}
              </Button>
            )}
          </ModalFooter>
        </form>
      </Form>
    </Modal>
  );;;;;;;;;;;;;;;;;;;
};
