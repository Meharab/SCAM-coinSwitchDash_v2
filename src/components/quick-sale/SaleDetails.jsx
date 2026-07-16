import {
  Phone,
  EllipsisVertical,
  BanknoteArrowDown,
  Info,
  Mail,
  Cake,
  UserPlus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  cn,
  formatCurrency,
  formatPhoneNumber,
  getFullName,
} from "@/lib/utils";
import React from "react";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { toast } from "sonner";
import useApi from "@/hooks/useApi";
import { ClientAvatar } from "@/components/ui/client-avatar";
import { DeletedBadge } from "@/components/ui/deleted-badge";
import { usePermissions } from "@/hooks/usePermissions";
import { RightSidebarHeader } from "@/components/layout/RightSidebarHeader";

export function SaleDetails({
  form,
  packageSummary,
  handleClose,
  onRefund,
  editId,
  isRefundModalOpen = false,
  splitLayout = false,
}) {
  const { can } = usePermissions();
  const api = useApi();
  const [loading, setLoading] = React.useState(false);

  const cartPayment = form.watch("cart_payment");
  const depositPayments = form.watch("deposit_payments") || [];
  const quickSalesItems = form.watch("quickSalesItems");
  const clientDetail = form.watch("selected_client");
  const refunds = form.watch("refunds");
  const isRefundable = form.watch("is_refundable");
  const details = form.watch();

  const canRefund = can("issue_refunds");
  const canEditCheckout = can("checkout_clients");
  const isAppointmentSale = details?.type === "appointments";
  const showSplitLayout = splitLayout && isAppointmentSale;

  const getItemProviderName = (item) =>
    getFullName(item?.user?.first_name, item?.user?.last_name) ||
    item?.user_name ||
    item?.provider_name ||
    item?.provider?.name ||
    getFullName(item?.provider?.first_name, item?.provider?.last_name);

  const paymentRows = [
    ...depositPayments.map((depositPayment, index) => ({
      id: `deposit_${depositPayment?.id || index}`,
      label:
        depositPayments.length > 1
          ? `Deposit payment ${index + 1}`
          : "Deposit payment",
      amount: depositPayment?.amount,
      createdDate: depositPayment?.created_date,
      paymentMode: depositPayment?.payment_mode,
    })),
    ...(Number(cartPayment?.amount || 0) > 0
      ? [
          {
            id: "cart",
            label:
              isAppointmentSale && depositPayments.length > 0
                ? "Cart payment"
                : "Payment",
            amount: cartPayment?.amount,
            createdDate: cartPayment?.created_date,
            paymentMode: cartPayment?.payment_mode,
          },
        ]
      : []),
  ];

  const rows = [
    {
      id: "subtotal",
      label: "Subtotal",
      rawValue: packageSummary?.subtotal,
    },
    {
      id: "discount",
      label: "Cart discount",
      rawValue: packageSummary?.discount,
    },
    {
      id: "tax",
      label: "Taxes",
      rawValue: packageSummary?.tax,
      icon: true,
      tooltip:
        "Taxes are calculated based on the subtotal and the tax rates set by the merchant.",
    },
    {
      id: "tip",
      label: "Tip",
      rawValue: packageSummary?.tip_amount,
      icon: true,
      tooltip:
        "Tip are calculated subtotals before discounts or fees.",
    },
    ...(!isRefundModalOpen && Number(packageSummary?.refund_due_amount || 0) > 0
      ? [
          {
            id: "refund_due",
            label: "Refund due",
            rawValue: packageSummary?.refund_due_amount,
            icon: true,
            tooltip:
              "This is the amount that should be refunded back to the customer because the final total is lower than what was already paid.",
          },
        ]
      : []),
    {
      id: "total",
      label: "Total",
      rawValue: packageSummary?.total,
      bold: true,
    },
  ].filter((row) => row.rawValue != null && row.rawValue !== 0);

  const sendCartPaymentReceipt = async () => {
    try {
      setLoading(true);
      const { data } = await api.get(
        `/api/send-cart-payment-receipt/${editId}`,
      );

      if (data?.message) {
        toast.success("Receipt sent successfully");
        handleClose(null);
      }
    } catch (error) {
      toast.error("Failed to send receipt");
    } finally {
      setLoading(false);
    }
  };

  const renderClientSummary = () => (
    <>
      <div className="mt-5 border-b px-4 pb-6 md:px-6 lg:mt-8">
        <div className="text-center">
          <ClientAvatar
            imageUrl={clientDetail?.profile_image}
            name={getFullName(
              clientDetail?.first_name,
              clientDetail?.last_name,
            )}
            shape="square"
            size="xxl"
            className="mx-auto"
          />
          <div className="mt-4">
            <p className="text-[17px]">
              {getFullName(clientDetail?.first_name, clientDetail?.last_name)}
            </p>
            <p className="text-neutral-600">{clientDetail?.email}</p>
          </div>
        </div>
      </div>

      <div className="my-6 space-y-4 px-4 md:px-6 lg:mt-8">
        <div className="flex gap-3">
          <Phone className="size-5 text-neutral-800" />
          <p className="text-neutral-900">
            {formatPhoneNumber(clientDetail?.phone)}
          </p>
        </div>

        {clientDetail?.date_of_birth ? (
          <div className="flex gap-3">
            <Cake className="size-5 text-neutral-800" />
            <p className="text-neutral-900">{clientDetail.date_of_birth}</p>
          </div>
        ) : null}

        {clientDetail?.created_date ? (
          <div className="flex gap-3">
            <UserPlus className="size-5 text-neutral-800" />
            <p className="text-neutral-900">
              Created {clientDetail.created_date}
            </p>
          </div>
        ) : null}
      </div>
    </>
  );

  const renderItems = () => (
    <div className="space-y-2 px-4 md:px-6">
      {quickSalesItems?.map((item, index) => (
        <div
          key={item?.uid ?? index}
          className="flex items-start justify-between gap-3 py-2.5"
        >
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline gap-2">
              <span className="shrink-0 text-base font-medium text-neutral-500">
                {item.quantity}x
              </span>
              <p className="min-w-0 text-base leading-6 font-semibold text-neutral-900">
                {item?.name ?? item?.product_name}
              </p>
            </div>
            {getItemProviderName(item) ? (
              <p className="pl-6 text-sm text-neutral-500">
                with {getItemProviderName(item)}
              </p>
            ) : null}
          </div>

          <span className="shrink-0 pt-0.5 text-base font-medium text-neutral-900">
            {formatCurrency(item?.price ?? item?.retail_cost)}
          </span>
        </div>
      ))}
    </div>
  );

  const renderSummaryRows = () => (
    <div className="divide-y">
      {rows.map((row, index) => (
        <div key={index} className="flex justify-between px-4 py-3 md:px-6">
          <span
            className={cn(
              "flex items-center gap-1 text-neutral-900",
              row.bold ? "font-semibold" : "font-medium",
            )}
          >
            {row.label}
            {row.icon && row.tooltip && (
              <TooltipProvider delayDuration={200}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Info className="size-4 cursor-pointer text-neutral-400" />
                  </TooltipTrigger>
                  <TooltipContent
                    side="top"
                    className="text-xs whitespace-nowrap"
                  >
                    {row.tooltip}
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
          </span>
          <span
            className={cn(
              "text-neutral-900",
              row.bold ? "font-semibold" : "font-medium",
            )}
          >
            {formatCurrency(row.rawValue)}
          </span>
        </div>
      ))}
    </div>
  );

  const renderPaymentInfo = () => (
    <>
      {paymentRows.map((payment) => (
        <div key={payment.id} className="space-y-1 px-4 md:px-6">
          <div className="flex items-center justify-between font-medium text-neutral-900">
            <span>{payment.label}</span>
            <span>{formatCurrency(payment.amount)}</span>
          </div>
          <div className="flex items-center justify-between text-sm text-neutral-600">
            <span>{payment.createdDate || "-"}</span>
            <span className="capitalize">{payment.paymentMode || "-"}</span>
          </div>
        </div>
      ))}

      {refunds?.length > 0 &&
        refunds.map((refund, index) => (
          <div key={refund?.id || index} className="space-y-1 px-4 md:px-6">
            <div className="flex items-center justify-between font-medium text-neutral-900">
              <span>Refund</span>
              <span>{formatCurrency(refund?.amount)}</span>
            </div>

            <div className="flex items-center justify-between text-sm text-neutral-600">
              <span>{refund?.created_date}</span>&nbsp;
              <span className="capitalize">{refund?.mode || "-"}</span>
            </div>

            {(refund?.reason || refund?.note) && (
              <div className="text-sm text-neutral-600">
                {refund?.reason && <p>Reason: {refund.reason}</p>}
                {refund?.note && <p>Note: {refund.note}</p>}
              </div>
            )}
          </div>
        ))}
    </>
  );

  return (
    <div className={cn("flex h-full flex-col", "md:min-w-md")}>
      {/* Header */}
      <RightSidebarHeader
        title={
          details?.type === "appointments"
            ? "Completed Appointment"
            : "Sales details"
        }
        onClose={handleClose}
      />

      {/* Body */}
      <div
        className={cn(
          "flex-1 overflow-y-auto py-4 md:py-6",
          showSplitLayout
            ? "p-0 lg:flex lg:overflow-hidden lg:py-0"
            : "space-y-6",
        )}
      >
        {showSplitLayout ? (
          <>
            <div className="w-full border-b lg:w-md lg:shrink-0 lg:overflow-y-auto lg:border-r lg:border-b-0">
              {renderClientSummary()}
            </div>

            <div className="flex min-w-0 flex-1 flex-col lg:overflow-hidden">
              <div className="flex-1 overflow-y-auto">
                <div className="p-4 md:p-6">{renderItems()}</div>
                <Separator />
                {renderSummaryRows()}
                <Separator />
                <div className="py-4 md:py-6">{renderPaymentInfo()}</div>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-start justify-between px-4 md:px-6">
              <div className="flex items-center gap-3">
                <ClientAvatar
                  imageUrl={clientDetail?.profile_image}
                  name={getFullName(
                    clientDetail?.first_name,
                    clientDetail?.last_name,
                  )}
                  size="xxl"
                />
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <p className="text-2xl font-medium text-neutral-900">
                      {getFullName(
                        clientDetail?.first_name,
                        clientDetail?.last_name,
                      )}
                    </p>
                    {clientDetail?.is_deleted ? <DeletedBadge /> : null}
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-neutral-600">
                    <Mail className="size-4" />
                    {clientDetail?.email}
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-neutral-600">
                    <Phone className="size-4" />
                    {formatPhoneNumber(clientDetail?.phone)}
                  </div>
                </div>
              </div>
            </div>
            <Separator />
            {renderItems()}
            <Separator />
            {renderSummaryRows()}
            <Separator />
            {renderPaymentInfo()}
          </>
        )}
      </div>

      {/* Footer */}
      <div className="mt-auto flex shrink-0 gap-2 border-t border-neutral-200 bg-white px-4 py-4 md:px-6">
        {Boolean(isRefundable) && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="h-10 md:h-11">
                <EllipsisVertical className="size-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={onRefund}
                className="!text-base"
                disabled={!canRefund}
              >
                <BanknoteArrowDown className="mr-2 size-4" /> Refund
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}

        <Button
          className="h-10 flex-1 md:h-11"
          onClick={sendCartPaymentReceipt}
          disabled={!canEditCheckout}
        >
          Send receipt
        </Button>
      </div>
    </div>
  );
}
