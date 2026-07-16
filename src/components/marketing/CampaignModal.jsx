"use client";

import React, { useEffect } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { cn } from "@/lib/utils";
import { useMarketingCampaign } from "@/app/(auth)/marketing/actions/MarketingContext";
import { MARKETING_TYPES } from "@/app/(auth)/marketing/actions/useMarketingUtils";
import CampaignStep1Message from "./CampaignStep1Message";
import CampaignStep2Audience from "./CampaignStep2Audience";
import CampaignStep3Review from "./CampaignStep3Review";
import CampaignPreview from "./CampaignPreview";

const CAMPAIGN_STEPS = [
  { id: 1, label: "Create message" },
  { id: 2, label: "Select clients" },
  { id: 3, label: "Review and send" },
];

export default function CampaignModal({ type }) {
  const campaign = useMarketingCampaign(type);
  const {
    currentStep,
    fetchClients,
    fetchTemplates,
    hasLoadedTemplates,
    isCampaignModalOpen,
  } = campaign;
  const view = getCampaignModalView(campaign);

  useEffect(() => {
    if (isCampaignModalOpen && currentStep === 2) {
      fetchClients();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCampaignModalOpen, currentStep]);

  useEffect(() => {
    if (isCampaignModalOpen && !hasLoadedTemplates) {
      fetchTemplates();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCampaignModalOpen]);

  return (
    <Modal
      showModal={isCampaignModalOpen}
      setShowModal={view.setShowModal}
      className="max-w-[1480px]"
    >
      <div
        className="flex w-full items-stretch gap-3"
        style={{ height: "88vh" }}
      >
        <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-2xl bg-white shadow-xl">
          <ModalHeader campaign={campaign} view={view} />
          <StepNav campaign={campaign} />
          <StepContent type={type} campaign={campaign} />
        </div>
        <PreviewPanel type={type} campaign={campaign} view={view} />
      </div>
    </Modal>
  );
}

function ModalHeader({ campaign, view }) {
  const { closeCampaignModal } = campaign;
  const { modalTitle } = view;

  return (
    <div className="flex shrink-0 flex-col gap-3 px-4 py-3 sm:px-6">
      <h2 className="text-center text-base leading-tight font-semibold text-neutral-900 sm:text-lg">
        {modalTitle}
      </h2>
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={closeCampaignModal}>
          Cancel
        </Button>
        <ModalActions campaign={campaign} view={view} />
      </div>
    </div>
  );
}

function ModalActions({ campaign, view }) {
  const { handleSubmitCampaign, isSendingTest } = campaign;
  const { primaryAction, primaryDisabled, primaryLabel, showTestButton } = view;

  return (
    <div className="flex items-center gap-2">
      {showTestButton && (
        <Button
          variant="outline"
          onClick={() => handleSubmitCampaign(true)}
          disabled={isSendingTest}
        >
          <span className="hidden sm:inline">Send me a test</span>
          <span className="sm:hidden">Test</span>
        </Button>
      )}
      <Button onClick={primaryAction} disabled={primaryDisabled}>
        {primaryLabel}
      </Button>
    </div>
  );
}

function StepNav({ campaign }) {
  return (
    <div className="flex flex-shrink-0 gap-2 px-4 pt-1 pb-2 sm:gap-4 sm:px-6 lg:gap-6">
      {CAMPAIGN_STEPS.map((step) => (
        <StepNavButton key={step.id} step={step} campaign={campaign} />
      ))}
    </div>
  );
}

function StepNavButton({ step, campaign }) {
  const { goToStep } = campaign;
  const view = getStepNavButtonView(step, campaign);
  const { className, isClickable, label, labelClassName, showCheck } = view;

  return (
    <button
      type="button"
      disabled={!isClickable}
      onClick={() => isClickable && goToStep(step.id)}
      className={className}
    >
      <span className={labelClassName}>
        {showCheck && <Check size={11} strokeWidth={3} />}
        {label}
      </span>
    </button>
  );
}

function StepContent({ type, campaign }) {
  const { currentStep } = campaign;

  if (currentStep === 3) {
    return (
      <div className="flex min-h-0 flex-1 flex-col">
        <CampaignStep3Review type={type} />
      </div>
    );
  }

  return (
    <div className="min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-6 lg:px-8">
      {currentStep === 1 && <CampaignStep1Message type={type} />}
      {currentStep === 2 && <CampaignStep2Audience type={type} />}
    </div>
  );
}

function PreviewPanel({ type, campaign, view }) {
  const { formValues, selectedClientsCount } = campaign;
  const { showPreviewPanel } = view;

  if (!showPreviewPanel) return null;

  return (
    <div
      className="hidden flex-shrink-0 flex-col overflow-hidden rounded-2xl bg-white shadow-xl lg:flex"
      style={{ width: 430 }}
    >
      <div className="flex-shrink-0 px-5 pt-4 pb-3">
        <p className="text-xs font-semibold tracking-widest text-neutral-400 uppercase">
          Preview
        </p>
      </div>
      <div className="min-h-0 flex-1 px-6 pb-4">
        <CampaignPreview
          type={type}
          formValues={formValues}
          clientCount={selectedClientsCount}
        />
      </div>
    </div>
  );
}

function getCampaignModalView(campaign) {
  const {
    closeCampaignModal,
    currentStep,
    handleSubmitCampaign,
    insufficientCredits,
    isSendingCampaign,
    selectedClientIds,
    type,
  } = campaign;
  const isReviewStep = currentStep === 3;
  const isAudienceStep = currentStep === 2;

  return {
    modalTitle:
      type === MARKETING_TYPES.SMS ? "New text campaign" : "New email campaign",
    showPreviewPanel: !isReviewStep,
    showTestButton: isReviewStep,
    primaryLabel: isReviewStep ? "Send now" : "Continue",
    primaryAction: isReviewStep
      ? () => handleSubmitCampaign(false)
      : getContinueHandler(campaign),
    primaryDisabled: isReviewStep
      ? isSendingCampaign || insufficientCredits
      : isAudienceStep && selectedClientIds.length === 0,
    setShowModal: (value) => {
      if (!value) closeCampaignModal();
    },
  };
}

function getContinueHandler(campaign) {
  const { currentStep, handleStep1Continue, handleStep2Continue } = campaign;

  if (currentStep === 1) return handleStep1Continue;
  if (currentStep === 2) return handleStep2Continue;

  return undefined;
}

function getStepNavButtonView(step, campaign) {
  const { completedSteps, currentStep, selectedClientsCount } = campaign;
  const isCurrent = currentStep === step.id;
  const isCompleted = completedSteps.includes(step.id);
  const isClickable = isCompleted || step.id < currentStep;
  const label =
    step.id === 2 && (isCompleted || currentStep >= 2)
      ? `Select clients (${selectedClientsCount})`
      : step.label;

  return {
    isClickable,
    label,
    showCheck: isCompleted && !isCurrent,
    className: cn(
      "flex-1 pt-3 border-t-2 text-left transition-colors",
      isCurrent || isCompleted ? "border-neutral-900" : "border-neutral-200",
      isClickable && !isCurrent
        ? "cursor-pointer"
        : !isClickable
          ? "cursor-default"
          : "",
    ),
    labelClassName: cn(
      "text-sm sm:text-sm lg:text-base font-medium flex items-center gap-1 transition-colors",
      isCurrent || isCompleted ? "text-neutral-900" : "text-neutral-400",
    ),
  };
}
