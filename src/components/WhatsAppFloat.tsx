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
      className="fixed right-5 bottom-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-emerald-500 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-2xl shadow-emerald-500/30 transition hover:scale-105 hover:bg-emerald-400"
    >
      <MessageCircle className="h-5 w-5 fill-current" />
      <span className="hidden sm:inline">Atendimento WhatsApp</span>
    </a>
  );
}
