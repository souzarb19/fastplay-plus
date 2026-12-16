"use client";

import { useState } from "react";
import { Check, Star } from "lucide-react";
import { motion } from "framer-motion";

const WHATSAPP_NUMBER = "5511999999999";

function getWhatsAppLink(planName: string, isAnnual: boolean) {
  const billing = isAnnual ? "Anual (20% OFF)" : "Mensal";
  const text = `Olá! Quero assinar o plano ${planName} (${billing}) da FastPlay+.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

const plans = [
  {
    name: "Essencial",
    monthlyPrice: 39.9,
    annualPrice: 31.9,
    description: "Ideal para quem quer TV ao vivo com qualidade e economia.",
    popular: false,
    features: [
      "Grade completa de canais essenciais",
      "Qualidade HD e Full HD",
      "1 tela simultânea",
      "Guia de programação (EPG)",
      "Suporte via WhatsApp",
      "Sem fidelidade",
    ],
  },
  {
    name: "Plus 4K",
    monthlyPrice: 69.9,
    annualPrice: 55.9,
    description: "O favorito para esportes ao vivo, filmes e toda a família.",
    popular: true,
    features: [
      "Grade completa + esportes e cinema",
      "Qualidade Full HD e 4K",
      "2 telas simultâneas",
      "Conteúdo sob demanda (VOD)",
      "Suporte prioritário via WhatsApp",
      "Sem fidelidade",
    ],
  },
  {
    name: "Família Max",
    monthlyPrice: 99.9,
    annualPrice: 79.9,
    description: "Máxima liberdade para assistir em vários cômodos ao mesmo tempo.",
    popular: false,
    features: [
      "Todos os canais + pacotes premium",
      "Qualidade Full HD e 4K HDR",
      "4 telas simultâneas",
      "Perfis individuais e controle parental",
      "Suporte VIP 7 dias por semana",
      "Sem fidelidade",
    ],
  },
];

function formatPrice(value: number) {
  return value.toFixed(2).replace(".", ",");
}

export function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <div>
      {/* Billing Toggle */}
      <div className="mt-8 flex items-center justify-center gap-3">
        <span
          className={`text-sm font-semibold transition ${
            !isAnnual ? "text-white" : "text-slate-400"
          }`}
        >
          Mensal
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={isAnnual}
          onClick={() => setIsAnnual((prev) => !prev)}
          className={`relative inline-flex h-7 w-14 items-center rounded-full border transition-colors ${
            isAnnual
              ? "border-emerald-400 bg-emerald-500"
              : "border-white/20 bg-white/10"
          }`}
        >
          <span
            className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
              isAnnual ? "translate-x-7" : "translate-x-1"
            }`}
          />
        </button>
        <span
          className={`text-sm font-semibold transition ${
            isAnnual ? "text-white" : "text-slate-400"
          }`}
        >
          Cobrança anual{" "}
          <span className="ml-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
            Economize 20%
          </span>
        </span>
      </div>

      {/* Pricing Cards */}
      <div className="mt-14 grid items-center gap-6 lg:grid-cols-3 lg:gap-0">
        {plans.map((plan, idx) => {
          const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;
          return (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative flex flex-col overflow-hidden rounded-3xl border p-8 ${
                plan.popular
                  ? "z-10 border-emerald-400 bg-[#0d1422] shadow-2xl shadow-emerald-500/15 lg:-my-6 lg:py-12"
                  : "border-white/10 bg-[#0b101b]/90"
              }`}
            >
              {/* Top-Right Popular Corner Badge (inspired by reference) */}
              {plan.popular && (
                <div className="absolute top-0 right-0 inline-flex items-center gap-1 rounded-bl-2xl bg-emerald-400 px-4 py-1.5 text-xs font-extrabold tracking-wide text-slate-950">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  Popular
                </div>
              )}

              <p className="text-center text-xs font-bold tracking-widest text-slate-400 uppercase">
                {plan.name}
              </p>

              <div className="mt-5 flex items-baseline justify-center gap-1">
                <span className="text-base font-semibold text-slate-400">R$</span>
                <motion.span
                  key={`${plan.name}-${isAnnual}`}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="text-5xl font-extrabold tracking-tight text-white"
                >
                  {formatPrice(price)}
                </motion.span>
                <span className="text-sm text-slate-400">/mês</span>
              </div>

              <p className="mt-2 text-center text-xs text-slate-500">
                {isAnnual ? "cobrado anualmente" : "cobrado mensalmente"}
              </p>

              <p className="mt-4 text-center text-sm text-slate-400">
                {plan.description}
              </p>

              <ul className="mt-8 flex-1 space-y-3.5 border-t border-white/10 pt-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-slate-300">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href={getWhatsAppLink(plan.name, isAnnual)}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-8 inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-sm font-bold transition ${
                  plan.popular
                    ? "bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20 hover:bg-emerald-400"
                    : "border border-white/15 bg-white/5 text-white hover:bg-white/15"
                }`}
              >
                Assinar {plan.name}
              </a>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
