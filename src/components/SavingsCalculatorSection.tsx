"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Wallet } from "lucide-react";
import { scrollToSection } from "./Navbar";

interface ServiceItem {
  id: string;
  label: string;
  price: number;
  defaultChecked: boolean;
}

const services: ServiceItem[] = [
  { id: "cable", label: "TV a Cabo Tradicional", price: 169, defaultChecked: true },
  { id: "movies", label: "Streaming de Filmes", price: 55, defaultChecked: true },
  { id: "sports", label: "Canal de Esportes", price: 59, defaultChecked: true },
  { id: "series", label: "Streaming de Séries", price: 44, defaultChecked: false },
];

const FASTPLAY_PRICE = 27.89;

export function SavingsCalculatorSection() {
  const [selectedIds, setSelectedIds] = useState<string[]>(
    services.filter((s) => s.defaultChecked).map((s) => s.id)
  );

  function toggleService(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  const currentMonthly = services
    .filter((s) => selectedIds.includes(s.id))
    .reduce((sum, s) => sum + s.price, 0);

  const monthlySavings = Math.max(0, currentMonthly - FASTPLAY_PRICE);
  const annualSavings = Math.round(monthlySavings * 12);

  const maxBar = Math.max(currentMonthly, FASTPLAY_PRICE, 100);
  const currentPercent = Math.min(100, Math.round((currentMonthly / maxBar) * 100));
  const fastplayPercent = Math.min(100, Math.round((FASTPLAY_PRICE / maxBar) * 100));

  const recommendedPlan =
    selectedIds.length >= 4
      ? "Anual · 2 Telas (R$ 380/ano)"
      : selectedIds.length >= 2
        ? "Trimestral · 1 Tela (R$ 73,90)"
        : "Mensal · 1 Tela (R$ 27,89/mês)";

  return (
    <section id="economia" className="border-t border-white/10 py-16 sm:py-28 lg:py-32">
      <div className="w-full px-6 sm:px-10 lg:px-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Checkboxes */}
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

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.06]">
                Compare e veja quanto você economiza.
              </h2>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-400 sm:text-lg">
                Marque os serviços que você paga hoje e descubra sua economia anual com a FastPlay+.
              </p>
            </motion.div>

            <div className="mt-8 space-y-3">
              {services.map((service) => {
                const checked = selectedIds.includes(service.id);
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => toggleService(service.id)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border px-5 py-4 text-left transition-all duration-200 ${
                      checked
                        ? "border-[#e50914]/70 bg-[#e50914]/[0.08] text-white shadow-[0_0_25px_rgba(229,9,20,0.12)]"
                        : "border-white/10 bg-white/[0.03] text-neutral-400 hover:border-white/25 hover:text-neutral-200"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-md border transition ${
                          checked
                            ? "border-[#e50914] bg-[#e50914] text-white"
                            : "border-white/20 bg-black/40"
                        }`}
                      >
                        {checked && <Check className="h-4 w-4 stroke-[3]" />}
                      </span>
                      <span className="text-sm font-semibold sm:text-base">{service.label}</span>
                    </div>
                    <span className="text-sm font-bold">R$ {service.price}/mês</span>
                  </button>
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
                      R$ {currentMonthly.toFixed(0)}/mês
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
