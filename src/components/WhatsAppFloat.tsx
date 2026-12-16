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
      className="fixed right-5 bottom-5 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-emerald-500 text-slate-950 shadow-xl shadow-black/40 transition hover:scale-105 hover:bg-emerald-400"
    >
      <MessageCircle className="h-5 w-5 fill-current" />
    </a>
  );
}
