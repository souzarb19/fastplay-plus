"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Wallet } from "lucide-react";
import { scrollToSection } from "./Navbar";

type CategoryTab = "Streamings" | "Futebol & TV";

interface PriceTier {
  label: string;
  price: number;
}

interface ServiceItem {
  id: string;
  category: CategoryTab;
  label: string;
  defaultChecked: boolean;
  defaultTierIndex: number;
  tiers: PriceTier[];
}

const services: ServiceItem[] = [
  {
    id: "netflix",
    category: "Streamings",
    label: "Netflix",
    defaultChecked: true,
    defaultTierIndex: 1,
    tiers: [
      { label: "Com anúncios", price: 20.9 },
      { label: "Padrão", price: 44.9 },
      { label: "Premium 4K", price: 59.9 },
    ],
  },
  {
    id: "prime-video",
    category: "Streamings",
    label: "Amazon Prime Video",
    defaultChecked: true,
    defaultTierIndex: 1,
    tiers: [
      { label: "Anual / mês", price: 13.9 },
      { label: "Mensal", price: 19.9 },
      { label: "Sem anúncios", price: 29.9 },
    ],
  },
  {
    id: "max-disney",
    category: "Streamings",
    label: "Max / Disney+",
    defaultChecked: false,
    defaultTierIndex: 1,
    tiers: [
      { label: "Básico", price: 29.9 },
      { label: "Padrão", price: 43.9 },
      { label: "Platinum 4K", price: 55.9 },
    ],
  },
  {
    id: "globoplay-paramount",
    category: "Streamings",
    label: "Globoplay / Paramount+",
    defaultChecked: false,
    defaultTierIndex: 1,
    tiers: [
      { label: "Anual / mês", price: 19.9 },
      { label: "Padrão", price: 27.9 },
      { label: "Combo + Canais", price: 54.9 },
    ],
  },
  {
    id: "futebol-pago",
    category: "Futebol & TV",
    label: "Futebol Pago (Premiere / ESPN)",
    defaultChecked: true,
    defaultTierIndex: 1,
    tiers: [
      { label: "Disney+ ESPN", price: 43.9 },
      { label: "Premiere", price: 59.9 },
      { label: "Combo Futebol", price: 89.9 },
    ],
  },
  {
    id: "tv-assinatura",
    category: "Futebol & TV",
    label: "TV por Assinatura (Cabo / Fibra)",
    defaultChecked: false,
    defaultTierIndex: 1,
    tiers: [
      { label: "Básico", price: 99.9 },
      { label: "Intermediário", price: 149.9 },
      { label: "Completo 4K", price: 199.9 },
    ],
  },
  {
    id: "combate-telecine",
    category: "Futebol & TV",
    label: "Combate / Telecine",
    defaultChecked: false,
    defaultTierIndex: 0,
    tiers: [
      { label: "Telecine", price: 29.9 },
      { label: "Combate", price: 34.9 },
      { label: "Combo Completo", price: 59.9 },
    ],
  },
];

const tabs: CategoryTab[] = ["Streamings", "Futebol & TV"];
const FASTPLAY_PRICE = 27.89;

function formatBRL(value: number) {
  return value.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function SavingsCalculatorSection() {
  const [activeTab, setActiveTab] = useState<CategoryTab>("Streamings");
  const [selectedIds, setSelectedIds] = useState<string[]>(
    services.filter((s) => s.defaultChecked).map((s) => s.id)
  );
  const [selectedTiers, setSelectedTiers] = useState<Record<string, number>>(() =>
    Object.fromEntries(services.map((s) => [s.id, s.defaultTierIndex]))
  );

  function toggleService(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function selectTier(id: string, tierIndex: number) {
    setSelectedTiers((prev) => ({ ...prev, [id]: tierIndex }));
    setSelectedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }

  const currentMonthly = services
    .filter((s) => selectedIds.includes(s.id))
    .reduce((sum, s) => {
      const tierIdx = selectedTiers[s.id] ?? s.defaultTierIndex;
      return sum + (s.tiers[tierIdx]?.price ?? s.tiers[0].price);
    }, 0);

  const monthlySavings = Math.max(0, currentMonthly - FASTPLAY_PRICE);
  const annualSavings = Math.round(monthlySavings * 12);

  const maxBar = Math.max(currentMonthly, FASTPLAY_PRICE, 100);
  const currentPercent = Math.min(100, Math.round((currentMonthly / maxBar) * 100));
  const fastplayPercent = Math.min(100, Math.round((FASTPLAY_PRICE / maxBar) * 100));

  const recommendedPlan =
    selectedIds.length >= 4 || currentMonthly >= 160
      ? "Anual · 2 Telas (R$ 380/ano)"
      : selectedIds.length >= 2 || currentMonthly >= 60
        ? "Trimestral · 1 Tela (R$ 73,90)"
        : "Mensal · 1 Tela (R$ 27,89/mês)";

  const visibleServices = services.filter((s) => s.category === activeTab);

  return (
    <section id="economia" className="border-t border-white/10 py-28 sm:py-36">
      <div className="w-full px-6 sm:px-10 lg:px-14">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Tabs + Service & Price Tier Selectors */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-semibold text-neutral-200 backdrop-blur-md sm:text-sm">
                <Wallet className="h-4 w-4 text-[#e50914]" />
                <span>Economia Real</span>
              </div>

              <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.06]">
                Compare e veja quanto você economiza.
              </h2>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-400 sm:text-lg">
                Selecione os streamings e escolha o plano que você paga hoje para calcular sua
                economia anual com a FastPlay+.
              </p>
            </motion.div>

            {/* Category Tabs */}
            <div className="mt-8 grid grid-cols-2 gap-1.5 rounded-2xl border border-white/10 bg-white/[0.04] p-1.5 backdrop-blur-md">
              {tabs.map((tab) => {
                const isActive = activeTab === tab;
                const activeCount = services.filter(
                  (s) => s.category === tab && selectedIds.includes(s.id)
                ).length;

                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all duration-200 ${
                      isActive
                        ? "border border-[#e50914]/50 bg-[#e50914]/20 text-white shadow-[0_0_20px_rgba(229,9,20,0.18)]"
                        : "border border-transparent text-neutral-400 hover:text-neutral-200"
                    }`}
                  >
                    <span>{tab}</span>
                    {activeCount > 0 && (
                      <span
                        className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-extrabold ${
                          isActive ? "bg-[#e50914] text-white" : "bg-white/10 text-neutral-300"
                        }`}
                      >
                        {activeCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Services List with Selectable Price Pills */}
            <div className="mt-4 space-y-3">
              {visibleServices.map((service) => {
                const checked = selectedIds.includes(service.id);
                const activeTierIdx = selectedTiers[service.id] ?? service.defaultTierIndex;

                return (
                  <div
                    key={service.id}
                    className={`flex flex-col gap-3 rounded-2xl border px-4 py-3.5 transition-all duration-200 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-4 ${
                      checked
                        ? "border-[#e50914]/70 bg-[#e50914]/[0.08] text-white shadow-[0_0_25px_rgba(229,9,20,0.12)]"
                        : "border-white/10 bg-white/[0.03] text-neutral-400 hover:border-white/25 hover:text-neutral-200"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleService(service.id)}
                      className="flex cursor-pointer items-center gap-3.5 text-left"
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition ${
                          checked
                            ? "border-[#e50914] bg-[#e50914] text-white"
                            : "border-white/20 bg-black/40"
                        }`}
                      >
                        {checked && <Check className="h-4 w-4 stroke-[3]" />}
                      </span>
                      <span className="text-sm font-semibold sm:text-base">{service.label}</span>
                    </button>

                    {/* Selectable Price Pills */}
                    <div className="flex flex-wrap items-center gap-1.5 pl-9 sm:justify-end sm:pl-0">
                      {service.tiers.map((tier, idx) => {
                        const isSelectedTier = checked && activeTierIdx === idx;
                        return (
                          <button
                            key={tier.label}
                            type="button"
                            title={tier.label}
                            onClick={() => selectTier(service.id, idx)}
                            className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-bold transition-all duration-150 active:scale-95 ${
                              isSelectedTier
                                ? "border-[#e50914] bg-[#e50914] text-white shadow-[0_0_14px_rgba(229,9,20,0.45)]"
                                : checked
                                  ? "border-white/15 bg-black/45 text-neutral-300 hover:border-white/35 hover:text-white"
                                  : "border-white/10 bg-black/30 text-neutral-500 hover:border-white/25 hover:text-neutral-300"
                            }`}
                          >
                            R$ {formatBRL(tier.price)}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Live Savings Glass Card */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-white/[0.08] to-[#0b0b0f] p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_25px_70px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:p-10"
            >
              {/* Top crimson glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/2 h-44 w-72 -translate-x-1/2 rounded-full bg-[#e50914]/25 blur-3xl"
              />

              <p className="text-xs font-bold tracking-[0.22em] text-neutral-400 uppercase">
                Sua economia estimada
              </p>

              <div className="mt-3 flex flex-wrap items-baseline gap-2">
                <motion.span
                  key={annualSavings}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl"
                >
                  R$ {annualSavings.toLocaleString("pt-BR")}
                </motion.span>
                <span className="text-xl font-bold text-[#e50914] sm:text-2xl">/ ano</span>
              </div>

              {/* Comparison Bars */}
              <div className="mt-8 space-y-5">
                <div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-neutral-400">Você paga hoje:</span>
                    <span className="font-bold text-neutral-200">
                      R$ {formatBRL(currentMonthly)}/mês
                    </span>
                  </div>
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      animate={{ width: `${currentPercent}%` }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full rounded-full bg-neutral-500"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-white">FastPlay+ Mensal (1 Tela):</span>
                    <span className="font-bold text-white">R$ 27,89/mês</span>
                  </div>
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      animate={{ width: `${fastplayPercent}%` }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full rounded-full bg-gradient-to-r from-[#e50914] to-[#ff4d57]"
                    />
                  </div>
                </div>
              </div>

              {/* Recommended Plan Pill */}
              <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-4 py-2 text-xs font-medium text-neutral-300">
                <span className="h-2 w-2 rounded-full bg-[#e50914]" />
                <span>
                  Plano ideal: <strong className="text-white">{recommendedPlan}</strong>
                </span>
              </div>

              {/* Apple White Pill CTA */}
              <a
                href="#planos"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("planos", "center");
                }}
                className="mt-8 flex w-full items-center justify-center rounded-full bg-white px-7 py-4 text-base font-semibold tracking-[-0.01em] text-black shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_10px_28px_rgba(0,0,0,0.45)] transition-all duration-200 hover:bg-white/90 active:scale-[0.98]"
              >
                Assinar e Economizar Agora
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
