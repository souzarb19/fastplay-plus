"use client";

import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "5511999999999";

export function WhatsAppFloat() {
  const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Olá! Estou no site da FastPlay+ e tenho uma dúvida rápida sobre os planos."
  )}`;

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed right-5 bottom-5 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/[0.14] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_10px_28px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-all duration-200 hover:scale-105 hover:border-white/45 hover:bg-white/[0.24] active:scale-95"
    >
      <MessageCircle className="h-5 w-5 fill-current" />
    </a>
  );
}
