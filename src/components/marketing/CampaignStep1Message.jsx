"use client";

import React, { useRef } from "react";
import NextImage from "next/image";
import { Settings2, Trash2, Upload } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import InlineLoader from "@/components/ui/InlineLoader";
import { WarningModal } from "@/components/modals/WarningModal";
import { useMarketingCampaign } from "@/app/(auth)/marketing/actions/MarketingContext";
import { MARKETING_TYPES } from "@/app/(auth)/marketing/actions/useMarketingUtils";
import { Button } from "@/components/ui/button";

export default function CampaignStep1Message({ type }) {
  const campaign = useMarketingCampaign(type);
  const fileInputRef = useRef(null);
  const view = getMessageStepView(campaign, type);
  const {
    clearCampaignImage,
    isImageRemoveOpen,
    messageForm,
    setIsImageRemoveOpen,
  } = campaign;

  const clearImage = () => {
    clearCampaignImage();
    setIsImageRemoveOpen(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <>
      <div className="flex flex-col gap-6">
        <Form {...messageForm}>
          <form className="flex flex-col gap-6" noValidate>
            {view.showSubject && <SubjectField campaign={campaign} />}
            <MessageField campaign={campaign} view={view} />
            <ImageField
              campaign={campaign}
              view={view}
              fileInputRef={fileInputRef}
            />
          </form>
        </Form>
        <TemplateGrid campaign={campaign} view={view} />
      </div>

      <WarningModal
        isOpen={isImageRemoveOpen}
        setIsOpen={setIsImageRemoveOpen}
        title="Delete image?"
        description="Are you sure you want to delete the selected image?"
        confirmText="Delete"
        cancelText="Cancel"
        handleSubmit={clearImage}
        handleCancel={() => setIsImageRemoveOpen(false)}
      />
    </>
  );
}

function SubjectField({ campaign }) {
  const { messageForm } = campaign;

  return (
    <FormField
      control={messageForm.control}
      name="subject"
      render={({ field }) => (
        <FormItem>
          <FormControl>
            <Input label="Enter email subject..." {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

function MessageField({ campaign, view }) {
  const { messageForm, type } = campaign;
  const { messageClassName, messageHelp } = view;
  const label =
    type === MARKETING_TYPES.SMS
      ? "Write your text message..."
      : "Write your message here...";

  return (
    <FormField
      control={messageForm.control}
      name="message"
      render={({ field }) => (
        <FormItem>
          <FormControl>
            <Textarea label={label} className={messageClassName} {...field} />
          </FormControl>
          {messageHelp && (
            <p className="mt-1 text-xs text-neutral-500">
              {messageHelp(field.value)}
            </p>
          )}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

function ImageField({ campaign, view, fileInputRef }) {
  const { handleCampaignImageFile, imagePreview, messageForm, type } = campaign;
  const imageLabel =
    type === MARKETING_TYPES.SMS ? "Image (optional)" : "Image";

  if (imagePreview) {
    return <SelectedImage campaign={campaign} view={view} />;
  }

  return (
    <FormField
      control={messageForm.control}
      name="image"
      render={() => (
        <FormItem>
          <p className="mb-1 text-sm font-medium text-neutral-700">
            {imageLabel}
          </p>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-neutral-300 py-6 transition hover:bg-neutral-50"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-300 bg-white">
              <Upload className="h-4 w-4 text-neutral-500" />
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-neutral-800">
                Upload an image
              </p>
              <p className="mt-0.5 text-xs text-neutral-500">
                {view.uploadHelp}
              </p>
            </div>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png"
            onChange={(event) =>
              handleCampaignImageFile(event.target.files?.[0])
            }
            className="hidden"
          />
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

function SelectedImage({ campaign, view }) {
  const { imagePreview, messageForm, setIsImageRemoveOpen, type } = campaign;
  const { imageHelp } = view;
  const isSms = type === MARKETING_TYPES.SMS;

  return (
    <div className="flex flex-col gap-5">
      <div className="relative h-[130px] w-[130px] overflow-hidden rounded-lg border border-neutral-200">
        <NextImage
          src={imagePreview}
          alt="Selected image"
          fill
          style={{ objectFit: "cover" }}
        />
        <button
          type="button"
          onClick={() => setIsImageRemoveOpen(true)}
          aria-label="Remove image"
          className="absolute top-1.5 right-1.5 rounded-full bg-white p-1.5 transition hover:bg-neutral-100"
        >
          <Trash2 className="h-4 w-4 text-neutral-600" />
        </button>
      </div>
      {imageHelp && <p className="text-xs text-neutral-500">{imageHelp}</p>}
      <FormField
        control={messageForm.control}
        name="imageLinkUrl"
        render={({ field }) => (
          <FormItem>
            <p className="mb-1 text-sm font-medium text-neutral-700">
              {isSms ? "Link to include" : "Link image to"}
            </p>
            <FormControl>
              <Input
                {...field}
                label={isSms ? "Link URL (optional)" : "Image URL (optional)"}
              />
            </FormControl>
            <p className="mt-1 text-xs text-neutral-500">
              {isSms
                ? "Appended to the message so clients can tap through."
                : "When clients click the image, they will go to this link."}
            </p>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}

function TemplateGrid({ campaign, view }) {
  const {
    applyTemplate,
    templates,
    isFetchingTemplates,
    hasLoadedTemplates,
    type,
  } = campaign;
  const isSms = type === MARKETING_TYPES.SMS;
  const previewText = (template) =>
    isSms ? template.message : template.subject || template.message;

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <p className="text-sm font-semibold tracking-wider text-neutral-600">
          Choose a starting template
        </p>
        <Button
          variant="link"
          className="px-2 py-1 text-sm text-neutral-700 underline underline-offset-4"
          asChild
        >
          <a
            href="/marketing/marketing-templates"
            target="_blank"
            rel="noreferrer"
          >
            <Settings2 className="size-4" />
            Manage templates
          </a>
        </Button>
      </div>

      {isFetchingTemplates && !hasLoadedTemplates ? (
        <InlineLoader />
      ) : templates.length === 0 ? (
        <div className="rounded-lg border border-dashed px-4 py-6 text-center">
          <p className="mb-2 text-sm text-neutral-600">
            No templates yet. Create one to reuse the same content later.
          </p>
          <a
            href="/marketing/marketing-templates"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium text-neutral-900 underline"
          >
            Open template settings
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {templates.map((template) => (
            <button
              key={template.id}
              type="button"
              onClick={() => applyTemplate(template)}
              className="w-full rounded-lg border px-4 py-3 text-left transition-all duration-150 hover:border-neutral-500 hover:bg-neutral-50"
            >
              <p className="mb-0.5 text-sm font-semibold text-neutral-900">
                {template.title}
              </p>
              <p className={view.templateTextClassName}>
                {previewText(template)}
              </p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function getMessageStepView(campaign, type) {
  const { creditSummary } = campaign;
  const costPerText = creditSummary?.cost_per_text ?? 1;
  const costPerImage = creditSummary?.cost_per_image ?? 3;
  const isSms = type === MARKETING_TYPES.SMS;

  return {
    showSubject: !isSms,
    messageClassName: isSms
      ? "min-h-[160px] resize-none"
      : "min-h-[140px] resize-none",
    messageHelp: isSms
      ? (value) =>
          `${(value || "").length} / 1600 characters - text-only sends use ${costPerText} credit/message`
      : null,
    uploadHelp: isSms
      ? `JPG or PNG, at least 300 x 300 pixels - costs ${costPerImage} credits/message`
      : "JPG or PNG, at least 300 x 300 pixels",
    imageHelp: isSms
      ? `Adding an image costs ${costPerImage} credits per recipient instead of ${costPerText}.`
      : "",
    templateTextClassName: isSms
      ? "text-xs text-neutral-600 line-clamp-2"
      : "text-xs text-neutral-600 line-clamp-1",
  };
}
