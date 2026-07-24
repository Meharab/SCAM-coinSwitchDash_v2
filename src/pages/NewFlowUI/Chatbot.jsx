import React, { useState, useEffect, useRef } from "react";
import { ArrowLeft, Headset, ShieldCheck, Zap, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import socket from "../../api/socket";
import {
  createSupportTicket,
  getUserAllTickets,
  getTicketById,
  uploadImage,
} from "../../api/auth";
import { useNavigate } from "react-router-dom";
import LiveSupportPopup from "../../components/LiveSupportPopup";

const theme = {
  background: "#0F172A",
  border: "rgba(255, 255, 255, 0.1)",
  accent: "linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)",
  botBubble: "#1E293B",
  userBubble: "#3B82F6",
};

const flow = {
  // -------------------------
  // MAIN MENU
  // -------------------------
  home: {
    message:
      "👋 Welcome to *Coinswitchpay*\nIndia's leading USDT to INR exchange platform 🇮🇳\n\nPlease choose an option below so we can assist you 👇",
    buttons: [
      { text: "📥 Deposit Issue", next: "deposit" },
      { text: "📤 Sell / Withdraw Issue", next: "sell_withdraw" },
      { text: "🤝 P2P Order Help", next: "p2p_menu" },
      { text: "💰 Wallet & Balance Issue", next: "wallet_menu" },
      { text: "📱 Payment Issue", next: "payment_menu" },
      { text: "🎁 Referral / Commission Issue", next: "referral_menu" },
    ],
  },

  // -------------------------
  // DEPOSIT FLOW
  // -------------------------
  deposit: {
    message: "Please select your deposit type 👇",
    buttons: [
      { text: "INR Deposit Issue", next: "inr_menu" },
      { text: "USDT Deposit Issue", next: "usdt_menu" },
      { text: "⬅️ Back", next: "home" },
      { text: "🏠 Main Menu", next: "home" },
    ],
  },

  inr_menu: {
    message: "Please select your INR deposit issue 👇",
    buttons: [
      { text: "Deposit Pending", next: "inr_pending" },
      { text: "Wrong Amount / Wrong Details", next: "inr_wrong" },
      { text: "⬅️ Back", next: "deposit" },
      { text: "🏠 Main Menu", next: "home" },
    ],
  },

  inr_pending: {
    message:
      "Once your INR order is confirmed, wallet credit may take up to *30 minutes*.\nPlease wait for the expected time.\n\nWas your issue resolved?",
    buttons: [
      { text: "✅ Yes, resolved", next: "thanks" },
      { text: "❌ No, still pending", next: "inr_pending_options" },
      { text: "⬅️ Back", next: "inr_menu" },
    ],
  },

  inr_pending_options: {
    message: "Please choose an option 👇",
    buttons: [
      // { text: "📋 Submit Deposit Details", next: "agent" },
      { text: "🎧 Contact Support Agent", next: "agent" },
      { text: "⬅️ Back", next: "inr_pending" },
    ],
  },

  inr_wrong: {
    message:
      "If the deposited INR amount or payment details are incorrect, manual verification may be required.\n\nWas your issue resolved?",
    buttons: [
      { text: "✅ Yes, resolved", next: "thanks" },
      { text: "❌ No, still pending", next: "inr_wrong_options" },
      { text: "⬅️ Back", next: "inr_menu" },
    ],
  },

  inr_wrong_options: {
    message: "Please choose an option 👇",
    buttons: [
      // { text: "📋 Submit Deposit Details", next: "agent" },
      { text: "🎧 Contact Support Agent", next: "agent" },
      { text: "⬅️ Back", next: "inr_wrong" },
    ],
  },

  usdt_menu: {
    message: "Please select your USDT deposit issue 👇",
    buttons: [
      { text: "Deposit Pending", next: "usdt_pending" },
      { text: "Wrong Amount / Wrong Details", next: "usdt_wrong" },
      { text: "⬅️ Back", next: "deposit" },
      { text: "🏠 Main Menu", next: "home" },
    ],
  },

  usdt_pending: {
    message:
      "USDT deposits depend on blockchain confirmation.\nIf you entered the correct amount, TXID, and uploaded the screenshot, confirmation usually takes *1–10 minutes*.\n\nWas your issue resolved?",
    buttons: [
      { text: "✅ Yes, resolved", next: "thanks" },
      { text: "❌ No, still pending", next: "usdt_pending_options" },
      { text: "⬅️ Back", next: "usdt_menu" },
    ],
  },

  usdt_pending_options: {
    message: "Please choose an option 👇",
    buttons: [
      // { text: "📋 Submit TXID & Screenshot", next: "agent" },
      { text: "🎧 Contact Support Agent", next: "agent" },
      { text: "⬅️ Back", next: "usdt_pending" },
    ],
  },

  usdt_wrong: {
    message:
      "If the USDT amount, TXID, or blockchain network is incorrect, your deposit may be delayed until verification is completed.\n\nWas your issue resolved?",
    buttons: [
      { text: "✅ Yes, resolved", next: "thanks" },
      { text: "❌ No, still pending", next: "usdt_wrong_options" },
      { text: "⬅️ Back", next: "usdt_menu" },
    ],
  },

  usdt_wrong_options: {
    message: "Please choose an option 👇",
    buttons: [
      // { text: "📋 Submit TXID & Screenshot", next: "agent" },
      { text: "🎧 Contact Support Agent", next: "agent" },
      { text: "⬅️ Back", next: "usdt_wrong" },
    ],
  },

  // -------------------------
  // SELL / WITHDRAW FLOW
  // -------------------------
  sell_withdraw: {
    message: "Please select what you want to sell 👇",
    buttons: [
      { text: "💵 Sell USDT", next: "sell_usdt_menu" },
      { text: "🪙 Sell Tokens", next: "sell_token_menu" },
      { text: "⬅️ Back", next: "home" },
      { text: "🏠 Main Menu", next: "home" },
    ],
  },

  // SELL USDT
  sell_usdt_menu: {
    message: "Please select your USDT sell issue 👇",
    buttons: [
      { text: "Payment Pending", next: "sell_usdt_pending" },
      { text: "Wrong Amount / Wrong Details", next: "sell_usdt_wrong" },
      {
        text: "Order Completed but Payment Not Received",
        next: "sell_usdt_completed",
      },
      { text: "⬅️ Back", next: "sell_withdraw" },
      { text: "🏠 Main Menu", next: "home" },
    ],
  },

  sell_usdt_pending: {
    message:
      "USDT sell payment timelines depend on the selected payment method.\n• *UPI* payments may take up to *1 hour.\n• **IMPS / CDM / RTGS* payments usually take *30–60 minutes*.\n\nPlease wait for the expected settlement time.\n\nWas your issue resolved?",
    buttons: [
      { text: "✅ Yes, resolved", next: "thanks" },
      { text: "❌ No, still pending", next: "sell_usdt_pending_options" },
      { text: "⬅️ Back", next: "sell_usdt_menu" },
    ],
  },

  sell_usdt_pending_options: {
    message: "Please choose an option 👇",
    buttons: [
      { text: "🎧 Contact Support Agent", next: "agent" },
      { text: "⬅️ Back", next: "sell_usdt_pending" },
    ],
  },

  sell_usdt_wrong: {
    message:
      "If incorrect amount or payment details were provided for the USDT sell order, the payment may be delayed until verification is completed.\n\nWas your issue resolved?",
    buttons: [
      { text: "✅ Yes, resolved", next: "thanks" },
      { text: "❌ No, still pending", next: "sell_usdt_wrong_options" },
      { text: "⬅️ Back", next: "sell_usdt_menu" },
    ],
  },

  sell_usdt_wrong_options: {
    message: "Please choose an option 👇",
    buttons: [
      { text: "🎧 Contact Support Agent", next: "agent" },
      { text: "⬅️ Back", next: "sell_usdt_wrong" },
    ],
  },

  sell_usdt_completed: {
    message:
      "If your USDT sell order is marked completed but payment is not received, please allow time for bank settlement.\nManual verification may be required if the delay continues.\n\nWas your issue resolved?",
    buttons: [
      { text: "✅ Yes, resolved", next: "thanks" },
      { text: "❌ No, still pending", next: "sell_usdt_completed_options" },
      { text: "⬅️ Back", next: "sell_usdt_menu" },
    ],
  },

  sell_usdt_completed_options: {
    message: "Please choose an option 👇",
    buttons: [
      { text: "🎧 Contact Support Agent", next: "agent" },
      { text: "⬅️ Back", next: "sell_usdt_completed" },
    ],
  },

  // SELL TOKENS
  sell_token_menu: {
    message: "Please select your token sell issue 👇",
    buttons: [
      { text: "Payment Pending", next: "sell_token_pending" },
      { text: "Wrong Amount / Wrong Details", next: "sell_token_wrong" },
      {
        text: "Order Completed but Payment Not Received",
        next: "sell_token_completed",
      },
      { text: "⬅️ Back", next: "sell_withdraw" },
      { text: "🏠 Main Menu", next: "home" },
    ],
  },

  sell_token_pending: {
    message:
      "Token sell orders are processed at a fixed rate.\nOnce the order is confirmed, payment is initiated within the standard settlement time.\nPlease wait for completion.\n\nWas your issue resolved?",
    buttons: [
      { text: "✅ Yes, resolved", next: "thanks" },
      { text: "❌ No, still pending", next: "sell_token_pending_options" },
      { text: "⬅️ Back", next: "sell_token_menu" },
    ],
  },

  sell_token_pending_options: {
    message: "Please choose an option 👇",
    buttons: [
      { text: "🎧 Contact Support Agent", next: "agent" },
      { text: "⬅️ Back", next: "sell_token_pending" },
    ],
  },

  sell_token_wrong: {
    message:
      "If incorrect amount or payment details were provided for the token sell order, verification may be required before processing.\n\nWas your issue resolved?",
    buttons: [
      { text: "✅ Yes, resolved", next: "thanks" },
      { text: "❌ No, still pending", next: "sell_token_wrong_options" },
      { text: "⬅️ Back", next: "sell_token_menu" },
    ],
  },

  sell_token_wrong_options: {
    message: "Please choose an option 👇",
    buttons: [
      { text: "🎧 Contact Support Agent", next: "agent" },
      { text: "⬅️ Back", next: "sell_token_wrong" },
    ],
  },

  sell_token_completed: {
    message:
      "If your token sell order is completed but payment is not received, please allow settlement time to complete.\nManual verification may be required if delay persists.\n\nWas your issue resolved?",
    buttons: [
      { text: "✅ Yes, resolved", next: "thanks" },
      { text: "❌ No, still pending", next: "sell_token_completed_options" },
      { text: "⬅️ Back", next: "sell_token_menu" },
    ],
  },

  sell_token_completed_options: {
    message: "Please choose an option 👇",
    buttons: [
      { text: "🎧 Contact Support Agent", next: "agent" },
      { text: "⬅️ Back", next: "sell_token_completed" },
    ],
  },

  // -------------------------
  // P2P FLOW
  // -------------------------
  p2p_menu: {
    message: "Please select your P2P issue 👇",
    buttons: [
      { text: "P2P Order Buy Issue", next: "p2p_buy" },
      { text: "P2P Order Sell Issue", next: "p2p_sell" },
      { text: "⬅️ Back", next: "home" },
      { text: "🏠 Main Menu", next: "home" },
    ],
  },

  p2p_buy: {
    message: "Please select your issue 👇",
    buttons: [
      { text: "Payment Done but USDT Not Received", next: "p2p_buy_release" },
      { text: "Order Cancelled", next: "p2p_cancel" },
      { text: "Payment Pending", next: "p2p_pending" },
      { text: "⬅️ Back", next: "p2p_menu" },
      { text: "🏠 Main Menu", next: "home" },
    ],
  },

  p2p_buy_release: {
    message:
      "If you have completed the payment and marked it as paid, please wait for the seller to confirm and release USDT.\nIn most cases, release happens shortly.\n\nWas your issue resolved?",
    buttons: [
      { text: "✅ Yes, resolved", next: "thanks" },
      { text: "❌ No, still pending", next: "p2p_buy_release_options" },
      { text: "⬅️ Back", next: "p2p_buy" },
    ],
  },

  p2p_buy_release_options: {
    message: "Please choose an option 👇",
    buttons: [
      { text: "🎧 Contact Support Agent", next: "agent" },
      { text: "⬅️ Back", next: "p2p_buy_release" },
    ],
  },

  p2p_cancel: {
    message:
      "If the P2P buy order was cancelled, any paid amount will be refunded as per the order status.\nPlease check your order history.\n\nWas your issue resolved?",
    buttons: [
      { text: "✅ Yes, resolved", next: "thanks" },
      { text: "❌ No, still pending", next: "p2p_cancel_options" },
      { text: "⬅️ Back", next: "p2p_buy" },
    ],
  },

  p2p_cancel_options: {
    message: "Please choose an option 👇",
    buttons: [
      { text: "🎧 Contact Support Agent", next: "agent" },
      { text: "⬅️ Back", next: "p2p_cancel" },
    ],
  },

  p2p_pending: {
    message:
      "If payment is still pending, please complete the payment within the given time to avoid order cancellation.\n\nWas your issue resolved?",
    buttons: [
      { text: "✅ Yes, resolved", next: "thanks" },
      { text: "❌ No, still pending", next: "p2p_pending_options" },
      { text: "⬅️ Back", next: "p2p_buy" },
    ],
  },

  p2p_pending_options: {
    message: "Please choose an option 👇",
    buttons: [
      { text: "🎧 Contact Support Agent", next: "agent" },
      { text: "⬅️ Back", next: "p2p_pending" },
    ],
  },

  p2p_sell: {
    message: "Please select your issue 👇",
    buttons: [
      {
        text: "Buyer Marked Paid but Payment Not Received",
        next: "p2p_sell_verify",
      },
      { text: "Order Cancelled", next: "p2p_sell_cancel" },
      { text: "Payment Pending", next: "p2p_sell_pending" },
      { text: "⬅️ Back", next: "p2p_menu" },
      { text: "🏠 Main Menu", next: "home" },
    ],
  },

  p2p_sell_verify: {
    message:
      "If the buyer has marked the order as paid but you have not received the payment, please *do not release USDT*.\nOur team will verify the transaction.\n\nWas your issue resolved?",
    buttons: [
      { text: "✅ Yes, resolved", next: "thanks" },
      { text: "❌ No, still pending", next: "p2p_sell_verify_options" },
      { text: "⬅️ Back", next: "p2p_sell" },
    ],
  },

  p2p_sell_verify_options: {
    message: "Please choose an option 👇",
    buttons: [
      { text: "🎧 Contact Support Agent", next: "agent" },
      { text: "⬅️ Back", next: "p2p_sell_verify" },
    ],
  },

  p2p_sell_cancel: {
    message:
      "If the P2P sell order was cancelled, USDT will be returned to your wallet automatically.\nPlease check your wallet balance.\n\nWas your issue resolved?",
    buttons: [
      { text: "✅ Yes, resolved", next: "thanks" },
      { text: "❌ No, still pending", next: "p2p_sell_cancel_options" },
      { text: "⬅️ Back", next: "p2p_sell" },
    ],
  },

  p2p_sell_cancel_options: {
    message: "Please choose an option 👇",
    buttons: [
      { text: "🎧 Contact Support Agent", next: "agent" },
      { text: "⬅️ Back", next: "p2p_sell_cancel" },
    ],
  },

  p2p_sell_pending: {
    message:
      "If payment is pending, please wait for the buyer to complete the payment within the allowed time.\n\nWas your issue resolved?",
    buttons: [
      { text: "✅ Yes, resolved", next: "thanks" },
      { text: "❌ No, still pending", next: "p2p_sell_pending_options" },
      { text: "⬅️ Back", next: "p2p_sell" },
    ],
  },

  p2p_sell_pending_options: {
    message: "Please choose an option 👇",
    buttons: [
      { text: "🎧 Contact Support Agent", next: "agent" },
      { text: "⬅️ Back", next: "p2p_sell_pending" },
    ],
  },

  // -------------------------
  // WALLET FLOW
  // -------------------------
  wallet_menu: {
    message: "Please select your balance type 👇",
    buttons: [
      { text: "USDT Balance Issue", next: "wallet_usdt" },
      { text: "Token Balance Issue", next: "wallet_token_menu" },
      { text: "⬅️ Back", next: "home" },
      { text: "🏠 Main Menu", next: "home" },
    ],
  },

  wallet_usdt: {
    message: "Please select your USDT balance issue 👇",
    buttons: [
      { text: "Balance Not Updated", next: "wallet_usdt_update" },
      { text: "Balance Deducted Incorrectly", next: "wallet_usdt_deduct" },
      { text: "⬅️ Back", next: "wallet_menu" },
      { text: "🏠 Main Menu", next: "home" },
    ],
  },

  wallet_usdt_update: {
    message:
      "USDT balance updates after successful deposit, sell, or P2P release.\nPlease allow some time for settlement or blockchain confirmation.\n\nWas your issue resolved?",
    buttons: [
      { text: "✅ Yes, resolved", next: "thanks" },
      { text: "❌ No, still pending", next: "wallet_usdt_update_options" },
      { text: "⬅️ Back", next: "wallet_usdt" },
    ],
  },

  wallet_usdt_update_options: {
    message: "Please choose an option 👇",
    buttons: [
      { text: "🎧 Contact Support Agent", next: "agent" },
      { text: "⬅️ Back", next: "wallet_usdt_update" },
    ],
  },

  wallet_usdt_deduct: {
    message:
      "If your USDT balance was deducted incorrectly, our team will review the transaction details carefully.\n\nWas your issue resolved?",
    buttons: [
      { text: "✅ Yes, resolved", next: "thanks" },
      { text: "❌ No, still pending", next: "wallet_usdt_deduct_options" },
      { text: "⬅️ Back", next: "wallet_usdt" },
    ],
  },

  wallet_usdt_deduct_options: {
    message: "Please choose an option 👇",
    buttons: [
      { text: "🎧 Contact Support Agent", next: "agent" },
      { text: "⬅️ Back", next: "wallet_usdt_deduct" },
    ],
  },

  // TOKEN BALANCE
  wallet_token_menu: {
    message: "Please select your token balance issue 👇",
    buttons: [
      { text: "Balance Not Updated", next: "wallet_token_update" },
      { text: "Balance Deducted Incorrectly", next: "wallet_token_deduct" },
      { text: "⬅️ Back", next: "wallet_menu" },
      { text: "🏠 Main Menu", next: "home" },
    ],
  },

  wallet_token_update: {
    message:
      "Token balance updates after successful buy, sell, or conversion.\nIn some cases, system sync or settlement may take a few minutes.\nPlease wait for the confirmation.\n\nWas your issue resolved?",
    buttons: [
      { text: "✅ Yes, resolved", next: "thanks" },
      { text: "❌ No, still pending", next: "wallet_token_update_options" },
      { text: "⬅️ Back", next: "wallet_token_menu" },
    ],
  },

  wallet_token_update_options: {
    message: "Please choose an option 👇",
    buttons: [
      { text: "🎧 Contact Support Agent", next: "agent" },
      { text: "⬅️ Back", next: "wallet_token_update" },
    ],
  },

  wallet_token_deduct: {
    message:
      "If your token balance was deducted incorrectly, it may be due to a failed order, cancelled transaction, or system adjustment.\nOur team will review the transaction details.\n\nWas your issue resolved?",
    buttons: [
      { text: "✅ Yes, resolved", next: "thanks" },
      { text: "❌ No, still pending", next: "wallet_token_deduct_options" },
      { text: "⬅️ Back", next: "wallet_token_menu" },
    ],
  },

  wallet_token_deduct_options: {
    message: "Please choose an option 👇",
    buttons: [
      { text: "🎧 Contact Support Agent", next: "agent" },
      { text: "⬅️ Back", next: "wallet_token_deduct" },
    ],
  },

  // -------------------------
  // PAYMENT FLOW
  // -------------------------
  payment_menu: {
    message: "Please select your query 👇",
    buttons: [
      { text: "1️⃣ UPI payment timing", next: "upi" },
      { text: "2️⃣ IMPS payment timing", next: "imps" },
      { text: "3️⃣ CDM payment timing", next: "cdm" },
      { text: "4️⃣ RTGS payment timing", next: "rtgs" },
      { text: "5️⃣ Fastest payment method", next: "fastest" },
      { text: "6️⃣ Safest payment method", next: "safest" },
      { text: "⬅️ Back", next: "home" },
      { text: "🏠 Main Menu", next: "home" },
    ],
  },

  upi: {
    message:
      "UPI payments may be processed as split transactions.\nThe order will be marked completed within *1–2 hours* maximum.\n\nWas your issue resolved?",
    buttons: [
      { text: "✅ Yes, resolved", next: "thanks" },
      { text: "❌ No, still pending", next: "payment_options" },
      { text: "⬅️ Back", next: "payment_menu" },
    ],
  },

  imps: {
    message:
      "IMPS payments are completed within *45–60 minutes* as a single transaction.\n\nWas your issue resolved?",
    buttons: [
      { text: "✅ Yes, resolved", next: "thanks" },
      { text: "❌ No, still pending", next: "payment_options" },
      { text: "⬅️ Back", next: "payment_menu" },
    ],
  },

  cdm: {
    message:
      "CDM payments are completed within *1–2 hours.\nYou may receive the payment in 1 or 2 transactions only.\nPayment is credited via **Cash Deposit Machine (CDM)* or Bank Deposit.\n\nWas your issue resolved?",
    buttons: [
      { text: "✅ Yes, resolved", next: "thanks" },
      { text: "❌ No, still pending", next: "payment_options" },
      { text: "⬅️ Back", next: "payment_menu" },
    ],
  },

  rtgs: {
    message:
      "RTGS payments are available *24×7.\nRTGS payments are usually completed within **30–60 minutes* as a single transaction.\n\nWas your issue resolved?",
    buttons: [
      { text: "✅ Yes, resolved", next: "thanks" },
      { text: "❌ No, still pending", next: "payment_options" },
      { text: "⬅️ Back", next: "payment_menu" },
    ],
  },

  fastest: {
    message:
      "*RTGS* is the fastest payment method.\nRTGS payments are completed within 30–60 minutes, available 24×7, as a single transaction.\n\nWas your issue resolved?",
    buttons: [
      { text: "✅ Yes, resolved", next: "thanks" },
      { text: "❌ No, still pending", next: "payment_options" },
      { text: "⬅️ Back", next: "payment_menu" },
    ],
  },

  safest: {
    message:
      "For safety and reduced bank account risk, *IMPS, CDM, and RTGS* are considered the safest payment methods.\nUPI payments may involve split transactions, which can sometimes trigger bank monitoring.\n\nWas your issue resolved?",
    buttons: [
      { text: "✅ Yes, resolved", next: "thanks" },
      { text: "❌ No, still pending", next: "payment_options" },
      { text: "⬅️ Back", next: "payment_menu" },
    ],
  },

  payment_options: {
    message: "Please choose an option 👇",
    buttons: [
      { text: "🎧 Contact Support Agent", next: "agent" },
      { text: "⬅️ Back", next: "payment_menu" },
    ],
  },

  // -------------------------
  // REFERRAL FLOW
  // -------------------------
  referral_menu: {
    message: "Please select your issue 👇",
    buttons: [
      { text: "Referral Commission Not Credited", next: "referral1" },
      { text: "Referral Earnings Not Updated", next: "referral2" },
      { text: "Team Commission Issue", next: "referral3" },
      { text: "Commission Calculation Query", next: "referral4" },
      { text: "⬅️ Back", next: "home" },
      { text: "🏠 Main Menu", next: "home" },
    ],
  },

  referral1: {
    message:
      "Referral commission is credited after the referred User completes a valid transaction as per the referral policy.\nIn some cases, commission credit may take some time.\n\nWas your issue resolved?",
    buttons: [
      { text: "✅ Yes, resolved", next: "thanks" },
      { text: "❌ No, still pending", next: "referral_options" },
      { text: "⬅️ Back", next: "referral_menu" },
    ],
  },

  referral2: {
    message:
      "Referral earnings are updated after system synchronization and successful transaction confirmation.\nPlease allow some time for the update.\n\nWas your issue resolved?",
    buttons: [
      { text: "✅ Yes, resolved", next: "thanks" },
      { text: "❌ No, still pending", next: "referral_options" },
      { text: "⬅️ Back", next: "referral_menu" },
    ],
  },

  referral3: {
    message:
      "Team commission depends on your referral structure and completed transactions within your team.\nCommission updates may take some time to reflect.\n\nWas your issue resolved?",
    buttons: [
      { text: "✅ Yes, resolved", next: "thanks" },
      { text: "❌ No, still pending", next: "referral_options" },
      { text: "⬅️ Back", next: "referral_menu" },
    ],
  },

  referral4: {
    message:
      "Commission is calculated based on the applicable rate and successful transactions.\nPlease review your commission details in the app.\n\nWas your issue resolved?",
    buttons: [
      { text: "✅ Yes, resolved", next: "thanks" },
      { text: "❌ No, still pending", next: "referral_options" },
      { text: "⬅️ Back", next: "referral_menu" },
    ],
  },

  referral_options: {
    message: "Please choose an option 👇",
    buttons: [
      { text: "🎧 Contact Support Agent", next: "agent" },
      { text: "⬅️ Back", next: "referral_menu" },
    ],
  },

  // -------------------------
  // AGENT & THANKS
  // -------------------------
  agent: {
    message:
      "✅ *Request Received!*\n\nClick below to chat with our support agent on WhatsApp.",
    buttons: [
      {
        text: "💬 Chat on WhatsApp",
        type: "link",
        url: "https://wa.me/919876543210",
      },
      { text: "🏠 Back to Home", next: "home" },
    ],
  },

  thanks: {
    message:
      "Thank you for using *Coinswitchpay* 🙏\n\nYour feedback helps us improve!",
    isRatingStep: true, // Flag for custom UI
    next: "rating_done",
  },

  rating_done: {
    message: "🙏 Thank you for your feedback!",
    buttons: [{ text: "🔄 Start New Chat", next: "home" }],
  },
};

const Chatbot = () => {
  const navigate = useNavigate();

  const [history, setHistory] = useState([{ step: "home", type: "bot" }]);
  const [showAgentPopup, setShowAgentPopup] = useState(false);
  const [supportReason, setSupportReason] = useState("");
  const [issuePath, setIssuePath] = useState([]);

  const [chatMessages, setChatMessages] = useState([]);
  const [ticketStatus, setTicketStatus] = useState({});
  const [ban, setBan] = useState(true);
  const [chatInput, setChatInput] = useState("");
  const [ticketId, setTicketId] = useState(null);

  const [imageUrl, setImageUrl] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const [imageLoading, setImageLoading] = useState(false);
  const [error, setError] = useState("");

  const [tickets, setTickets] = useState([]);
  const [showTicketList, setShowTicketList] = useState(false);

  const userId = localStorage.getItem("userId");

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
      const res = await getUserAllTickets();

      if (!res.data.error) {
        setTickets(res.data.data || []);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleClose = () => {
    setShowAgentPopup(false);
    setChatMessages([]);
    setShowAgentPopup(false);
    setChatInput("");
    setImageUrl("");
    setTicketStatus({});
    fetchTickets();
  };

  const openTicket = async (ticketId) => {
    console.log("ticketId", ticketId);

    try {
      const res = await getTicketById({ ticketId }); // ✅ object pass karo

      console.log("resresresres", res);

      if (!res.data.error) {
        const { ticket, messages } = res.data.data;

        setTicketId(ticket._id);

        socket.emit("joinSupportRoom", { ticketId: ticket._id }, (res) => {
          console.log("Joined room:", res);
        });

        const formatted = messages.map((m) => ({
          text: m.message,
          type: m.senderType,
          attachments: m.attachments || [],
        }));

        setTicketStatus(ticket);
        setChatMessages(formatted);

        setShowTicketList(false);
        setShowAgentPopup(true);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history, isTyping]);

  const createTicket = async (reasonPath) => {
    try {
      const res = await createSupportTicket({
        reasonPath,
        message: reasonPath.join(" → "),
      });

      console.log("res", res);

      if (!res.data.error) {
        const newTicketId = res.data.data._id;

        setTicketId(newTicketId);

        setTicketStatus(res.data.data);

        socket.emit("joinSupportRoom", { ticketId: newTicketId }, (res) => {
          console.log("Joined room:", res);
        });

        // setChatStarted(true);

        return newTicketId;
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleAction = async (btn) => {
    if (btn.next === "agent") {
      const reason = [...issuePath];

      await createTicket(reason);

      setSupportReason(reason.join(" → "));
      setShowAgentPopup(true);

      return;
    }

    if (btn.type === "link") {
      window.open(btn.url, "_blank");
      return;
    }

    setIssuePath((prev) => [...prev, btn.text]);

    setHistory((prev) => [...prev, { text: btn.text, type: "User" }]);

    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);

      if (flow[btn.next]) {
        setHistory((prev) => [...prev, { step: btn.next, type: "bot" }]);
      }
    }, 800);
  };

  useEffect(() => {
    if (showAgentPopup && supportReason) {
      setChatMessages((prev) => [
        ...prev,
        {
          text: supportReason,
          type: "User",
          attachments: [],
        },
      ]);
    }
  }, [showAgentPopup, supportReason]);

  useEffect(() => {
    const handleReceive = (msg) => {
      if (msg.ticketId !== ticketId) return;

      setChatMessages((prev) => [
        ...prev,
        {
          text: msg.message,
          type: msg.senderType,
          attachments: msg.attachments || [],
        },
      ]);
    };

    socket.on("receiveSupportMessage", handleReceive);

    return () => socket.off("receiveSupportMessage", handleReceive);
  }, [ticketId]);

  useEffect(() => {
    const handleResolved = (ticket) => {
      if (ticket._id !== ticketId) return;

      setChatMessages((prev) => [
        ...prev,
        {
          text: `✅ Your support ticket has been resolved.\n\nReason: ${ticket.resolutionReason || "Issue resolved by support team."}`,
          type: "Admin",
        },
      ]);

      setBan(false);

      // Optional: close chat after 9 sec
      setTimeout(() => {
        setShowAgentPopup(false);
        setHistory([{ step: "home", type: "bot" }]);

        setIssuePath([]);
        setBan(true);
      }, 9000);
    };

    socket.on("ticketResolved", handleResolved);

    return () => socket.off("ticketResolved", handleResolved);
  }, [ticketId]);

  useEffect(() => {
    const handleResolved = (ticket) => {
      if (ticket._id !== ticketId) return;

      setChatMessages((prev) => [
        ...prev,
        {
          text: `✅ Your support ticket has been resolved.\n\nReason: ${ticket.resolutionReason || "Issue resolved by support team."}`,
          type: "Admin",
        },
      ]);

      setBan(false);

      // Optional: close chat after 9 sec
      setTimeout(() => {
        setShowAgentPopup(false);
        setHistory([{ step: "home", type: "bot" }]);

        setIssuePath([]);
        setBan(true);
      }, 9000);
    };

    socket.on("ticketClosed", handleResolved);

    return () => socket.off("ticketClosed", handleResolved);
  }, [ticketId]);

  // ── Upload Screenshot ─────────────────────────────────────────────────────
  const handleImageUpload = async (file) => {
    try {
      if (!file) return;

      // File type validation
      const allowedTypes = [
        "image/png",
        "image/jpeg",
        "image/jpg",
        "image/webp",
      ];
      if (!allowedTypes.includes(file.type)) {
        setError("Only PNG, JPG, JPEG, WEBP images allowed");
        return;
      }

      // File size validation (5MB)
      const maxSize = 5 * 1024 * 1024;
      if (file.size > maxSize) {
        setError("Image must be less than 5MB");
        return;
      }

      setImageLoading(true);
      setError("");

      const formData = new FormData();
      formData.append("file", file);

      const res = await uploadImage(formData);

      const url = res?.data?.data?.imageUrl;

      if (!url) {
        throw new Error("Invalid image response");
      }

      setImageUrl(url);
      setImagePreview(url);
    } catch (err) {
      console.error("Image upload failed:", err);
      setError("Image upload failed. Please try again.");
    } finally {
      setImageLoading(false);
    }
  };

  const sendChat = () => {
    if ((!chatInput.trim() && !imageUrl) || !ticketId) return;

    const attachments = imageUrl
      ? [
          {
            url: imageUrl,
            type: "image",
          },
        ]
      : [];

    const payload = {
      ticketId,
      senderType: "User",
      senderId: userId,
      message: chatInput || "",
      attachments,
    };

    socket.emit("sendSupportMessage", payload);

    setChatInput("");
    setImageUrl(null);
    setImagePreview(null);
  };

  // Is component ko main chat area mein render karein
  const RatingStars = ({ onRate }) => {
    const [hover, setHover] = useState(0);
    const [rating, setRating] = useState(0);

    const handleClick = (value) => {
      setRating(value);
      if (onRate) onRate(value);
    };

    return (
      <div className="flex gap-2 mt-2">
        {[1, 2, 3, 4, 5].map((star) => {
          const active = hover >= star || rating >= star;

          return (
            <button
              key={star}
              onClick={() => handleClick(star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              className="transition-transform hover:scale-110"
            >
              <Star
                size={22}
                className={
                  active ? "text-yellow-400 fill-yellow-400" : "text-slate-500"
                }
              />
            </button>
          );
        })}
      </div>
    );
  };

  return (
    <div
      className="min-h-screen font-sans text-slate-200 flex items-center justify-center p-0 md:p-6"
      style={{
        background: theme.background,
        backgroundImage:
          "radial-gradient(at 0% 0%, hsla(217,100%,12%,1) 0, transparent 50%), radial-gradient(at 100% 0%, hsla(210,100%,15%,1) 0, transparent 50%)",
      }}
    >
      <div
        className="w-full max-w-[480px] h-screen md:h-[85vh] flex flex-col overflow-hidden md:rounded-3xl border shadow-2xl bg-slate-900/50 backdrop-blur-xl"
        style={{ borderColor: theme.border }}
      >
        {/* Header */}
        <header
          className="px-6 py-5 flex items-center justify-between border-b bg-slate-900/40"
          style={{ borderColor: theme.border }}
        >
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-white/5 rounded-full transition-all text-white"
            >
              <ArrowLeft size={20} />
            </button>
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center border-2 border-blue-400/30">
                <Headset size={22} className="text-white" />
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-slate-900 rounded-full animate-pulse"></span>
            </div>
            <div>
              <h1 className="font-bold text-base text-white">Support</h1>
              <p className="text-[11px] text-green-400 font-medium">Online</p>
            </div>
          </div>

          {tickets.length > 0 && (
            <button
              onClick={() => setShowTicketList(true)}
              className="px-3 py-1 text-xs bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors duration-200"
            >
              Chat History
            </button>
          )}
        </header>

        {/* Chat Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 custom-scrollbar">
          <AnimatePresence initial={false}>
            {history.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${item.type === "User" ? "justify-end" : "justify-start"}`}
              >
                {item.type === "bot" ? (
                  <div className="flex flex-col gap-2 max-w-[90%]">
                    <div className="p-4 rounded-2xl rounded-tl-none text-[14px] shadow-sm border bg-slate-800/80 border-white/5">
                      <div className="whitespace-pre-line leading-relaxed">
                        {item.step &&
                          flow[item.step].message.split("**").map((part, i) =>
                            i % 2 === 1 ? (
                              <b key={i} className="text-blue-400">
                                {part}
                              </b>
                            ) : (
                              part
                            ),
                          )}
                      </div>
                    </div>

                    {idx === history.length - 1 && !isTyping && (
                      <>
                        {/* Normal Buttons */}
                        {flow[item.step].buttons && (
                          <div className="grid gap-2 mt-2">
                            {flow[item.step].buttons.map((btn, i) => (
                              <motion.button
                                key={i}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => handleAction(btn)}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium border transition-all 
                              ${
                                btn.type === "link"
                                  ? "bg-green-500/10 border-green-500/30 text-green-400 shadow-[0_0_10px_rgba(34,197,94,0.1)]"
                                  : btn.text.includes("⬅️") ||
                                      btn.text.includes("🏠")
                                    ? "bg-slate-700/30 border-white/5 hover:bg-slate-700/60 text-slate-400"
                                    : "bg-slate-800/50 border-white/5 hover:bg-slate-700/50 text-slate-200"
                              }`}
                              >
                                <span
                                  className={`p-1.5 rounded-lg ${
                                    btn.type === "link"
                                      ? "bg-green-500/20"
                                      : "bg-blue-500/10 text-blue-400"
                                  }`}
                                >
                                  {btn.icon || <Zap size={14} />}
                                </span>
                                {btn.text}
                              </motion.button>
                            ))}
                          </div>
                        )}

                        {/* Premium Rating Step */}
                        {flow[item.step].isRatingStep && (
                          <RatingStars
                            onRate={(val) =>
                              handleAction({
                                text: `${val} Stars`,
                                next: "rating_done",
                                isRating: true,
                                count: val,
                              })
                            }
                          />
                        )}
                      </>
                    )}
                  </div>
                ) : (
                  <div
                    className="px-5 py-2.5 rounded-2xl rounded-tr-none text-sm font-medium shadow-xl text-white flex gap-1"
                    style={{ background: theme.accent }}
                  >
                    {item.isRating
                      ? [...Array(item.count)].map((_, i) => (
                          <Star
                            key={i}
                            size={16}
                            className="text-yellow-300 fill-yellow-300"
                          />
                        ))
                      : item.text}
                  </div>
                )}
              </motion.div>
            ))}

            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="px-4 py-3 rounded-2xl bg-slate-800/80 border border-white/5 flex gap-1.5 items-center">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={scrollRef} />
        </main>

        {showAgentPopup && (
          <LiveSupportPopup
            showAgentPopup={showAgentPopup}
            setShowAgentPopup={handleClose}
            chatMessages={chatMessages}
            chatInput={chatInput}
            setChatInput={setChatInput}
            sendChat={sendChat}
            handleImageUpload={handleImageUpload}
            imageUrl={imageUrl}
            setImageUrl={setImageUrl}
            ticketStatus={ticketStatus}
          />
        )}

        {showTicketList && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
            <div className="bg-slate-900 w-[95%] max-w-[420px] h-[520px] rounded-2xl border border-white/10 flex flex-col">
              <div className="flex items-center justify-between p-4 border-b border-white/10">
                <h2 className="text-white font-semibold">Your Tickets</h2>

                <button
                  onClick={() => setShowTicketList(false)}
                  className="text-slate-400"
                >
                  ✕
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {tickets.map((ticket) => (
                  <div
                    key={ticket._id}
                    onClick={() => openTicket(ticket._id)}
                    className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 cursor-pointer border border-white/5"
                  >
                    <div className="text-sm text-white font-medium">
                      {ticket.reasonPath?.join(" → ")}
                    </div>

                    <div
                      className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        ticket.status === "open"
                          ? "bg-emerald-100 text-emerald-700"
                          : ticket.status === "resolved"
                            ? "bg-indigo-100 text-indigo-700"
                            : "bg-rose-100 text-rose-700"
                      }`}
                    >
                      Status: {ticket.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <footer className="p-4 bg-slate-900/40 border-t border-white/5 text-center">
          <div className="flex items-center justify-center gap-2 text-[10px] text-slate-500 font-bold tracking-widest uppercase">
            <ShieldCheck size={12} className="text-blue-500" /> Secure 256-bit
            Encryption
          </div>
        </footer>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }
      `,
        }}
      />
    </div>
  );
};

export default Chatbot;
