"use client";

import React, { useEffect, useState } from "react";
import moment from "moment/moment";

import useApi from "@/hooks/useApi";
import { Button } from "@/components/ui/button";
import { Modal, ModalFooter, ModalTitle } from "@/components/ui/modal";
import { Download } from "lucide-react";
import { useSession } from "next-auth/react";
import { StatusBadge, formatCurrency, cn } from "@/lib/utils";

const InvoicePaymentViewDetails = function ({
  isViewPaymentDetail,
  setIsViewPaymentDetail,
  isCustomerHub = false,
  isQuote = false,
}) {
  const api = useApi();
  const { status } = useSession();

  const [paymentDetails, setPaymentDetails] = useState([]);

  // Centralized function to fetch payment details
  const fetchPaymentDetails = async (paymentId) => {
    try {
      const response = await api.get(
        isCustomerHub
          ? `/api/client-hub/show-invoice-payment/${paymentId}`
          : isQuote
            ? `/api/show-quote-payment/${paymentId}`
            : `/api/show-invoice-payment/${paymentId}`,
      );
      if (response.data) {
        setPaymentDetails(response.data);
        return response.data;
      }
      return null;
    } catch (error) {
      console.error("Error fetching payment details:", error);
      return null;
    }
  };

  useEffect(() => {
    if (status === "loading" || !isViewPaymentDetail?.id) return;
    fetchPaymentDetails(isViewPaymentDetail.id);
  }, [isViewPaymentDetail?.id]);

  const downloadInvoicePdf = async () => {
    try {
      const invoiceId = paymentDetails?.payment?.invoice_id;
      if (!invoiceId) return;
      const response = await api.get(
        isQuote
          ? `api/quote-payment-receipt-pdf/${isViewPaymentDetail.id}`
          : `api/payment-receipt-pdf/${invoiceId}`,
      );
      if (response.data && response.data.pdf_url) {
        setIsViewPaymentDetail({ id: null, model: false });
        window.open(response.data.pdf_url, "_blank");
      } else {
        console.error("Failed to get PDF URL");
      }
    } catch (error) {
      console.error("Error Downloading PDF invoice:", error);
    }
  };

  return (
    <Modal
      className="z-60 m-auto max-w-lg overflow-hidden"
      setShowModal={() => {
        setIsViewPaymentDetail({ id: null, model: false });
      }}
      showModal={isViewPaymentDetail.model}
    >
      <ModalTitle
        title={"View payment details"}
        onClose={() => {
          setIsViewPaymentDetail({ id: null, model: false });
        }}
      />
      <div
        className={cn(
          "w-full gap-y-6 max-md:overflow-auto",
          "max-md:max-h-[calc(100dvh-200px)]",
          "md:[&>div]:max-h-[calc(100dvh-200px)]",
        )}
      >
        <div className="space-y-4 p-6 [-ms-overflow-style:none] [scrollbar-width:none] md:overflow-auto [&::-webkit-scrollbar]:hidden">
          <div className="flex flex-col items-center px-6 py-4 text-center">
            <h2 className="mb-2 text-4xl">
              {formatCurrency(paymentDetails?.payment?.amount)}
            </h2>
            <p className="cursor-pointer text-sm text-neutral-600">
              Payment for {isQuote ? "Quote" : "Invoice"}{" "}
              <span
                className="font-medium text-neutral-600"
                onClick={() =>
                  setIsViewPaymentDetail({ id: null, model: false })
                }
              >
                #
                {isQuote
                  ? paymentDetails?.payment?.quote_id
                  : paymentDetails?.payment?.invoice_id}
              </span>
            </p>
            <p className="mt-1 text-xs text-neutral-600">
              {moment(paymentDetails?.payment?.payment_date).format(
                "ddd, MMM DD, YYYY",
              )}
            </p>
          </div>

          <hr className="m-auto my-4 w-60 border-neutral-200" />

          <div className="px-6">
            {paymentDetails?.payment?.payment_mode !== "online" && (
              <div className="grid grid-cols-2 gap-4 py-2">
                <p className="text-sm text-neutral-600">Status</p>
                <div className="text-sm">
                  <StatusBadge status={paymentDetails?.payment?.status} />
                </div>
              </div>
            )}
            <div className="grid grid-cols-2 gap-4 py-2">
              <p className="text-sm text-neutral-600">Payment Method</p>
              <p className="text-sm">
                {paymentDetails?.payment?.payment_mode}
              </p>
            </div>
          </div>
        </div>
        <ModalFooter>
          <div className="flex justify-end">
            <Button
              variant="outline"
              type="button"
              onClick={downloadInvoicePdf}
            >
              <Download />
              Download pdf
            </Button>
          </div>
        </ModalFooter>
      </div>
    </Modal>
  );
};
export default InvoicePaymentViewDetails;
