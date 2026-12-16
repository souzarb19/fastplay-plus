"use client";

import { useState } from "react";
import { Check, Laptop, Monitor, ShieldCheck, Smartphone, Star, Tv, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const WHATSAPP_NUMBER = "5511999999999";

interface Plan {
  name: string;
  monthlyPrice: number;
  annualPrice: number;
  description: string;
  popular: boolean;
  features: string[];
}

const plans: Plan[] = [
  {
    name: "Essencial",
    monthlyPrice: 39.9,
    annualPrice: 31.9,
    description: "Canais essenciais ao vivo com ótima qualidade.",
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
    description: "O favorito para esportes ao vivo, filmes e séries em 4K.",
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
    description: "Máxima liberdade para toda a família assistir junta.",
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

const deviceOptions = [
  { id: "Smart TV", label: "Smart TV", icon: Tv },
  { id: "Celular / Tablet", label: "Celular", icon: Smartphone },
  { id: "TV Box / Fire Stick", label: "TV Box / Stick", icon: Monitor },
  { id: "Computador", label: "Computador", icon: Laptop },
];

function formatPrice(value: number) {
  return value.toFixed(2).replace(".", ",");
}

export function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [selectedDevice, setSelectedDevice] = useState("Smart TV");

  function handleCheckoutSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedPlan) return;

    const billing = isAnnual ? "Anual (20% OFF)" : "Mensal";
    const price = formatPrice(isAnnual ? selectedPlan.annualPrice : selectedPlan.monthlyPrice);
    const nameLine = customerName.trim() ? `Meu nome é ${customerName.trim()}. ` : "";
    const text = `Olá! ${nameLine}Quero assinar o plano *${selectedPlan.name}* (${billing} - R$ ${price}/mês) da FastPlay+. Vou assistir principalmente em: *${selectedDevice}*.`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSelectedPlan(null);
  }

  return (
    <div>
      {/* Billing Toggle */}
      <div className="mt-8 flex items-center justify-center gap-3">
        <span
          className={`text-sm font-semibold transition ${
            !isAnnual ? "text-white" : "text-neutral-500"
          }`}
        >
          Mensal
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={isAnnual}
          onClick={() => setIsAnnual((prev) => !prev)}
          className={`relative inline-flex h-7 w-14 cursor-pointer items-center rounded-full border transition-colors ${
            isAnnual
              ? "border-[#e50914] bg-[#e50914]"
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
            isAnnual ? "text-white" : "text-neutral-500"
          }`}
        >
          Anual{" "}
          <span className="ml-1 rounded bg-[#e50914]/20 px-2 py-0.5 text-xs font-bold text-[#ff4d57]">
            -20% OFF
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
              className={`relative flex flex-col overflow-hidden rounded-2xl border p-8 ${
                plan.popular
                  ? "z-10 border-[#e50914] bg-[#121216] shadow-2xl shadow-red-950/30 lg:-my-6 lg:py-12"
                  : "border-white/10 bg-[#0b0b0e]"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 inline-flex items-center gap-1 rounded-bl-xl bg-[#e50914] px-3.5 py-1.5 text-xs font-extrabold tracking-wide text-white">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  Popular
                </div>
              )}

              <p className="text-center text-xs font-bold tracking-[0.2em] text-neutral-400 uppercase">
                {plan.name}
              </p>

              <div className="mt-5 flex items-baseline justify-center gap-1">
                <span className="text-base font-semibold text-neutral-400">R$</span>
                <motion.span
                  key={`${plan.name}-${isAnnual}`}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="text-5xl font-extrabold tracking-tight text-white"
                >
                  {formatPrice(price)}
                </motion.span>
                <span className="text-sm text-neutral-400">/mês</span>
              </div>

              <p className="mt-2 text-center text-xs text-neutral-500">
                {isAnnual ? "cobrado anualmente" : "cobrado mensalmente"}
              </p>

              <p className="mt-4 text-center text-sm text-neutral-400">{plan.description}</p>

              <ul className="mt-8 flex-1 space-y-3.5 border-t border-white/10 pt-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-neutral-300">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#e50914]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => setSelectedPlan(plan)}
                className={`mt-8 inline-flex cursor-pointer items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold tracking-[-0.01em] transition-all duration-200 active:scale-[0.98] ${
                  plan.popular
                    ? "bg-white text-black shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_24px_rgba(0,0,0,0.4)] hover:bg-white/90"
                    : "border border-white/20 bg-white/[0.1] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-xl hover:border-white/35 hover:bg-white/[0.18]"
                }`}
              >
                Assinar {plan.name}
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Pre-Checkout Modal */}
      <AnimatePresence>
        {selectedPlan && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setSelectedPlan(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-2xl border border-white/15 bg-[#121216] p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedPlan(null)}
                aria-label="Fechar"
                className="absolute top-5 right-5 rounded-lg p-1.5 text-neutral-400 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>

              <span className="inline-flex items-center gap-1.5 rounded bg-[#e50914]/20 px-2.5 py-1 text-xs font-bold text-[#ff4d57]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Ativação em até 5 minutos
              </span>

              <h3 className="mt-4 text-2xl font-extrabold text-white">
                Plano {selectedPlan.name}
              </h3>
              <p className="mt-1 text-sm text-neutral-400">
                R${" "}
                {formatPrice(
                  isAnnual ? selectedPlan.annualPrice : selectedPlan.monthlyPrice
                )}
                /mês ({isAnnual ? "Anual · 20% OFF" : "Mensal"})
              </p>

              <form onSubmit={handleCheckoutSubmit} className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="customer-name"
                    className="block text-xs font-semibold tracking-wider text-neutral-300 uppercase"
                  >
                    Seu nome
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ex.: Lucas Silva"
                    className="mt-2 w-full rounded-lg border border-white/15 bg-black/50 px-4 py-3 text-sm text-white placeholder-neutral-500 outline-none focus:border-[#e50914]"
                  />
                </div>

                <div>
                  <span className="block text-xs font-semibold tracking-wider text-neutral-300 uppercase">
                    Onde você vai assistir?
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2.5">
                    {deviceOptions.map((opt) => {
                      const active = selectedDevice === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSelectedDevice(opt.id)}
                          className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2.5 text-left text-xs font-semibold transition ${
                            active
                              ? "border-[#e50914] bg-[#e50914]/15 text-white"
                              : "border-white/10 bg-white/[0.03] text-neutral-400 hover:border-white/25"
                          }`}
                        >
                          <opt.icon className="h-4 w-4 shrink-0" />
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-full bg-white px-6 py-3.5 text-sm font-semibold tracking-[-0.01em] text-black shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_24px_rgba(0,0,0,0.4)] transition-all duration-200 hover:bg-white/90 active:scale-[0.98]"
                >
                  Continuar para o WhatsApp
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
