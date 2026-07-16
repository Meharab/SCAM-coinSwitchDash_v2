import useApi from "@/hooks/useApi";
import { Button } from "@/components/ui/button";
import { Modal, ModalFooter, ModalTitle } from "@/components/ui/modal";
import {
  CardElement,
  Elements,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { trackAddPaymentMethod } from "@/lib/gtag";

const AddCreditCard = ({
  isAddCard,
  setIsAddCard,
  invoiceViewData,
  reFetchInvoice,
  isCustomerHub = false,
}) => {
  const api = useApi();
  const targetClientId =
    invoiceViewData?.account_client_id ??
    invoiceViewData?.client?.client_id ??
    invoiceViewData?.client_id;
  const setupIntentPayload = {
    client_id: targetClientId,
    ...(invoiceViewData?.appointment_id
      ? { appointment_id: invoiceViewData.appointment_id }
      : {}),
    ...(invoiceViewData?.invoice_id ? { invoice_id: invoiceViewData.invoice_id } : {}),
  };

  const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY);

  const closeAddCard = () => {
    setIsAddCard(false);
  };

  const CardComponent = () => {
    const [loading, setLoading] = useState(null);
    const [errorMessage, setErrorMessage] = useState(null);

    const stripe = useStripe();
    const elements = useElements();

    const handleAddCard = async () => {
      if (!stripe || !elements) return;
      if (!targetClientId) {
        setErrorMessage("Client not found.");
        return;
      }

      const StripeCardElement = elements.getElement(CardElement);
      setLoading(true);
      setErrorMessage(null);
      try {
        const { data } = await api.post(
          isCustomerHub
            ? `api/client-hub/client-setup-intent`
            : `api/client-setup-intent`,
          setupIntentPayload,
        );

        const clientSecret = data?.data?.client_secret;
        if (!clientSecret) {
          setErrorMessage("Unable to prepare card setup.");
          return;
        }

        const { error, setupIntent } = await stripe.confirmCardSetup(
          clientSecret,
          {
            payment_method: {
              card: StripeCardElement,
            },
          },
        );

        if (error) {
          setErrorMessage(error.message);
          return;
        }

        if (setupIntent?.status === "succeeded") {
          toast.success("Card added successfully");
          trackAddPaymentMethod({
            location: isCustomerHub ? "client_hub" : "staff_billing",
          });
          reFetchInvoice(invoiceViewData?.id);
          closeAddCard();
          return;
        }

        setErrorMessage("Card setup was not completed.");
      } catch (error) {
        setErrorMessage(
          error?.response?.data?.message ||
            error?.message ||
            "Unable to save this card right now.",
        );
      } finally {
        setLoading(false);
      }
    };

    return (
      <>
        <div className="px-6 py-4">
          <CardElement
            options={{
              classes: {
                base: "text-neutral-300 p-4 border-2 rounded-lg",
              },
            }}
          />
          {errorMessage && (
            <p className="mt-1 text-md text-red-400">{errorMessage}</p>
          )}
        </div>
        <ModalFooter>
          <div className="flex justify-end space-x-3">
            <Button onClick={handleAddCard} type="submit" disabled={loading}>
              {loading && <Loader2 className="animate-spin" />}
              Add Card
            </Button>
          </div>
        </ModalFooter>
      </>
    );
  };

  return (
    <Modal
      className="z-60 m-auto max-w-lg overflow-hidden"
      setShowModal={() => {
        setIsAddCard(false);
      }}
      showModal={isAddCard}
    >
      <ModalTitle
        title={"Add Card"}
        description={
          isCustomerHub
            ? "This will save a new credit card to your account which will be used for future payments"
            : "This will save a new credit card to this customer's account for future payments"
        }
        onClose={closeAddCard}
      />
      <Elements stripe={stripePromise}>
        <CardComponent />
      </Elements>
    </Modal>
  );
};

export default AddCreditCard;
