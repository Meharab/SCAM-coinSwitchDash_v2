import { Modal, ModalFooter, ModalTitle } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import React from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

export const WarningModal = ({
  isOpen,
  setIsOpen,
  title,
  description,
  children,
  confirmText,
  cancelText,
  handleSubmit,
  className,
  secondaryDescription,
  confirmButtonVariant = "default",
  showCancelButton = true,
  isSubmitting = false,
}) => {
  const closeModal = () => {
    if (isSubmitting) return;
    setIsOpen(false);
  };

  return (
    <Modal
      className={cn("m-auto max-w-md overflow-hidden", className)}
      showModal={isOpen}
      setShowModal={closeModal}
    >
      <ModalTitle title={title} onClose={closeModal} />
      <div className="space-y-2 px-5 pb-4 sm:px-6">
        {description && (
          <p className="text-base text-neutral-600">{description}</p>
        )}

        {secondaryDescription && (
          <p className="text-base text-neutral-600">{secondaryDescription}</p>
        )}

        {children}
      </div>
      <ModalFooter>
        {showCancelButton && (
          <Button
            type="button"
            variant="outline"
            onClick={closeModal}
            disabled={isSubmitting}
          >
            {cancelText}
          </Button>
        )}
        <Button
          type={"button"}
          variant={confirmButtonVariant}
          onClick={handleSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting && <Loader2 className="animate-spin" />}
          {confirmText}
        </Button>
      </ModalFooter>
    </Modal>
  );
};
