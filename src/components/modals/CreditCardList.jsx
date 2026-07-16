import Image from "next/image";
import { Modal, ModalFooter, ModalTitle } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { CreditCard, Loader2 } from "lucide-react";
import { cardLogos } from "@/lib/utils";
import { cn } from "@/lib/utils";
import React, { useEffect, useState } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const CreditCardList = ({
  isCardOnFile,
  setIsCardOnFile,
  paymentMethodOptions = [],
  selectedCard,
  setSelectedCard,
  setSelectedPayment,
  onSuccess,
  isLoadingOptions = false,
}) => {
  const [tempSelectedCard, setTempSelectedCard] = useState(selectedCard);

  const closeAddCard = () => setIsCardOnFile(false);

  useEffect(() => {
    if (isCardOnFile) {
      setTempSelectedCard(selectedCard);
    }
  }, [isCardOnFile, selectedCard]);

  const handleSave = () => {
    if (!tempSelectedCard) return;
    setSelectedCard(tempSelectedCard);
    setSelectedPayment(true);
    setIsCardOnFile(false);
    onSuccess?.();
  };

  return (
    <Modal
      className="m-auto max-w-lg overflow-hidden z-50"
      setShowModal={closeAddCard}
      showModal={isCardOnFile}
    >
      <ModalTitle title="Select a Saved Card" onClose={closeAddCard} />
      <div className="max-h-[400px] overflow-y-auto px-4 py-2 mb-2">
        {isLoadingOptions ? (
          <div className="flex h-full w-full items-center justify-center">
            <Loader2 className="animate-spin" />
          </div>
        ) : paymentMethodOptions?.length > 0 ? (
          <RadioGroup
            value={tempSelectedCard?.id?.toString()}
            onValueChange={(value) => {
              const selected = paymentMethodOptions.find(
                (item) => item.id.toString() === value,
              );
              setTempSelectedCard(selected);
            }}
          >
            {paymentMethodOptions.map((paymentMethod) => {
              return (
                <div
                  className={cn(
                    " flex items-center justify-between rounded-lg border p-3 cursor-pointer",
                    tempSelectedCard?.id === paymentMethod.id
                      ? "border-neutral-600 bg-neutral-50"
                      : "border-neutral-200",
                  )}
                  key={paymentMethod.id}
                  onClick={() => setTempSelectedCard(paymentMethod)}
                >
                  <div className="flex flex-1 items-center gap-x-3">
                    <RadioGroupItem value={paymentMethod.id.toString()} />

                    <div className="rounded border p-2">
                      <Image
                        src={
                          cardLogos[paymentMethod.card.brand] ||
                          "/logos/default.png"
                        }
                        alt={paymentMethod.card.display_brand}
                        width={40}
                        height={25}
                      />
                    </div>

                    <div className="flex flex-col">
                      <span className="text-base">
                        <span className="mr-2">
                          {paymentMethod.card.display_brand}
                        </span>
                        ••••
                        <span className="ml-1 text-xs">
                          {paymentMethod.card.last4}
                        </span>
                      </span>

                      <span className="text-xs text-neutral-500">
                        Expires {paymentMethod.card.exp_month}/
                        {paymentMethod.card.exp_year}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </RadioGroup>
        ) : (
          <div className="mx-auto mb-5 flex max-w-md items-start space-x-3 rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-neutral-700 shadow-sm">
            <CreditCard className="mt-1 h-8 w-8 text-neutral-500" />
            <div>
              <h4 className="text-sm font-semibold">No Cards Added</h4>
              <p className="mt-1 text-xs">You haven't added any cards yet.</p>
            </div>
          </div>
        )}
      </div>

      <ModalFooter>
        <Button disabled={!tempSelectedCard} onClick={handleSave}>
          Save
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default CreditCardList;
