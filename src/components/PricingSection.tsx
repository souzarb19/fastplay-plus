"use client";

import { useState } from "react";
import { Check, Laptop, Monitor, ShieldCheck, Smartphone, Star, Tv, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const WHATSAPP_NUMBER = "5511999999999";

interface PlanTier {
  oldPrice: number;
  price: number;
  discountBadge?: string;
}

interface Plan {
  id: "mensal" | "trimestral" | "anual";
  name: string;
  period: string;
  billingNote: string;
  description: string;
  popular: boolean;
  oneScreen: PlanTier;
  twoScreens: PlanTier;
}

const commonFeatures = [
  "Teste grátis antes de assinar",
  "Todos os canais ao vivo",
  "Filmes e séries ilimitados",
  "Qualidade HD/4K",
  "Suporte via chat",
  "Sem fidelidade",
  "Guia de programação",
];

const plans: Plan[] = [
  {
    id: "mensal",
    name: "Mensal",
    period: "/mês",
    billingNote: "cobrado mensalmente",
    description: "Flexibilidade total, sem compromisso.",
    popular: false,
    oneScreen: { oldPrice: 35.0, price: 27.89 },
    twoScreens: { oldPrice: 59.9, price: 49.9 },
  },
  {
    id: "trimestral",
    name: "Trimestral",
    period: "/3 meses",
    billingNote: "economize mais a cada trimestre",
    description: "O favorito para quem quer estabilidade e desconto.",
    popular: true,
    oneScreen: { oldPrice: 105.0, price: 73.9, discountBadge: "30% OFF" },
    twoScreens: { oldPrice: 165.0, price: 139.9, discountBadge: "15% OFF" },
  },
  {
    id: "anual",
    name: "Anual",
    period: "/ano",
    billingNote: "maior economia do ano",
    description: "Super plano com o maior desconto anual.",
    popular: false,
    oneScreen: { oldPrice: 360.0, price: 230.0, discountBadge: "36% OFF" },
    twoScreens: { oldPrice: 540.0, price: 380.0, discountBadge: "30% OFF" },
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
  const [isTwoScreens, setIsTwoScreens] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [selectedDevice, setSelectedDevice] = useState("Smart TV");

  function handleCheckoutSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedPlan) return;

    const tier = isTwoScreens ? selectedPlan.twoScreens : selectedPlan.oneScreen;
    const screensLabel = isTwoScreens ? "2 Telas" : "1 Tela";
    const price = formatPrice(tier.price);
    const nameLine = customerName.trim() ? `Meu nome é ${customerName.trim()}. ` : "";
    const text = `Olá! ${nameLine}Quero assinar o plano *${selectedPlan.name}* (${screensLabel} - R$ ${price} ${selectedPlan.period}) da FastPlay+. Vou assistir principalmente em: *${selectedDevice}*.`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSelectedPlan(null);
  }

  return (
    <div className="mx-auto max-w-5xl">
      {/* Compact Centered Header + 1 Tela / 2 Telas Switch */}
      <div className="text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold text-neutral-200 backdrop-blur-md">
          <ShieldCheck className="h-3.5 w-3.5 text-[#e50914]" />
          <span>Garantia de 7 dias · Ativação imediata</span>
        </div>

        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Escolha o plano ideal para você.
        </h2>

        <p className="mx-auto mt-3 max-w-lg text-sm text-neutral-400 sm:text-base">
          Sem multas, sem fidelidade e suporte dedicado todos os dias.
        </p>

        {/* Apple-Style 1 Tela / 2 Telas Switch Pill */}
        <div className="mt-6 inline-flex items-center gap-3.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 backdrop-blur-xl">
          <span
            className={`text-xs font-semibold transition sm:text-sm ${
              !isTwoScreens ? "text-white" : "text-neutral-500"
            }`}
          >
            1 Tela
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={isTwoScreens}
            aria-label="Alternar entre 1 Tela e 2 Telas"
            onClick={() => setIsTwoScreens((prev) => !prev)}
            className={`relative inline-flex h-7 w-14 cursor-pointer items-center rounded-full border transition-colors ${
              isTwoScreens
                ? "border-[#e50914] bg-[#e50914]"
                : "border-white/20 bg-white/15"
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                isTwoScreens ? "translate-x-7" : "translate-x-1"
              }`}
            />
          </button>
          <span
            className={`flex items-center gap-1.5 text-xs font-semibold transition sm:text-sm ${
              isTwoScreens ? "text-white" : "text-neutral-500"
            }`}
          >
            2 Telas
            <span className="rounded-full bg-[#e50914]/25 px-2 py-0.5 text-[11px] font-bold text-[#ff4d57]">
              Família
            </span>
          </span>
        </div>
      </div>

      {/* Centered 3-Card Pricing Grid — Exact Layout Preserved with Focus on Trimestral */}
      <div className="mt-12 grid items-center gap-5 lg:grid-cols-3 lg:gap-4">
        {plans.map((plan, idx) => {
          const tier = isTwoScreens ? plan.twoScreens : plan.oneScreen;
          const screenKey = isTwoScreens ? "2t" : "1t";

          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={plan.popular ? { y: -6 } : { y: -4 }}
              className={`relative flex flex-col overflow-hidden rounded-3xl border transition-all duration-300 ${
                plan.popular
                  ? "z-20 border-[#e50914] bg-gradient-to-b from-[#1e0b0f] via-[#131318] to-[#0c0c10] p-8 shadow-[0_0_70px_rgba(229,9,20,0.24),0_25px_60px_rgba(0,0,0,0.9)] ring-1 ring-[#e50914]/40 lg:scale-[1.06] lg:py-10"
                  : "z-10 border-white/10 bg-[#0a0a0d]/95 p-7 opacity-85 hover:border-white/25 hover:opacity-100"
              }`}
            >
              {/* Subtle top crimson spotlight inside middle card */}
              {plan.popular && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 left-1/2 h-40 w-64 -translate-x-1/2 rounded-full bg-[#e50914]/30 blur-3xl"
                />
              )}

              {plan.popular && (
                <div className="absolute top-0 right-0 inline-flex items-center gap-1 rounded-bl-2xl bg-[#e50914] px-3.5 py-1.5 text-[11px] font-extrabold tracking-wide text-white uppercase shadow">
                  <Star className="h-3 w-3 fill-current" />
                  Mais Escolhido
                </div>
              )}

              <p
                className={`text-center text-xs font-bold tracking-[0.22em] uppercase ${
                  plan.popular ? "text-[#ff5760]" : "text-neutral-400"
                }`}
              >
                {plan.name}
                {tier.discountBadge ? ` · ${tier.discountBadge}` : ""}
              </p>

              <p className="mt-3 text-center text-xs text-neutral-500 line-through">
                De R$ {formatPrice(tier.oldPrice)}
              </p>

              <div className="mt-1 flex items-baseline justify-center gap-1">
                <span className="text-base font-semibold text-neutral-400">R$</span>
                <motion.span
                  key={`${plan.id}-${screenKey}`}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22 }}
                  className={`font-extrabold tracking-tight text-white ${
                    plan.popular ? "text-5xl sm:text-6xl" : "text-4xl sm:text-5xl"
                  }`}
                >
                  {formatPrice(tier.price)}
                </motion.span>
                <span className="text-sm text-neutral-400">{plan.period}</span>
              </div>

              <p className="mt-1.5 text-center text-xs text-neutral-500">{plan.billingNote}</p>

              <p className="mt-3.5 text-center text-sm text-neutral-300">{plan.description}</p>

              <ul className="mt-6 flex-1 space-y-2.5 border-t border-white/10 pt-6">
                {commonFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-neutral-200">
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        plan.popular ? "text-[#e50914]" : "text-neutral-400"
                      }`}
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => setSelectedPlan(plan)}
                className={`mt-7 inline-flex cursor-pointer items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold tracking-[-0.01em] transition-all duration-200 active:scale-[0.98] ${
                  plan.popular
                    ? "bg-white text-black shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_10px_28px_rgba(229,9,20,0.3)] hover:bg-white/90"
                    : "border border-white/20 bg-white/[0.08] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-xl hover:border-white/35 hover:bg-white/[0.16]"
                }`}
              >
                {plan.popular ? `Assinar ${plan.name}` : `Escolher ${plan.name}`}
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
                Ativação em até 5 minutos · Teste grátis
              </span>

              <h3 className="mt-4 text-2xl font-extrabold text-white">
                Plano {selectedPlan.name} ({isTwoScreens ? "2 Telas" : "1 Tela"})
              </h3>
              <p className="mt-1 text-sm text-neutral-400">
                R${" "}
                {formatPrice(
                  isTwoScreens
                    ? selectedPlan.twoScreens.price
                    : selectedPlan.oneScreen.price
                )}{" "}
                {selectedPlan.period}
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
