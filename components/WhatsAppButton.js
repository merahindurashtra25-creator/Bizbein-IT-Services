"use client";
import { MessageCircle } from "lucide-react";
import { company } from "../lib/data";

export default function WhatsAppButton() {
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || company.whatsapp;
  const href = `https://wa.me/${phone}?text=${encodeURIComponent(
    "Hi BizBein team, I would like to know more about your website and digital marketing services."
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-fab"
      aria-label="Chat with BizBein on WhatsApp"
      style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
    >
      <MessageCircle size={18} />
      <span>WhatsApp</span>
    </a>
  );
}
