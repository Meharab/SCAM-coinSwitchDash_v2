"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Modal, ModalFooter, ModalTitle } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { cn, formatCurrency, getFullName } from "@/lib/utils";
import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Trash2 } from "lucide-react";

const TipAmountInput = ({
  subtotal = 0,
  tipForm,
  draftState,
  handleTipTypeChange,
  maxValue,
}) => {
  return (
    <div className="space-y-2 py-2">
      <p className="text-sm text-neutral-600">
        Subtotal: {formatCurrency(subtotal)}
      </p>

      <FormField
        control={tipForm.control}
        name="draft_tip_value"
        render={({ field }) => (
          <FormItem>
            <FormControl>
              <div className="relative">
                <Input
                  {...field}
                  value={field.value ?? ""}
                  placeholder={"Tip amount"}
                  className="h-14 pr-24"
                  type="number"
                  min={0}
                  max={maxValue}
                />

                <div className="bg-muted absolute top-1/2 right-2 flex -translate-y-1/2 rounded-full p-1">
                  <button
                    type="button"
                    onClick={() => handleTipTypeChange("amount")}
                    className={cn(
                      "rounded-full px-6 py-1 text-sm transition",
                      draftState.draft_tip_type === "amount"
                        ? "bg-background font-medium shadow"
                        : "text-muted-foreground",
                    )}
                  >
                    $
                  </button>

                  <button
                    type="button"
                    onClick={() => handleTipTypeChange("percentage")}
                    className={cn(
                      "rounded-full px-6 py-1 text-sm transition",
                      draftState.draft_tip_type === "percentage"
                        ? "bg-background font-medium shadow"
                        : "text-muted-foreground",
                    )}
                  >
                    %
                  </button>
                </div>
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
};

const UserTipField = ({ tipForm, userId }) => {
  return (
    <FormField
      control={tipForm.control}
      name={`draft_user_tips.${userId}`}
      render={({ field }) => (
        <FormItem>
          <FormControl>
            <Input
              type="number"
              min={0}
              {...field}
              value={field.value ?? 0}
              className="h-11"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

const sanitizeTipsObject = (value) =>
  Object.fromEntries(
    Object.entries(value || {}).map(([key, amount]) => [
      key,
      Number(amount || 0),
    ]),
  );

const buildSelectedItemUsers = (quickSalesItems, users) => {
  const userIds = new Set(
    (quickSalesItems || [])
      .filter((item) => item.user_id)
      .map((item) => String(item.user_id)),
  );
  const activeUsers = (users || []).filter((user) =>
    userIds.has(String(user.id)),
  );
  const selectedDeletedUsers = (quickSalesItems || [])
    .map((item) => item?.user)
    .filter((user) => user?.is_deleted && userIds.has(String(user.id)));

  return [
    ...activeUsers,
    ...selectedDeletedUsers.filter(
      (deletedUser) =>
        !activeUsers.some(
          (activeUser) => String(activeUser.id) === String(deletedUser.id),
        ),
    ),
  ];
};

const buildZeroedUserTips = (selectedItemUsers) =>
  selectedItemUsers.reduce((acc, user) => {
    acc[String(user.id)] = 0;
    return acc;
  }, {});

const buildInitialRemovedUserIds = ({
  shouldAddTips,
  tipAmount,
  quickSalesItems,
  userTips,
}) => {
  if (!shouldAddTips || Number(tipAmount || 0) <= 0) {
    return [];
  }

  return (quickSalesItems || [])
    .filter((item) => item.user_id)
    .map((item) => String(item.user_id))
    .filter(
      (userId) =>
        Object.prototype.hasOwnProperty.call(userTips, userId) &&
        Number(userTips[userId] || 0) <= 0,
    );
};

const buildDistributedUserTips = ({
  quickSalesItems,
  selectedItemUsers,
  draftRemovedUserIds,
  draftTipType,
  draftTipValue,
  tipBaseAmount,
  tipCalculationSettings,
  currentDraftUserTips,
}) => {
  if (!draftTipValue || !draftTipType || !selectedItemUsers.length) {
    return null;
  }

  const visibleUsers = selectedItemUsers.filter(
    (user) => !draftRemovedUserIds.includes(String(user.id)),
  );
  if (!visibleUsers.length) {
    return null;
  }

  const userItemTotals = {};
  (quickSalesItems || []).forEach((item) => {
    if (!item.user_id) return;
    if (
      draftTipType === "percentage" &&
      item.type === "services" &&
      tipCalculationSettings?.tip_on_services === false
    ) {
      return;
    }
    if (
      draftTipType === "percentage" &&
      item.type === "products" &&
      tipCalculationSettings?.tip_on_products === false
    ) {
      return;
    }
    if (
      draftTipType === "percentage" &&
      item.type === "packages" &&
      tipCalculationSettings?.tip_on_packages === false
    ) {
      return;
    }

    const userId = String(item.user_id);
    if (draftRemovedUserIds.includes(userId)) return;

    const itemPrice =
      item.type === "products" ? (item.retail_cost ?? item.price) : item.price;
    const itemTotal = (itemPrice || 0) * (item.quantity || 1);
    userItemTotals[userId] = (userItemTotals[userId] || 0) + itemTotal;
  });

  const grandTotal = Object.values(userItemTotals).reduce((a, b) => a + b, 0);
  if (grandTotal === 0) {
    return null;
  }

  let resolvedTipAmount = Number(draftTipValue);
  if (draftTipType === "percentage") {
    resolvedTipAmount =
      (Number(tipBaseAmount || 0) * Number(draftTipValue)) / 100;
  }

  if (resolvedTipAmount <= 0) {
    return null;
  }

  const nextTipsObject = { ...currentDraftUserTips };
  visibleUsers.forEach((user) => {
    const userId = String(user.id);
    const userShare = (userItemTotals[userId] || 0) / grandTotal;
    nextTipsObject[userId] = Number((resolvedTipAmount * userShare).toFixed(2));
  });

  return nextTipsObject;
};

export const QuickSaleTipModal = ({
  form,
  isOpen,
  setIsOpen,
  setRecalculateInvoiceSummary,
  quickSalesItems,
  tipOptions,
  tipCalculationSettings,
  users,
  packageSummary,
  onConfirm,
}) => {
  const initialTipAmount = form.getValues("tip_amount");
  const initialTipType = form.getValues("tip_type") || "percentage";
  const initialUserTips = sanitizeTipsObject(form.getValues("user_tips") || {});
  const initialShouldAddTips = Boolean(form.getValues("shouldAddTips"));
  const defaultTipPercentage = Number(
    form.getValues("default_tip_percentage") || 0,
  );
  const initialRemovedUserIds = buildInitialRemovedUserIds({
    shouldAddTips: initialShouldAddTips,
    tipAmount: initialTipAmount,
    quickSalesItems,
    userTips: initialUserTips,
  });

  const tipForm = useForm({
    defaultValues: {
      draft_tip_value: initialTipAmount ?? "",
      draft_tip_type: initialTipType,
      draft_user_tips: initialUserTips,
      draft_removed_user_ids: initialRemovedUserIds,
    },
  });
  const [showAddUserList, setShowAddUserList] = useState(false);
  const tipBaseAmount = Number(packageSummary?.tip_base_amount || 0);
  const draftState = useWatch({
    control: tipForm.control,
    defaultValue: tipForm.getValues(),
  });
  const hasDraftUserTips =
    Object.keys(draftState?.draft_user_tips || {}).length > 0;
  const selectedItemUsers = useMemo(
    () => buildSelectedItemUsers(quickSalesItems, users),
    [quickSalesItems, users],
  );
  const TipsOptions = useMemo(() => {
    const total = packageSummary?.tip_base_amount || 0;

    return [
      { value: 0, label: "No tip" },
      ...(tipOptions || []).map((p) => {
        const amount = (total * p) / 100;

        return {
          value: p,
          label1: `${p}%`,
          label2: formatCurrency(amount),
        };
      }),
    ];
  }, [tipOptions, packageSummary?.tip_base_amount]);

  useEffect(() => {
    if (!isOpen || !defaultTipPercentage) return;
    if (Number(draftState.draft_tip_value) > 0 || hasDraftUserTips) return;

    tipForm.setValue("draft_tip_value", Number(defaultTipPercentage));
    tipForm.setValue("draft_tip_type", "percentage");
  }, [
    defaultTipPercentage,
    draftState.draft_tip_value,
    hasDraftUserTips,
    isOpen,
  ]);

  useEffect(() => {
    const nextTipsObject = buildDistributedUserTips({
      quickSalesItems,
      selectedItemUsers,
      draftRemovedUserIds: draftState.draft_removed_user_ids,
      draftTipType: draftState.draft_tip_type,
      draftTipValue: draftState.draft_tip_value,
      tipBaseAmount: packageSummary?.tip_base_amount || 0,
      tipCalculationSettings,
      currentDraftUserTips: draftState.draft_user_tips,
    });
    if (!nextTipsObject) return;

    const currentTipsString = JSON.stringify(
      sanitizeTipsObject(draftState.draft_user_tips),
    );
    const nextTipsString = JSON.stringify(sanitizeTipsObject(nextTipsObject));
    if (currentTipsString === nextTipsString) return;

    tipForm.setValue("draft_user_tips", nextTipsObject);
  }, [
    draftState.draft_removed_user_ids,
    draftState.draft_tip_type,
    draftState.draft_tip_value,
    draftState.draft_user_tips,
    packageSummary?.tip_base_amount,
    quickSalesItems,
    selectedItemUsers,
    tipCalculationSettings?.tip_on_packages,
    tipCalculationSettings?.tip_on_products,
    tipCalculationSettings?.tip_on_services,
  ]);

  const handleTipSelect = (value, type = "percentage") => {
    const tipAmount = value ? Number(value) : 0;
    const tipTypeValue = value ? type : "percentage";

    tipForm.setValue("draft_tip_value", tipAmount);
    tipForm.setValue("draft_tip_type", tipTypeValue);

    if (!value) {
      tipForm.setValue("draft_removed_user_ids", []);
      tipForm.setValue(
        "draft_user_tips",
        buildZeroedUserTips(selectedItemUsers),
      );
    }
  };

  const handleTipTypeChange = (value) => {
    tipForm.setValue("draft_tip_type", value);
    tipForm.setValue("draft_tip_value", "");
  };

  const handleResetTip = () => {
    form.setValue("tip_amount", "");
    form.setValue("tip_type", "amount");
    form.setValue("shouldAddTips", false);
    form.setValue("user_tips", {});
    tipForm.setValue("draft_removed_user_ids", []);
    setRecalculateInvoiceSummary(true);
    setIsOpen(false);
    onConfirm?.();
  };

  const handleCancel = () => {
    form.setValue("tipModalSource", null);
    setIsOpen(false);
  };

  const handleContinue = () => {
    const updatedTips = { ...sanitizeTipsObject(draftState.draft_user_tips) };
    draftState.draft_removed_user_ids.forEach((userId) => {
      updatedTips[userId] = 0;
    });

    form.setValue("tip_amount", Number(draftState.draft_tip_value || 0));
    form.setValue("tip_type", draftState.draft_tip_type);
    form.setValue("user_tips", updatedTips);
    form.setValue("shouldAddTips", true);
    setRecalculateInvoiceSummary(true);
    setIsOpen(false);
    onConfirm?.();
  };

  const handleRemoveUserTip = (userId) => {
    const updated = { ...draftState.draft_user_tips };
    delete updated[userId];
    tipForm.setValue("draft_user_tips", updated);
    tipForm.setValue("draft_removed_user_ids", [
      ...draftState.draft_removed_user_ids,
      userId,
    ]);
  };

  const handleRestoreUser = (userId) => {
    setShowAddUserList(false);
    tipForm.setValue(
      "draft_removed_user_ids",
      draftState.draft_removed_user_ids.filter((id) => id !== userId),
    );
    tipForm.setValue("draft_user_tips", {
      ...draftState.draft_user_tips,
      [userId]: 0,
    });
  };

  const totalTipAmount = Object.values(draftState.draft_user_tips).reduce(
    (a, b) => a + Number(b || 0),
    0,
  );

  return (
    <Modal
      showModal={isOpen}
      setShowModal={handleCancel}
      className="z-60 flex max-w-lg flex-col overflow-hidden"
    >
      <ModalTitle
        title="Tip amount"
        description="Based on items before discounts or fees are applied"
        onClose={handleCancel}
      />

      <div
        className={cn(
          "w-full gap-y-6 px-6 pt-5 pb-6",
          "max-md:max-h-[calc(100dvh-200px)] max-md:overflow-auto",
        )}
      >
        <div className="space-y-5">
          <div className="grid grid-cols-4 gap-3">
            {TipsOptions.map((option) => {
              const isSelected =
                Number(option.value) === 0
                  ? Number(draftState.draft_tip_value) === 0
                  : draftState.draft_tip_type === "percentage" &&
                    Number(draftState.draft_tip_value) === Number(option.value);

              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleTipSelect(option.value)}
                  className={cn(
                    "flex min-h-[72px] flex-col items-center justify-center rounded-xl border px-3 py-4 text-sm font-medium transition-all",
                    isSelected
                      ? "border-neutral-900 bg-neutral-200 text-neutral-900"
                      : "border-neutral-200 bg-white text-neutral-800 hover:bg-neutral-50",
                  )}
                >
                  {option.label ? (
                    <span>{option.label}</span>
                  ) : (
                    <>
                      <span className="text-base font-semibold">
                        {option.label1}
                      </span>
                      <span className="mt-0.5 text-sm text-neutral-500">
                        {option.label2}
                      </span>
                    </>
                  )}
                </button>
              );
            })}
          </div>

          <div className="space-y-4 border-t pt-4">
            <p className="text-sm font-medium text-neutral-700">
              Or add a custom tip:
            </p>

            <p className="text-sm font-medium text-neutral-700"></p>
            <TipAmountInput
              subtotal={packageSummary?.subtotal || 0}
              tipForm={tipForm}
              draftState={draftState}
              handleTipTypeChange={handleTipTypeChange}
              maxValue={
                draftState.draft_tip_type === "percentage" ? 100 : tipBaseAmount
              }
            />
          </div>

          <div className="space-y-4 border-t pt-4">
            <p className="text-sm font-medium text-neutral-700">
              Or manually split tip between team members
            </p>

            {selectedItemUsers
              .filter(
                (user) =>
                  !draftState.draft_removed_user_ids.includes(String(user.id)),
              )
              .map((user) => {
                const userId = String(user.id);
                return (
                  <div key={userId} className="flex items-center gap-3">
                    <div className="flex-1">
                      <div className="space-y-1 rounded-lg border border-neutral-300 p-3">
                        <p className="text-sm font-medium text-neutral-500">
                          {getFullName(user.first_name, user.last_name)}
                        </p>
                      </div>
                    </div>

                    <div className="w-32">
                      <UserTipField tipForm={tipForm} userId={userId} />
                    </div>

                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      onClick={() => handleRemoveUserTip(userId)}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                );
              })}

            {draftState.draft_removed_user_ids.length > 0 && (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowAddUserList((prev) => !prev)}
                  className="flex w-full items-center gap-2 rounded-lg border border-dashed border-neutral-300 px-3 py-2 text-sm text-neutral-600 transition hover:bg-neutral-50"
                >
                  <span className="text-lg leading-none">+</span>
                  Add team member
                </button>

                {showAddUserList && (
                  <div className="absolute z-10 mt-1 w-full overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-md">
                    {selectedItemUsers
                      .filter((user) =>
                        draftState.draft_removed_user_ids.includes(
                          String(user.id),
                        ),
                      )
                      .map((user) => (
                        <button
                          key={user.id}
                          type="button"
                          onClick={() => handleRestoreUser(String(user.id))}
                          className="w-full px-4 py-2.5 text-left text-sm text-neutral-700 transition hover:bg-neutral-50"
                        >
                          {getFullName(user.first_name, user.last_name)}
                        </button>
                      ))}
                  </div>
                )}
              </div>
            )}

            <p className="text-sm text-neutral-600">
              Total tip: {formatCurrency(totalTipAmount)}
            </p>
          </div>
        </div>
      </div>

      <ModalFooter>
        {initialShouldAddTips && (
          <Button
            variant="destructive"
            onClick={handleResetTip}
            className="mr-auto flex items-center gap-2"
          >
            <Trash2 className="h-4 w-4" />
            Remove
          </Button>
        )}

        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button onClick={handleContinue}>Continue</Button>
        </div>
      </ModalFooter>
    </Modal>
  );
};
