"use client";

import React from "react";
import { Trash2 } from "lucide-react";
import { Modal, ModalFooter, ModalTitle } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { FormProvider, useWatch } from "react-hook-form";
import { cn } from "@/lib/utils";
import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

export const EditPackage = ({
  form,
  isOpen,
  setIsOpen,
  quickSalesItems,
  setRecalculateInvoiceSummary,
}) => {
  if (!form) {
    console.error("ClientProviderPicker must be used inside a FormProvider");
    return null;
  }
  const { control } = form;

  const selectedItemData = useWatch({
    control,
    name: "selected_item",
  });

  const getTitle = (item) => {
    if (!item) return "";

    if (item.type === "services") {
      return item?.name ?? "";
    }

    if (item.type === "products") {
      return item?.product_name ?? "";
    }

    if (item.type === "packages") {
      return item?.name ?? "";
    }

    return "Unknown product";
  };

  function handleClose() {
    setIsOpen(false);
  }

  async function handleSave() {
    const isValid = await form.trigger("quantity");
    if (!isValid) return;

    const currentItems = form.watch("quickSalesItems") || [];
    const updatedPrice = form.watch("price");
    const updatedQuantity = form.watch("quantity");

    const updatedItems = currentItems.map((item) =>
      item.uid === selectedItemData?.uid
        ? { ...item, price: updatedPrice, quantity: updatedQuantity }
        : item,
    );

    form.setValue("quickSalesItems", updatedItems);
    setIsOpen(false);
    setRecalculateInvoiceSummary(true);
  }

  const handleRemoveProduct = () => {
    const removeItem = quickSalesItems.filter(
      (item) => item.uid !== selectedItemData?.uid,
    );
    form.setValue("quickSalesItems", removeItem);
    setIsOpen(false);
    setRecalculateInvoiceSummary(true);
  };

  return (
    <>
      <Modal
        showModal={isOpen}
        setShowModal={() => setIsOpen(false)}
        className="z-60 flex max-w-lg flex-col overflow-hidden"
      >
        <ModalTitle
          title="Select client and provider for sale."
          description="You can add additional items in the next step."
          onClose={() => setIsOpen(false)}
        />

        <FormProvider {...form}>
          <div
            className={cn(
              "w-full gap-y-6 px-6 pt-5 pb-6",
              "max-md:max-h-[calc(100dvh-200px)] max-md:overflow-auto",
              "md:[&>div]:max-h-[calc(100dvh-200px)]",
            )}
          >
            <div className="space-y-4 md:overflow-auto">
              <div className="space-y-1 rounded-lg border border-neutral-300 p-3">
                <p className="text-sm font-medium text-neutral-500">
                  {selectedItemData?.type === "services"
                    ? "Service name"
                    : selectedItemData?.type === "products"
                      ? "Product name"
                      : "Package name"}
                </p>

                <h3 className="text-lg font-semibold break-words text-neutral-900">
                  {getTitle(selectedItemData) || "—"}
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormField
                  control={control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input type="number" label="Price" min={1} {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={control}
                  name="quantity"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          type="number"
                          label="Quantity"
                          stepper
                          min={1}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
          </div>
        </FormProvider>

        <ModalFooter>
          <Button
            variant="destructive"
            onClick={() => handleRemoveProduct()}
            className="mr-auto flex items-center gap-2"
          >
            <Trash2 className="h-4 w-4" />
            Remove
          </Button>

          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button onClick={handleSave}>Done</Button>
          </div>
        </ModalFooter>
      </Modal>
    </>
  );
};
