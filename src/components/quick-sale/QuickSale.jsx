import {
  Phone,
  X,
  Pencil,
  Banknote,
  CreditCard,
  ChevronUp,
  CheckCircle2,
  Cake,
  UserPlus,
  Plus,
  Search,
  ArrowLeft,
  PlusCircle,
  ShoppingBag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import React, { useEffect, useState } from "react";
import { FormProvider } from "react-hook-form";
import {
  cn,
  formatCurrency,
  formatMinutes,
  formatPhoneNumber,
  getFullName,
  getProviderValue,
  getTaxLabel,
  normalizeItemsProviderIds,
} from "@/lib/utils";
import { mapLocationOption, useLocations } from "@/hooks/useLocations";

const getGenderLabel = (value) =>
  ({
    male: "Male",
    female: "Female",
    non_binary: "Non-binary",
    Prefer_not_to_say: "Prefer not to say",
  })[value] || "";

import { SelectField } from "@/components/ui/SelectField";
import { AddServicesAndProducts } from "@/app/(auth)/catalog/packages/create/AddServicesAndProducts";
import { EditPackage } from "@/components/quick-sale/EditPackage";
import { TaxesModal } from "@/app/(auth)/sales/invoices/create/TaxesModal";
import { QuickSaleTipModal } from "@/components/quick-sale/QuickSaleTipModal";
import { AddDiscountForm } from "@/app/(auth)/sales/invoices/create/AddDiscountForm";
import {
  Drawer,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { SaleDetails } from "@/components/quick-sale/SaleDetails";
import { RefundAmountModal } from "@/components/quick-sale/RefundAmountModal";
import { ClientAvatar } from "@/components/ui/client-avatar";
import { Input } from "@/components/ui/input";
import { AddNewClientForm } from "@/app/(auth)/sales/invoices/create/AddNewClientForm";
import AddCreditCard from "@/components/modals/AddCreditCard";
import CreditCardList from "@/components/modals/CreditCardList";
import { RightSidebarHeader } from "@/components/layout/RightSidebarHeader";
import { usePlanLimitContext } from "@/context/PlanLimitProvider";
import { AssignProviderButton } from "../ui/AssignProviderButton";
import { DeletedBadge } from "@/components/ui/deleted-badge";
import { AppointmentCheckoutServicesPanel } from "@/components/event-calendar/Sidebars/appointment/components/AppointmentCheckoutServicesPanel";
import { INITIAL_PACKAGE_SUMMARY } from "@/components/quick-sale/useQuickSaleAction";
import { ClientEmptyState } from "@/components/ui/ClientEmptyState";
import {
  PaymentMethodOptions,
  PayNowWithActions,
} from "@/components/quick-sale/PaymentMethodOptions";

export function QuickSales({
  quickSaleAction,
  appointmentAction,
  clientScreen = false,
}) {
  const {
    form,
    isLocationLocked,
    users,
    selectedLocationId,
    setAddServicesAndProducts,
    addServicesAndProducts,
    packageSummary,
    isTaxesOpen,
    setIsTaxesOpen,
    isTipsOpen,
    setIsTipsOpen,
    setRecalculateInvoiceSummary,
    recalculateInvoiceSummary,

    isEditPackageModalOpen,
    setIsEditPackageModalOpen,
    isDiscountOpen,
    setIsDiscountOpen,

    quickSaleSubmit,
    handleClose,
    screen,
    isPaymentProcessing,
    isPaymentSuccess,
    quickSaleEditId: editId,
    fetchCartShow,

    handleEditItem,

    clients,
    clientSelect,
    tipOptions,
    tipCalculationSettings,

    isRefundModalOpen,
    setIsRefundModalOpen,
    selectedPayment,
    setSelectedPayment,
    isPaymentMethodPopoverOpen,
    setIsPaymentMethodPopoverOpen,
    showPaymentMethods,
    setShowPaymentMethods,
    refundData,
    handleRefund,
    setIsClientViewOpen,
    isClientViewOpen,
    setClientEditId,
    clientEditId,
    fetchClients,

    isAddCard,
    setIsAddCard,
    isCardOnFile,
    setIsCardOnFile,
    stripeData,
    selectedCard,
    setSelectedCard,
    paymentMethodOptions,
    isLoadingOptions,
    fetchPaymentMethods,
    openChangePaymentMethod,
    isCalendarSidebarOpen,
    setIsCalendarSidebarOpen,
    setIsQuickSaleSidebarOpen,
    setPackageSummary,
  } = quickSaleAction;

  const {
    locations: locationsList = [],
    hasMultipleLocations,
    singleLocation,
  } = useLocations({
    withUsersOnly: true,
    mapLocation: (location) => ({
      ...mapLocationOption(location),
      value: String(location?.id ?? ""),
    }),
  });

  const { isStripeConnected } = usePlanLimitContext();
  const {
    watch,
    setValue,
    formState: { errors },
  } = form;

  const clientDetail = watch("selected_client");
  const quickSalesItems = watch("quickSalesItems");

  const [searchValue, setSearchValue] = useState("");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [mobileStep, setMobileStep] = useState(null);

  const activeMobileStep = clientDetail?.id ? (mobileStep ?? "sale") : "client";

  const hasQuickSaleItems = (quickSalesItems ?? []).length > 0;
  const isAppointmentCheckout =
    Boolean(appointmentAction?.appointmentDetails?.id) &&
    Boolean(quickSaleAction?.appointmentDetails?.id);
  const isOnlineBooking = Boolean(
    isAppointmentCheckout &&
    appointmentAction?.appointmentDetails?.booking_source === "online",
  );

  useEffect(() => {
    if (!quickSalesItems?.length) return;

    const { hasUpdates, items } = normalizeItemsProviderIds(
      quickSalesItems,
      users,
    );

    if (!hasUpdates) return;

    setValue("quickSalesItems", items, {
      shouldDirty: true,
      shouldValidate: true,
    });
    setRecalculateInvoiceSummary(true);
  }, [quickSalesItems, setRecalculateInvoiceSummary, setValue, users]);

  const shouldHideSummaryForAppointmentEdit =
    isAppointmentCheckout &&
    Boolean(appointmentAction?.serviceEditMode?.isOpen);

  const isAppointmentCheckoutEditMode = shouldHideSummaryForAppointmentEdit;
  const shouldHideCalendarQuickSaleSummaryRows =
    isCalendarSidebarOpen?.screen === "calendar-quick-sales";

  const isSummaryRowDisabled = (rowKey) =>
    !hasQuickSaleItems && ["discount", "tax", "tip"].includes(rowKey);

  useEffect(() => {
    if (
      isLocationLocked ||
      selectedLocationId ||
      form.getValues("location_id") ||
      !singleLocation?.id
    ) {
      return;
    }

    form.setValue("location_id", String(singleLocation.id), {
      shouldValidate: true,
    });
  }, [form, isLocationLocked, selectedLocationId, singleLocation]);

  const shouldMarkAsCompleted =
    Number(packageSummary?.total || 0) !== 0 &&
    Number(packageSummary?.remaining_balance || 0) === 0;

  const filteredClientList = clients.filter((client) => {
    const fullName = getFullName(client?.first_name, client?.last_name);
    return fullName?.toLowerCase().includes(searchValue?.toLowerCase());
  });
  const isEmpty = clients.length === 0;
  const isNoResults = !isEmpty && filteredClientList.length === 0;

  const handlePaymentMethodSelect = (method) => {
    if (method.disabled) return;

    const isOnline = method.id !== "cash";
    setValue("payment_mode", isOnline ? "online" : "cash");

    if (method.id === "add_new_card") return setIsAddCard(true);
    if (method.id === "card_on_file") return setIsCardOnFile(true);

    if (!isOnline && hasQuickSaleItems) {
      setSelectedCard(null);
      setIsTipsOpen(true);
      setValue("tipModalSource", "payment");
    }
  };

  const handleLocationChange = (value) => {
    if (String(value ?? "") === String(selectedLocationId ?? "")) {
      return value;
    }
    form.setValue("quickSalesItems", [], { shouldDirty: true });
    form.clearErrors("quickSalesItems");
    form.setValue("discountType", "amount");
    form.setValue("discountValue", "");
    setPackageSummary(INITIAL_PACKAGE_SUMMARY);
    setRecalculateInvoiceSummary(true);

    return value;
  };

  const getTipModalOnConfirm = () => {
    if (watch("tipModalSource") === "payment") {
      return () => setSelectedPayment("cash");
    }
    return undefined;
  };

  const PAYMENT_METHODS = [
    {
      id: "card_on_file",
      label: "Card on file",
      icon: CreditCard,
      disabled:
        !isStripeConnected ||
        (Boolean(clientDetail?.is_deleted) &&
          !quickSaleAction?.appointmentDetails?.id),
    },
    {
      id: "add_new_card",
      label: "Add new card",
      icon: CreditCard,
      disabled:
        !isStripeConnected ||
        (Boolean(clientDetail?.is_deleted) &&
          !quickSaleAction?.appointmentDetails?.id),
    },
    { id: "cash", label: "Cash", icon: Banknote },
  ];

  const rows = [
    {
      key: "subtotal",
      label: "Subtotal",
      value: packageSummary?.subtotal,
    },
    ...(packageSummary?.collected_deposit_total > 0
      ? [
          {
            key: "deposit_collected",
            label: "Deposit collected",
            value: packageSummary?.collected_deposit_total,
          },
        ]
      : []),
    ...(packageSummary?.additional_deposit_due > 0
      ? [
          {
            key: "additional_deposit_due",
            label: "Deposit due",
            value: packageSummary?.additional_deposit_due,
          },
        ]
      : []),
    {
      key: "discount",
      label: "Discount",
      value: packageSummary?.discount,
      underline: true,
      clickable: true,
    },
    {
      key: "tax",
      label: getTaxLabel(packageSummary),
      value: packageSummary?.tax,
      underline: true,
      clickable: true,
    },
    {
      key: "tip",
      label: "Tip",
      value: packageSummary?.tip_amount,
      underline: true,
      clickable: true,
    },
    ...(!isRefundModalOpen && Number(packageSummary?.refund_due_amount || 0) > 0
      ? [
          {
            key: "refund_due",
            label: "Refund due",
            value: packageSummary?.refund_due_amount,
            underline: true,
          },
        ]
      : []),
    {
      key: "remaining_balance",
      label: "Remaining Amount",
      value: packageSummary?.remaining_balance,
    },
    {
      key: "total",
      label: "Total",
      value: packageSummary?.total,
      bold: true,
    },
  ].filter((row) => {
    if (!shouldHideCalendarQuickSaleSummaryRows) {
      return true;
    }

    return ![
      "deposit_collected",
      "additional_deposit_due",
      "remaining_balance",
    ].includes(row.key);
  });

  if (screen === "details") {
    return (
      <FormProvider {...form}>
        <SaleDetails
          form={form}
          packageSummary={packageSummary}
          handleClose={handleClose}
          onRefund={handleRefund}
          editId={editId}
          isRefundModalOpen={isRefundModalOpen}
        />
        {isRefundModalOpen && (
          <RefundAmountModal
            isOpen={isRefundModalOpen}
            setIsOpen={setIsRefundModalOpen}
            refundData={refundData}
            editId={editId}
            fetchCartShow={fetchCartShow}
          />
        )}
      </FormProvider>
    );
  }

  const getSplitTipText = (userTips = [], users = []) => {
    if (!userTips.length) return "";

    return userTips
      .map((tip) => {
        const user = users.find((u) => u.id === tip.user_id);

        const name = user
          ? getFullName(user?.first_name, user?.last_name)
          : "Unknown";

        const amount = Number(tip.tip_amount || 0).toFixed(2);

        return `${name} ($${amount})`;
      })
      .join(" and ");
  };

  return (
    <>
      <div className="flex h-full flex-col">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={handleClose}
          className="absolute top-3 -left-14 hidden size-11 rounded-full border bg-white lg:flex"
        >
          <X className="size-5 text-neutral-600" />
        </Button>

        {/* Mobile header — visible below lg only */}
        <div className="lg:hidden">
          <RightSidebarHeader
            title={isAppointmentCheckout ? "Appointment" : "Quick Sale"}
            onClose={handleClose}
          />
        </div>
        <FormProvider {...form}>
          <form
            onSubmit={form?.handleSubmit(quickSaleSubmit)}
            className="flex min-h-0 flex-1 flex-col overflow-hidden lg:flex-row"
          >
            <div
              className={cn(
                "min-h-0 w-full overflow-y-auto lg:w-[320px] lg:shrink-0 lg:border-r",
                activeMobileStep !== "client" ? "hidden lg:block" : "block",
              )}
            >
              {clientDetail?.id ? (
                <>
                  <div
                    className="mt-5 border-b px-4 pb-6 md:px-6 lg:mt-8"
                    key={clientDetail.id}
                  >
                    {clientDetail?.is_deleted ? (
                      <div className="mb-4 flex justify-end">
                        <DeletedBadge />
                      </div>
                    ) : null}
                    <div className="text-center">
                      <ClientAvatar
                        name={getFullName(
                          clientDetail?.first_name,
                          clientDetail?.last_name,
                        )}
                        imageUrl={clientDetail?.profile_image}
                        size="xxl"
                        className="mx-auto"
                      />
                      <div className="mt-4">
                        <p className="text-[17px]">{clientDetail.label}</p>
                        <p className="text-neutral-600">{clientDetail.email}</p>
                      </div>
                    </div>
                    <div className="mt-6 flex justify-center gap-3">
                      {!isOnlineBooking && (
                        <Button
                          type={"button"}
                          variant={"outline"}
                          className="rounded-full"
                          onClick={() => {
                            if (isOnlineBooking) return;
                            clientSelect(null);
                            setMobileStep("client");
                          }}
                        >
                          Change
                        </Button>
                      )}
                      <Button
                        type={"button"}
                        variant={"outline"}
                        className="rounded-full"
                        onClick={() => {
                          setIsQuickSaleSidebarOpen?.((prev) => ({
                            ...prev,
                            isOpen: !clientScreen,
                            screen: "client-details",
                            clientId: clientDetail?.id,
                          }));

                          setIsCalendarSidebarOpen?.((prev) => ({
                            ...prev,
                            id: clientDetail?.id,
                            screen: "client-details",
                            isOpen: true,
                            redirectToQuickSale: true,
                            returnScreen:
                              prev?.screen || "calendar-quick-sales",
                          }));
                        }}
                      >
                        View profile
                      </Button>
                    </div>
                  </div>
                  <div className="my-4 space-y-4 px-4 md:px-6 lg:mt-8">
                    {clientDetail?.gender && (
                      <div className="flex gap-3">
                        <svg
                          className="size-5 text-neutral-800"
                          fill="currentColor"
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 32 32"
                        >
                          <path d="M26 3h-5a1 1 0 1 0 0 2h2.586l-3.143 3.144A8 8 0 1 0 14 21.935V24h-3a1 1 0 0 0 0 2h3v3a1 1 0 0 0 2 0v-3h3a1 1 0 0 0 0-2h-3v-2.065a7.99 7.99 0 0 0 5.73-12.25L25 6.414V9a1 1 0 0 0 2 0V4a1 1 0 0 0-1-1M15 20a6 6 0 1 1 6-6 6.006 6.006 0 0 1-6 6"></path>
                        </svg>
                        <p className="text-neutral-900 capitalize">
                          {getGenderLabel(clientDetail.gender)}
                        </p>
                      </div>
                    )}
                    <div className="flex gap-3">
                      <Phone className="size-5 text-neutral-800" />
                      {clientDetail?.phone ? (
                        <p className="text-neutral-900">
                          {formatPhoneNumber(clientDetail.phone)}
                        </p>
                      ) : (
                        <p className="text-neutral-700">Add phone</p>
                      )}
                    </div>
                    {clientDetail?.date_of_birth && (
                      <div className="flex gap-3">
                        <Cake className="size-5 text-neutral-800" />
                        <p className="text-neutral-900">
                          {clientDetail.date_of_birth}
                        </p>
                      </div>
                    )}
                    <div className="flex gap-3">
                      <UserPlus className="size-5 text-neutral-800" />
                      <p className="text-neutral-900">
                        Created&nbsp;
                        {clientDetail?.created_date}
                      </p>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="sticky top-0 z-10 border-b bg-white px-4 py-6 md:px-6">
                    <p className="text-2xl font-medium">Select a client</p>
                    <div className="relative mt-5">
                      <Search className="absolute top-3.5 left-3 z-1 size-5 text-neutral-500" />
                      <Input
                        className="h-12 pl-11 text-base placeholder:text-base"
                        placeholder="Search client"
                        value={searchValue}
                        onChange={(value) => setSearchValue(value)}
                      />
                      {searchValue && (
                        <X
                          className="absolute top-3.5 right-3 z-1 size-5 cursor-pointer text-neutral-500"
                          onClick={() => setSearchValue("")}
                        />
                      )}
                    </div>
                  </div>
                  <div className="space-y-2.5 p-2 px-4">
                    <div
                      className={
                        isOnlineBooking
                          ? "cursor-not-allowed rounded-md p-2 opacity-60"
                          : "cursor-pointer rounded-md p-2 hover:bg-neutral-100"
                      }
                      onClick={() => {
                        if (isOnlineBooking) return;
                        setIsClientViewOpen(true);
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex size-14 items-center justify-center rounded-full bg-neutral-200/50">
                          <Plus className="h-5 w-5 text-neutral-900" />
                        </div>
                        <div>
                          <p className="text-[17px]">Add new a client</p>
                        </div>
                      </div>
                    </div>
                    {isEmpty ? (
                      <ClientEmptyState
                        variant="empty"
                        title="No clients yet"
                        description="Add your first client to get started."
                      />
                    ) : isNoResults ? (
                      <ClientEmptyState
                        variant="no-results"
                        title="No matching clients"
                        description="Try another name or add a new client."
                      />
                    ) : (
                      filteredClientList.map((client) => {
                        return (
                          <div
                            className={
                              isOnlineBooking
                                ? "cursor-not-allowed rounded-md p-2 opacity-60"
                                : "cursor-pointer rounded-md p-2 hover:bg-neutral-100"
                            }
                            onClick={() => {
                              if (isOnlineBooking) return;
                              clientSelect(client.id);
                              setMobileStep("sale");
                            }}
                            aria-disabled={isOnlineBooking}
                            key={client.id}
                          >
                            <div className="flex items-center gap-3">
                              <ClientAvatar
                                name={getFullName(
                                  client?.first_name,
                                  client?.last_name,
                                )}
                                imageUrl={client?.profile_image}
                                size="xl"
                              />
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-[17px]">
                                  {client.label}
                                </p>
                                <p className="truncate text-neutral-600">
                                  {client.email}
                                </p>
                              </div>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </>
              )}
            </div>
            <div
              className={cn(
                "flex min-h-0 w-full min-w-auto flex-col overflow-hidden md:min-w-md lg:flex-1",
                activeMobileStep !== "sale" && "hidden lg:flex",
              )}
            >
              <div
                className={cn(
                  "flex min-h-0 flex-1 flex-col max-md:space-y-3",
                  !isAppointmentCheckoutEditMode && "max-md:pb-14",
                  isAppointmentCheckoutEditMode
                    ? "overflow-hidden"
                    : "overflow-y-auto",
                )}
              >
                <div className="flex items-center gap-2 px-4 pt-4 lg:hidden">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex items-center gap-2 text-neutral-900"
                    disabled={isOnlineBooking}
                    onClick={() => {
                      if (isOnlineBooking) return;
                      setMobileStep("client");
                    }}
                  >
                    <ArrowLeft className="size-4" />
                    {clientDetail?.id
                      ? getFullName(
                          clientDetail.first_name,
                          clientDetail.last_name,
                        )
                      : "Back"}
                  </Button>
                </div>
                <div
                  className={cn(
                    "min-h-0 flex-1 overflow-y-auto",
                    isAppointmentCheckout ? "" : "space-y-3 p-4 md:p-6",
                  )}
                >
                  {hasMultipleLocations && !isLocationLocked && (
                    <div
                      className={cn(
                        isAppointmentCheckout &&
                          "shrink-0 px-4 pt-4 pb-2 md:px-6",
                      )}
                    >
                      <SelectField
                        control={form.control}
                        name="location_id"
                        label="Location"
                        options={locationsList}
                        placeholder="Select location"
                        searchable
                        isRequired={false}
                        onChange={handleLocationChange}
                      />
                    </div>
                  )}
                  {isAppointmentCheckout ? (
                    <AppointmentCheckoutServicesPanel
                      appointmentAction={appointmentAction}
                    />
                  ) : quickSalesItems?.length > 0 ? (
                    <div className="space-y-1">
                      {quickSalesItems?.map((item, index) => {
                        let finalData = item;
                        finalData = { ...finalData, type: item.type };
                        const displayName =
                          finalData?.name ?? finalData?.product_name;
                        const displayPrice = Number(
                          finalData?.price ?? finalData?.retail_cost,
                        ).toFixed(2);
                        let secondaryLabel = "";
                        if (item.type === "products") {
                          secondaryLabel = item.size;
                        } else if (item.type === "services") {
                          secondaryLabel = formatMinutes(item.total_duration);
                        } else if (item.type === "packages") {
                          secondaryLabel =
                            item?.package_items?.length + " items";
                        }

                        const providerUsers =
                          item.type === "services"
                            ? (item?.users ?? [])
                            : users;

                        const userOptions = providerUsers.map((pro) => ({
                          value: getProviderValue(pro),
                          label: getFullName(pro.first_name, pro.last_name),
                          image_label: pro.profile_image,
                        }));
                        const selectedDeletedUserLabel =
                          getProviderValue(item?.user) &&
                          getProviderValue(item?.user) ===
                            String(
                              watch(`quickSalesItems.${index}.user_id`) ?? "",
                            )
                            ? getFullName(
                                item.user.first_name,
                                item.user.last_name,
                              )
                            : undefined;
                        const showDeletedUserHint =
                          Boolean(item?.user?.is_deleted) &&
                          getProviderValue(item?.user) ===
                            String(
                              watch(`quickSalesItems.${index}.user_id`) ?? "",
                            );

                        return (
                          <div
                            key={
                              item?.uid ?? `${item?.type}-${item?.id}-${index}`
                            }
                            className="group flex cursor-pointer items-stretch justify-between gap-3.5 rounded-md py-3 hover:bg-neutral-100"
                            onClick={() => {
                              handleEditItem(item);
                            }}
                          >
                            <div
                              className="max-w-0.75 flex-1 rounded-lg"
                              style={{
                                background: item.calendar_color || "#e5e5e5",
                              }}
                            ></div>
                            <div className="flex flex-1 flex-col items-start space-y-1">
                              <span className="max-w-68 text-[17px] text-neutral-900">
                                {displayName}
                              </span>
                              <span className="text-sm text-neutral-700">
                                {secondaryLabel}
                              </span>

                              <div
                                className="mt-1 flex flex-col items-start"
                                onClick={(e) => {
                                  e.stopPropagation();
                                }}
                              >
                                <SelectField
                                  control={form.control}
                                  name={`quickSalesItems.${index}.user_id`}
                                  options={userOptions}
                                  placeholder="Select Professional"
                                  searchable
                                  className="w-60"
                                  showOptionMedia
                                  fallbackToAvatar
                                  customTriggerBtn={
                                    <AssignProviderButton
                                      item={
                                        item.type === "services"
                                          ? item
                                          : { ...item, users: providerUsers }
                                      }
                                      selectedUserId={watch(
                                        `quickSalesItems.${index}.user_id`,
                                      )}
                                      fallbackLabel={selectedDeletedUserLabel}
                                    />
                                  }
                                />
                                {showDeletedUserHint ? (
                                  <p className="text-sm text-neutral-600">
                                    Team member is not available
                                  </p>
                                ) : null}
                              </div>
                            </div>

                            <div className="relative flex w-16 items-center justify-end">
                              {/* Price */}
                              <div className="absolute flex items-center text-[17px] opacity-100 transition-opacity duration-200 group-hover:opacity-0">
                                <span className="text-neutral-600">
                                  {item.quantity}
                                </span>
                                <X className="ml-1 size-4 text-neutral-600" />
                                <span className="ml-1 text-neutral-900">
                                  {formatCurrency(displayPrice)}
                                </span>
                              </div>

                              {/* Pencil */}
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="absolute size-7 text-neutral-500 opacity-0 transition-opacity duration-200 group-hover:opacity-100 hover:bg-transparent hover:text-neutral-900"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleEditItem(item);
                                }}
                              >
                                <Pencil className="size-4" />
                              </Button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center space-y-4 rounded-xl border border-neutral-200 bg-neutral-100/70 py-6 text-center transition-colors hover:bg-neutral-200/50">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-neutral-900 to-neutral-500">
                        <ShoppingBag className="h-5 w-5 text-white" />
                      </div>

                      <p className="text-sm text-neutral-400">
                        Add a service to save the quick sale
                      </p>

                      <Button
                        type="button"
                        variant="ghost"
                        className="flex items-center gap-2 text-neutral-600 hover:bg-transparent hover:text-neutral-900"
                        onClick={() =>
                          setAddServicesAndProducts({
                            isOpen: true,
                            initialTab: "services",
                          })
                        }
                        disabled={!selectedLocationId}
                      >
                        <PlusCircle className="h-4 w-4" />
                        Add item
                      </Button>
                    </div>
                  )}
                  {errors.quickSalesItems && !isAppointmentCheckout && (
                    <p className="text-destructive mt-1 text-[12px] font-normal">
                      {errors.quickSalesItems.message}
                    </p>
                  )}
                  {quickSalesItems?.length > 0 && !isAppointmentCheckout && (
                    <div className="mt-4 flex justify-center">
                      <Button
                        type="button"
                        variant="ghost"
                        className="flex items-center gap-2 text-neutral-600 hover:bg-transparent hover:text-neutral-900"
                        onClick={() =>
                          setAddServicesAndProducts({
                            isOpen: true,
                            initialTab: "services",
                          })
                        }
                        disabled={!selectedLocationId}
                      >
                        <PlusCircle className="h-4 w-4" />
                        Add item
                      </Button>
                    </div>
                  )}
                </div>
                {!shouldHideSummaryForAppointmentEdit && (
                  <>
                    <Separator className="hidden lg:flex" />
                    <div className="p4- hidden flex-col divide-y divide-white/50 md:p-6 lg:flex">
                      {rows.map((row, index) => {
                        const isDisabled = isSummaryRowDisabled(row.key);

                        return (
                          <React.Fragment key={row.key ?? index}>
                            <div className="flex justify-between py-2">
                              <button
                                type="button"
                                disabled={!row.clickable || isDisabled}
                                onClick={() => {
                                  if (hasQuickSaleItems && row?.key === "tip") {
                                    setIsTipsOpen(true);
                                    setValue("tipModalSource", "row");
                                  }
                                  if (row.key === "tax") setIsTaxesOpen(true);
                                  if (row.key === "discount")
                                    setIsDiscountOpen(true);
                                }}
                                className={cn(
                                  "text-left text-neutral-900",
                                  row.bold ? "font-semibold" : "font-medium",
                                  row.underline &&
                                    "underline underline-offset-4",
                                  row.clickable &&
                                    !isDisabled &&
                                    "cursor-pointer",
                                  isDisabled &&
                                    "cursor-not-allowed text-neutral-400",
                                )}
                              >
                                {row.label}
                              </button>

                              <span
                                className={cn(
                                  "text-neutral-900",
                                  row.bold ? "font-semibold" : "font-medium",
                                )}
                              >
                                {formatCurrency(row.value)}
                              </span>
                            </div>

                            {row.key === "tip" &&
                              packageSummary?.user_tips?.length > 0 && (
                                <div className="max-w-78 pb-2 text-sm text-neutral-600">
                                  Split tip:{" "}
                                  {getSplitTipText(
                                    packageSummary.user_tips,
                                    users,
                                  )}
                                </div>
                              )}
                          </React.Fragment>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
              <div
                className={cn(
                  "mt-auto hidden shrink-0 gap-2 border-t px-4 py-4 md:px-6 lg:flex",
                  shouldHideSummaryForAppointmentEdit && "lg:hidden",
                )}
              >
                {recalculateInvoiceSummary ? (
                  <Button className={"h-10 flex-1 md:h-11"} disabled>
                    Loading ...
                  </Button>
                ) : !hasQuickSaleItems || shouldMarkAsCompleted ? (
                  <Button
                    className="h-10 flex-1 md:h-11"
                    onClick={form.handleSubmit(quickSaleSubmit)}
                  >
                    {shouldMarkAsCompleted ? "Mark as Completed" : "Pay Now"}
                  </Button>
                ) : selectedPayment ? (
                  <PayNowWithActions
                    onPayNow={form.handleSubmit(quickSaleSubmit)}
                    onChangePaymentMethod={openChangePaymentMethod}
                  />
                ) : (
                  <Popover
                    open={isPaymentMethodPopoverOpen}
                    onOpenChange={setIsPaymentMethodPopoverOpen}
                  >
                    <PopoverTrigger asChild>
                      <Button className="h-10 flex-1 justify-between px-4 md:h-11 md:px-6">
                        <span>Select payment method</span>
                        <ChevronUp className="size-5" />
                      </Button>
                    </PopoverTrigger>

                    <PopoverContent className="w-80 p-2" side="top" align="end">
                      <PaymentMethodOptions
                        paymentMethods={PAYMENT_METHODS}
                        isStripeConnected={isStripeConnected}
                        onSelect={handlePaymentMethodSelect}
                        onClose={setIsPaymentMethodPopoverOpen}
                      />
                    </PopoverContent>
                  </Popover>
                )}
              </div>
              {/* ================= MOBILE SUMMARY DRAWER ================= */}
              <div
                className={cn(
                  "fixed right-0 bottom-0 left-0 z-20 border-t bg-neutral-50 px-4 py-3 lg:hidden",
                  activeMobileStep !== "sale" && "hidden",
                  shouldHideSummaryForAppointmentEdit && "hidden",
                )}
              >
                <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
                  <DrawerTrigger asChild>
                    <div className="flex cursor-pointer items-center justify-between">
                      <div>
                        <p className="text-xs text-neutral-500">Total</p>
                        <p className="text-lg font-semibold">
                          {formatCurrency(packageSummary?.total)}
                        </p>
                      </div>
                      <ChevronUp className="size-5" />
                    </div>
                  </DrawerTrigger>
                  <DrawerContent>
                    <DrawerTitle className="sr-only">Summary</DrawerTitle>
                    <h3 className="my-3 shrink-0 px-4 text-lg font-semibold md:px-6">
                      Summary
                    </h3>

                    <div className="flex-1 space-y-4 overflow-y-auto px-4 pb-4 md:px-6">
                      {rows.map((row, index) => {
                        const isDisabled = isSummaryRowDisabled(row.key);

                        return (
                          <React.Fragment key={row.key ?? index}>
                            <div className="flex justify-between">
                              <button
                                type="button"
                                disabled={!row.clickable || isDisabled}
                                onClick={() => {
                                  if (hasQuickSaleItems && row?.key === "tip") {
                                    setIsTipsOpen(true);
                                    setValue("tipModalSource", "payment");
                                  }
                                  if (row.key === "tax") setIsTaxesOpen(true);
                                  if (row.key === "discount")
                                    setIsDiscountOpen(true);
                                }}
                                className={cn(
                                  "text-left text-neutral-900",
                                  row.bold ? "font-semibold" : "font-medium",
                                  row.underline &&
                                    !isDisabled &&
                                    "underline underline-offset-4",
                                  row.clickable &&
                                    !isDisabled &&
                                    "cursor-pointer",
                                  isDisabled &&
                                    "cursor-not-allowed text-neutral-400",
                                )}
                              >
                                {row.label}
                              </button>

                              <span
                                className={cn(
                                  "text-neutral-900",
                                  row.bold ? "font-semibold" : "font-medium",
                                )}
                              >
                                {formatCurrency(row.value)}
                              </span>
                            </div>

                            {row.key === "tip" &&
                              packageSummary?.user_tips?.length > 0 && (
                                <div className="text-sm text-neutral-600">
                                  Split tip:{" "}
                                  {getSplitTipText(
                                    packageSummary.user_tips,
                                    users,
                                  )}
                                </div>
                              )}
                          </React.Fragment>
                        );
                      })}
                    </div>

                    <div className="shrink-0 space-y-3 border-t p-4 md:px-6">
                      {recalculateInvoiceSummary ? (
                        <Button disabled>loading ...</Button>
                      ) : !hasQuickSaleItems || shouldMarkAsCompleted ? (
                        <Button
                          className="h-10 w-full md:h-11"
                          onClick={() => {
                            form.handleSubmit(quickSaleSubmit)();
                            setIsDrawerOpen(false);
                          }}
                        >
                          {shouldMarkAsCompleted
                            ? "Mark as Completed"
                            : "Pay Now"}
                        </Button>
                      ) : selectedPayment ? (
                        <PayNowWithActions
                          onPayNow={() => {
                            form.handleSubmit(quickSaleSubmit)();
                            setIsDrawerOpen(false);
                          }}
                          onChangePaymentMethod={openChangePaymentMethod}
                        />
                      ) : !showPaymentMethods ? (
                        <Button
                          className="h-10 w-full justify-between md:h-11"
                          onClick={() => setShowPaymentMethods(true)}
                        >
                          <span>Select payment method</span>
                          <ChevronUp className="size-5" />
                        </Button>
                      ) : (
                        <div className="bg-muted/30 space-y-2 rounded-xl border p-3">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-medium">
                              Select payment method
                            </p>
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => setShowPaymentMethods(false)}
                            >
                              <X className="size-4" />
                            </Button>
                          </div>

                          <PaymentMethodOptions
                            paymentMethods={PAYMENT_METHODS}
                            isStripeConnected={isStripeConnected}
                            onSelect={handlePaymentMethodSelect}
                            onClose={setShowPaymentMethods}
                          />
                        </div>
                      )}
                    </div>
                  </DrawerContent>
                </Drawer>
              </div>
            </div>
          </form>
          {addServicesAndProducts.isOpen && (
            <AddServicesAndProducts
              name="quickSalesItems"
              isOpen={addServicesAndProducts.isOpen}
              setIsOpen={(val) =>
                setAddServicesAndProducts({
                  ...addServicesAndProducts,
                  isOpen: val,
                })
              }
              initialTab={addServicesAndProducts.initialTab}
              setRecalculateInvoiceSummary={setRecalculateInvoiceSummary}
              users={users}
              selectedLocationId={selectedLocationId}
            />
          )}
          {isTaxesOpen && (
            <TaxesModal
              isOpen={isTaxesOpen}
              setIsOpen={setIsTaxesOpen}
              form={form}
              setRecalculateInvoiceSummary={setRecalculateInvoiceSummary}
              description={"Select the taxes you want to apply to this cart"}
            />
          )}
          {isEditPackageModalOpen && (
            <EditPackage
              form={form}
              isOpen={isEditPackageModalOpen}
              setIsOpen={setIsEditPackageModalOpen}
              quickSalesItems={quickSalesItems}
              setRecalculateInvoiceSummary={setRecalculateInvoiceSummary}
            />
          )}

          {isTipsOpen && (
            <QuickSaleTipModal
              form={form}
              isOpen={isTipsOpen}
              setIsOpen={setIsTipsOpen}
              setRecalculateInvoiceSummary={setRecalculateInvoiceSummary}
              quickSalesItems={quickSalesItems}
              users={users}
              tipOptions={tipOptions}
              tipCalculationSettings={tipCalculationSettings}
              packageSummary={packageSummary}
              onConfirm={getTipModalOnConfirm()}
            />
          )}

          {isDiscountOpen && (
            <AddDiscountForm
              isOpen={isDiscountOpen}
              setIsOpen={setIsDiscountOpen}
              form={form}
              setRecalculateInvoiceSummary={setRecalculateInvoiceSummary}
              subtotal={packageSummary?.subtotal}
              title={"Add cart discount"}
            />
          )}
        </FormProvider>
      </div>

      <PaymentProcessingModal
        isOpen={isPaymentProcessing}
        isSuccess={isPaymentSuccess}
      />

      {isClientViewOpen && (
        <AddNewClientForm
          isClientViewOpen={isClientViewOpen}
          setIsClientViewOpen={setIsClientViewOpen}
          mainform={form}
          clientEditId={clientEditId}
          clients={clients}
          fetchClients={fetchClients}
          setClientEditId={setClientEditId}
        />
      )}

      {isAddCard && (
        <AddCreditCard
          isAddCard={isAddCard}
          setIsAddCard={setIsAddCard}
          invoiceViewData={{
            ...stripeData,
            ...(quickSaleAction?.appointmentDetails?.id
              ? { appointment_id: quickSaleAction.appointmentDetails.id }
              : {}),
          }}
          reFetchInvoice={fetchPaymentMethods}
        />
      )}

      {isCardOnFile && (
        <CreditCardList
          isCardOnFile={isCardOnFile}
          setIsCardOnFile={setIsCardOnFile}
          paymentMethodOptions={paymentMethodOptions}
          selectedCard={selectedCard}
          setSelectedCard={setSelectedCard}
          setSelectedPayment={setSelectedPayment}
          onSuccess={() => setSelectedPayment("add_new_card")}
          isLoadingOptions={isLoadingOptions}
        />
      )}
    </>
  );
}

function PaymentProcessingModal({ isOpen, isSuccess }) {
  const [isVisible, setIsVisible] = useState(false);
  const [showCheck, setShowCheck] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setIsVisible(false);
      return;
    }

    const timer = setTimeout(() => setIsVisible(true), 200);
    return () => clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (isSuccess) {
      const timer = setTimeout(() => setShowCheck(true), 600);
      return () => clearTimeout(timer);
    } else {
      setShowCheck(false);
    }
  }, [isSuccess]);

  if (!isOpen || !isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="flex h-64 w-72 flex-col items-center justify-center gap-6 rounded-2xl bg-white px-8 shadow-xl">
        {!showCheck ? (
          <>
            {/* Spinner */}
            <div className="size-16 animate-spin rounded-full border-4 border-neutral-200 border-t-green-400" />
            <p className="text-lg font-semibold text-neutral-800">
              Payment Processing
            </p>
          </>
        ) : (
          <>
            {/* Success check */}
            <CheckCircle2
              className={cn(
                "size-16 text-green-500 transition-all duration-500",
                showCheck ? "scale-100 opacity-100" : "scale-50 opacity-0",
              )}
            />
            <p className="text-lg font-semibold text-neutral-800">
              Payment Successful
            </p>
          </>
        )}
      </div>
    </div>
  );
}
