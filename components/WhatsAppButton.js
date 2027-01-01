"use client";
import { FaWhatsapp } from "react-icons/fa";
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
      aria-label="Contact us on WhatsApp"
      style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
    >
      <FaWhatsapp size={22} color="#128c4a" aria-hidden="true" />
      <span>Contact us</span>
    </a>
  );
}
