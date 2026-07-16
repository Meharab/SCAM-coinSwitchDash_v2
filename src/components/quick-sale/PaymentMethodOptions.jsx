"use client";

import Link from "next/link";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CreditCard, Info, MoreVertical } from "lucide-react";

export function PaymentMethodOptions({
  paymentMethods = [],
  isStripeConnected,
  onSelect,
  onClose,
}) {
  return (
    <>
      {!isStripeConnected && (
        <div className="mb-2 flex items-start gap-2 rounded-lg bg-blue-50 p-3">
          <Info className="mt-0.5 size-4 shrink-0 text-blue-500" />
          <p className="text-sm text-neutral-700">
            You’re almost ready!{" "}
            <Link
              href="/settings/business/client-billing-settings"
              className="cursor-pointer font-medium underline"
            >
              Connect Stripe
            </Link>
            &nbsp;to start accepting payments and unlock more payment methods.
          </p>
        </div>
      )}

      <TooltipProvider>
        <div className="space-y-1">
          {paymentMethods.map((method) => {
            const isDisabled = method.disabled === true;

            const button = (
              <button
                key={method.id}
                disabled={isDisabled}
                onClick={() => {
                  onSelect?.(method);
                  onClose?.(false);
                }}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left",
                  isDisabled
                    ? "cursor-not-allowed opacity-40"
                    : "cursor-pointer hover:bg-neutral-100",
                )}
              >
                <method.icon className="size-5 shrink-0 text-neutral-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-neutral-900">
                    {method.label}
                  </p>
                </div>
              </button>
            );

            if (isDisabled) {
              return (
                <Tooltip key={method.id}>
                  <TooltipTrigger asChild>
                    <span className="block">{button}</span>
                  </TooltipTrigger>
                  <TooltipContent>
                    Connect Stripe to enable this payment method
                  </TooltipContent>
                </Tooltip>
              );
            }

            return button;
          })}
        </div>
      </TooltipProvider>
    </>
  );
}

export function PayNowWithActions({ onPayNow, onChangePaymentMethod }) {
  return (
    <div className="flex flex-1 items-center gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="h-10 w-10 shrink-0"
          >
            <MoreVertical className="size-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" side="top">
          <DropdownMenuItem onClick={onChangePaymentMethod}>
            <CreditCard className="size-4" />
            Change payment method
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Button className="h-10 flex-1 md:h-11" onClick={onPayNow}>
        Pay Now
      </Button>
    </div>
  );;
}
