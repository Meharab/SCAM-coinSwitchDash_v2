"use client";

import { useState, useEffect } from "react";
import BillingDashboard from "./components/BillingDashboard";
import InvoicesTebal from "./components/InvoicesTebal";
import PlanUsage from "./components/PlanUsage";
import SubscriptionHeader from "./components/Subscription-Header";
import { axiosRequest } from "../../_config/apiClient";
import { showSuccess, showError } from "../../_config/toastUtil";
import { Toaster } from "react-hot-toast";

export default function Subscription() {
    const [loading, setLoading] = useState(true);
    const [activeAction, setActiveAction] = useState(null); // 'upgrade' | 'edit' | null
    const [details, setDetails] = useState(null);
    const [usage, setUsage] = useState(null);
    const [invoices, setInvoices] = useState([]);

    useEffect(() => {
        let isMounted = true;

        async function fetchSubscriptionData() {
            try {
                setLoading(true);
                const [detailsRes, usageRes, invoicesRes] = await Promise.all([
                    axiosRequest("get", "/user/subscription/details").catch(err => {
                        console.error("Error fetching subscription details:", err);
                        return null;
                    }),
                    axiosRequest("get", "/user/subscription/usage").catch(err => {
                        console.error("Error fetching subscription usage:", err);
                        return null;
                    }),
                    axiosRequest("get", "/user/subscription/invoices").catch(err => {
                        console.error("Error fetching subscription invoices:", err);
                        return null;
                    })
                ]);

                if (!isMounted) return;

                if (detailsRes && (detailsRes.status === "success" || detailsRes.success)) {
                    setDetails(detailsRes.data || detailsRes);
                }

                if (usageRes && (usageRes.status === "success" || usageRes.success)) {
                    setUsage(usageRes.data || usageRes);
                }

                if (invoicesRes) {
                    if (invoicesRes.status === "success" || invoicesRes.success) {
                        setInvoices(invoicesRes.data || []);
                    } else if (Array.isArray(invoicesRes)) {
                        setInvoices(invoicesRes);
                    } else if (Array.isArray(invoicesRes.data)) {
                        setInvoices(invoicesRes.data);
                    }
                }
            } catch (error) {
                console.error("Failed to load subscription data:", error);
                showError("Failed to load subscription data. Please try again.");
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        fetchSubscriptionData();

        return () => {
            isMounted = false;
        };
    }, []);

    const handleManagePortal = async (actionType) => {
        if (activeAction) return;
        setActiveAction(actionType);
        try {
            const returnUrl = typeof window !== "undefined" ? window.location.href : "http://localhost:3000/account-settings/subscription";
            const response = await axiosRequest("post", "/user/subscription/portal", { returnUrl });
            
            const portalUrl = response?.data?.url || response?.url;
            if (portalUrl) {
                showSuccess("Redirecting to billing portal...");
                setTimeout(() => {
                    window.location.href = portalUrl;
                }, 800);
            } else {
                showError(response?.message || "Failed to create portal session URL.");
            }
        } catch (error) {
            console.error("Portal redirect error:", error);
            const errMsg = error?.message || "Billing portal is only supported for Stripe subscriptions. For PayPal or Razorpay, please manage subscription directly from your gateway account.";
            showError(errMsg);
        } finally {
            setActiveAction(null);
        }
    };

    return (
        <div className="relative pb-10">
            <Toaster position="top-right" />
            <SubscriptionHeader />
            <BillingDashboard 
                details={details} 
                loading={loading} 
                onManagePortal={handleManagePortal} 
                activeAction={activeAction} 
            />
            <PlanUsage 
                usage={usage} 
                loading={loading} 
                onManagePortal={handleManagePortal}
            />
            <div id="invoices-section">
                <InvoicesTebal 
                    invoices={invoices} 
                    loading={loading} 
                />
            </div>
        </div>
    );
};