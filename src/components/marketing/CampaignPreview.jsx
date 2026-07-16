"use client";

import React from "react";
import { useSession } from "next-auth/react";
import { ClientAvatar } from "@/components/ui/client-avatar";
import { getFullName } from "@/lib/utils";
import {
  getCampaignImageSrc,
  getComposedPreviewMessage,
  MARKETING_TYPES,
} from "@/app/(auth)/marketing/actions/useMarketingUtils";

export default function CampaignPreview({
                                          type,
                                          formValues,
                                          clientCount = 0,
                                          phoneHeight = 570,
                                        }) {
  const { data: session } = useSession();
  const preview = getPreviewData(type, formValues);
  const senderName = getFullName(session?.first_name, session?.last_name);

  return (
    <div className="flex items-center justify-center w-full h-full bg-[#e8e0dc] rounded-xl p-4 overflow-hidden">
      <div
        className="relative rounded-[2.5rem] border-[7px] border-neutral-900 bg-white overflow-hidden flex-shrink-0 backdrop-blur-md"
        style={{ width: "260px", maxWidth: "400px", height: `min(${phoneHeight}px, 100%)` }}
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[72px] h-[18px] bg-neutral-900 rounded-b-2xl z-50" />
        <div className={preview.bodyClass} style={{ scrollbarWidth: "none" }}>
          <PreviewHeader
            session={session}
            senderName={senderName}
            clientCount={clientCount}
            subject={preview.subject}
          />
          {preview.isSms ? <SmsBody preview={preview} /> : <EmailBody preview={preview} />}
        </div>
      </div>
    </div>
  );
}

function PreviewHeader({ session, senderName, clientCount, subject }) {
  return (
    <div className="px-3 pt-2 pb-3 sticky top-0 z-20 border-b border-neutral-200 bg-white shrink-0">
      <div className="flex items-center gap-2 mb-3">
        <ClientAvatar serviceDataId={session?.id} name={senderName} size="sm" />
        <div>
          <p className="text-sm font-semibold text-neutral-800 leading-none">
            {senderName}
          </p>
          <p className="text-xs text-neutral-500 leading-none mt-0.5">
            To: {clientCount} client{clientCount !== 1 ? "s" : ""}
          </p>
        </div>
      </div>
      {subject && (
        <p className="text-base font-semibold text-neutral-900 mt-2">
          {subject}
        </p>
      )}
      {subject === "" && <div className="h-4 bg-neutral-200 rounded w-3/4 mt-2" />}
    </div>
  );
}

function EmailBody({ preview }) {
  return (
    <div className="px-3 py-6 flex flex-col items-center">
      {preview.image && <PreviewImage src={preview.image} maxHeight="140px" />}
      {preview.message ? (
        <p className="text-sm pt-4 text-neutral-600 leading-relaxed whitespace-pre-wrap break-words text-center">
          {preview.message}
        </p>
      ) : (
        <PreviewSkeleton />
      )}
    </div>
  );
}

function SmsBody({ preview }) {
  return (
    <div className="px-3 py-4 flex-1 flex flex-col items-start gap-2">
      {preview.message || preview.image ? (
        <div className="bg-neutral-200 rounded-2xl rounded-bl-md overflow-hidden max-w-[85%] flex flex-col">
          {preview.image && <PreviewImage src={preview.image} maxHeight="180px" />}
          {preview.message && (
            <div className="px-3.5 py-2.5">
              <p className="text-[13px] text-neutral-800 whitespace-pre-wrap break-words leading-snug">
                {preview.message}
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-neutral-200 rounded-2xl rounded-bl-md px-3.5 py-2.5 max-w-[85%]">
          <PreviewSkeleton compact />
        </div>
      )}
      <p className="text-[10px] text-neutral-400 px-1 pt-1 mt-auto pb-5">
        Sent by your business. Reply STOP to unsubscribe.
      </p>
    </div>
  );
}

function PreviewImage({ src, maxHeight }) {
  return (
    <img
      src={src}
      alt="Campaign visual"
      className="w-full object-cover block"
      style={{ maxHeight }}
      onError={(event) => {
        event.currentTarget.style.display = "none";
      }}
    />
  );
}

function PreviewSkeleton({ compact = false }) {
  const width = compact ? "w-32" : "w-full";

  return (
    <div className={`space-y-2 ${width}`}>
      <div className="h-3 bg-neutral-200 rounded w-full" />
      <div className="h-3 bg-neutral-200 rounded w-5/6" />
      <div className="h-3 bg-neutral-200 rounded w-3/4" />
    </div>
  );
}

function getPreviewData(type, formValues = {}) {
  const isSms = type === MARKETING_TYPES.SMS;
  const message = getComposedPreviewMessage(
    type,
    formValues.message,
    formValues.imageLinkUrl,
  );

  return {
    isSms,
    subject: isSms ? null : formValues.subject || "",
    message,
    image: getCampaignImageSrc(formValues.image),
    bodyClass: isSms
      ? "h-full flex flex-col overflow-y-auto md:mt-6 mt-3 [&::-webkit-scrollbar]:hidden bg-neutral-50"
      : "h-full overflow-y-auto md:mt-6 mt-3 [&::-webkit-scrollbar]:hidden",
  };
}
