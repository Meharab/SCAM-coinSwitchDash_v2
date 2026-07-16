"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Mail, CircleAlert } from "lucide-react";
import useApi from "@/hooks/useApi";
import { cn } from "@/lib/utils";

/**
 * Banner shown to a staff member on their own profile page when their
 * employer has set them up for payroll in Gusto. It exists for context —
 * without it, the Gusto invitation email looks like spam to most people.
 *
 * We intentionally do NOT expose a "Resume in Gusto" button. Gusto does
 * not provide a magic-link API for self-onboarding employees, so the
 * employee genuinely needs the email Gusto sends. The honest, useful
 * thing to say is: "check your email; ask employer to resend if missing."
 *
 * Display-status tokens are produced server-side (see GustoController
 * displayOnboardingStatus) so the FE never has to know Gusto's raw
 * state-machine vocabulary.
 */
export function GustoOnboardingBanner() {
  const api = useApi();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const fetchOnboarding = async () => {
      try {
        const res = await api.get("api/integrations/gusto/me/onboarding");
        if (!cancelled) setData(res?.data?.data ?? null);
      } catch {
        // Quiet failure — the banner just won't render. The profile page
        // has plenty of other reasons to fail visibly; this is purely
        // additive context.
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    void fetchOnboarding();
    return () => {
      cancelled = true;
    };
  }, [api]);

  if (loading || !data || dismissed) return null;

  // Don't render for users where Gusto isn't relevant — owner who isn't
  // synced, business with no Gusto connection, terminated employees, or
  // employees already fully onboarded.
  if (!data.linked) return null;
  if (data.is_terminated) return null;
  if (data.is_onboarded) return null;

  const { tone, icon: Icon, title, body } = bannerContentFor(data);

  return (
    <div
      className={cn(
        "mb-6 flex items-start gap-3 rounded-lg border p-4",
        tone === "info" && "border-blue-200 bg-blue-50 text-neutral-900",
        tone === "warn" && "border-amber-200 bg-amber-50 text-neutral-900",
      )}
    >
      <Icon
        size={18}
        className={cn(
          "mt-0.5 shrink-0",
          tone === "info" && "text-blue-700",
          tone === "warn" && "text-amber-700",
        )}
      />
      <div className="text-md flex-1 leading-relaxed">
        <p className="mb-1 font-semibold">{title}</p>
        <p className="text-neutral-700">{body}</p>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        className="text-sm text-neutral-500 underline-offset-2 hover:underline"
        aria-label="Dismiss"
      >
        Hide
      </button>
    </div>
  );
}

/**
 * Pure mapper from server-provided display_status token → banner content.
 * Kept separate so the rendering function stays a thin shell and the copy
 * is easy to tweak. New tokens (e.g. terminated, unknown) fall through to
 * a safe default rather than crashing.
 */
function bannerContentFor(data) {
  const business = data.business_name || "your employer";

  switch (data.display_status) {
    case "not_invited":
      return {
        tone: "info",
        icon: Mail,
        title: "Payroll setup with Gusto is starting",
        body: `${business} added you to Gusto for payroll. You'll receive an email from Gusto with a link to complete your tax and direct-deposit setup. Watch your inbox over the next day or two.`,
      };

    case "invited":
      return {
        tone: "warn",
        icon: Mail,
        title: "Action needed: complete your Gusto onboarding",
        body: `${business} sent you an invitation from Gusto (subject usually "You're invited to Gusto"). Open that email and follow the link to enter your tax info and direct-deposit details. Can't find it? Check your spam folder, then ask ${business} to resend.`,
      };

    case "self_completed":
    case "admin_review":
      return {
        tone: "info",
        icon: CheckCircle2,
        title: "Almost there — Gusto onboarding under review",
        body: `You've completed your part. ${business} is finishing up the remaining administrative steps in Gusto. You don't need to do anything else right now.`,
      };

    default:
      // 'unknown' or any unmapped value — show a low-pressure fallback
      // rather than crashing or silently hiding.
      return {
        tone: "info",
        icon: CircleAlert,
        title: "Payroll setup in progress with Gusto",
        body: `${business} is setting you up for payroll through Gusto. Watch your email for messages from Gusto with next steps.`,
      };
  }
}
