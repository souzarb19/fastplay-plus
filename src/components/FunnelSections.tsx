"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Layers, Tv, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { scrollToSection } from "./Navbar";
import { ReviewsSection } from "./ReviewsSection";
import { ScrollReveal } from "./ScrollReveal";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

const steps = [
  {
    number: "01",
    title: "Escolha seu plano",
    description: "Selecione 1, 2 ou 4 telas no plano mensal ou anual sem fidelidade.",
  },
  {
    number: "02",
    title: "Instale o Orbitaplay",
    description:
      "Baixe gratuitamente na loja da sua Smart TV, Fire Stick, TV Box ou celular.",
  },
  {
    number: "03",
    title: "Dê play em 5 minutos",
    description:
      "Receba seu acesso pronto no WhatsApp e comece a assistir em 4K.",
  },
];

const tvPlatforms = ["Samsung TV", "LG webOS", "Android TV", "Roku", "Fire TV"];

interface PartnerApp {
  id: string;
  name: string;
  devices: string;
  image: string;
  description: string;
  screenshots: string[];
}

const partnerApps: PartnerApp[] = [
  {
    id: "xprimetv",
    name: "XprimeTV",
    devices: "TV Box, Fire Stick e TV Android",
    image: `${BASE_PATH}/apps/xprimetv-1.png`,
    description:
      "O aplicativo completo para quem busca qualidade, praticidade e um design realmente diferenciado. Desenvolvido para usuários exigentes que valorizam uma experiência visual moderna, organizada e elegante.",
    screenshots: [
      `${BASE_PATH}/apps/xprimetv-1.png`,
      `${BASE_PATH}/apps/xprimetv-2.png`,
      `${BASE_PATH}/apps/xprimetv-3.png`,
      `${BASE_PATH}/apps/xprimetv-4.png`,
    ],
  },
  {
    id: "dreamtv",
    name: "DreamTV",
    devices: "Samsung, LG e Fire Stick",
    image: `${BASE_PATH}/apps/dreamtv-1.png`,
    description:
      "É o app feito pra quem quer liberdade total na hora de assistir. Tudo organizado, rápido e sem complicação.",
    screenshots: [`${BASE_PATH}/apps/dreamtv-1.png`],
  },
  {
    id: "quickplayer",
    name: "QuickPlayer",
    devices: "Samsung",
    image: `${BASE_PATH}/apps/quickplayer-1.png`,
    description:
      "Rapidez e simplicidade em um só lugar. O QuickPlayer entrega canais ao vivo, filmes e séries com carregamento instantâneo e uma interface limpa que qualquer um domina em segundos.",
    screenshots: [`${BASE_PATH}/apps/quickplayer-1.png`],
  },
  {
    id: "ibo-player",
    name: "IBO Player",
    devices: "Samsung, LG, TCL, Philco, Roku, Panasonic",
    image: `${BASE_PATH}/apps/iboplayer-1.png`,
    description:
      "O queridinho das Smart TVs (Samsung e LG). Interface moderna estilo cinema, navegação super rápida e organização de filmes e séries com capas em alta qualidade.",
    screenshots: [`${BASE_PATH}/apps/iboplayer-1.png`],
  },
  {
    id: "ibo-player-pro",
    name: "IBO Player Pro",
    devices: "TCL, Fire Stick, Roku, Hisense",
    image: `${BASE_PATH}/apps/iboplayerpro-1.png`,
    description:
      "Reprodutor de mídia avançado, com interface de usuário simples, controles avançados e carregamento ágil de listas.",
    screenshots: [
      `${BASE_PATH}/apps/iboplayerpro-1.png`,
      `${BASE_PATH}/apps/iboplayerpro-2.png`,
      `${BASE_PATH}/apps/iboplayerpro-3.png`,
    ],
  },
];

export function FunnelSections() {
  const appsRailRef = useRef<HTMLDivElement>(null);
  const [selectedApp, setSelectedApp] = useState<PartnerApp | null>(null);
  const [screenshotIndex, setScreenshotIndex] = useState(0);

  useEffect(() => {
    if (!selectedApp) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setSelectedApp(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedApp]);

  function scrollAppsRail(direction: "left" | "right") {
    if (!appsRailRef.current) return;
    const amount = direction === "left" ? -460 : 460;
    appsRailRef.current.scrollBy({ left: amount, behavior: "smooth" });
  }

  function openAppModal(app: PartnerApp) {
    setSelectedApp(app);
    setScreenshotIndex(0);
  }

  return (
    <>
      {/* How It Works — Full-Width Hero-Scale Showcase with Official Orbitaplay Smart TV */}
      <section id="como-funciona" className="overflow-hidden border-t border-white/10 py-16 sm:py-28 lg:py-32">
        <div className="w-full px-6 sm:px-10 lg:px-14">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Column: Far-Left Large Hero-Scale Copy & 3 Steps */}
            <div className="lg:col-span-5">
              <ScrollReveal>
                <a
                  href="https://www.orbitaplay.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-neutral-200 backdrop-blur-md transition hover:border-white/30 hover:bg-white/[0.1] sm:text-sm"
                >
                  <img
                    src={`${BASE_PATH}/orbitaplay/icon.png`}
                    alt="Orbitaplay"
                    className="h-5 w-5 rounded-sm"
                  />
                  <span>App Recomendado · Orbitaplay</span>
                </a>

                <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.04]">
                  Como funciona na prática.
                </h2>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg lg:text-xl">
                  Seu plano FastPlay+ roda direto no aplicativo{" "}
                  <strong className="font-semibold text-white">Orbitaplay</strong> — rápido,
                  organizado e disponível nas principais Smart TVs.
                </p>
              </ScrollReveal>

              <div className="mt-10 divide-y divide-white/10">
                {steps.map((step, idx) => (
                  <ScrollReveal key={step.number} delay={idx * 0.08}>
                    <div className="py-6 first:pt-2">
                      <p className="text-base font-bold text-white sm:text-lg">
                        <span className="text-[#e50914]">PASSO {step.number}</span>
                        <span className="mx-2 text-neutral-600">—</span>
                        {step.title}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-neutral-400 sm:text-base">
                        {step.description}
                      </p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              <ScrollReveal delay={0.25}>
                <div className="mt-10 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#planos"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection("planos", "center");
                    }}
                    className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-[15px] font-semibold tracking-[-0.01em] text-black shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_10px_28px_rgba(0,0,0,0.45)] transition-all duration-200 hover:bg-white/90 active:scale-[0.98]"
                  >
                    Escolher Plano
                  </a>
                  <a
                    href="#dispositivos"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection("dispositivos", "center");
                    }}
                    className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/[0.12] px-7 py-4 text-[15px] font-semibold tracking-[-0.01em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] backdrop-blur-xl transition-all duration-200 hover:border-white/40 hover:bg-white/[0.2] active:scale-[0.98]"
                  >
                    Ver dispositivos
                  </a>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Column: Large Full-Scale Backlit Smart TV Running Official Orbitaplay Demo */}
            <div className="lg:col-span-7">
              <ScrollReveal delay={0.12}>
                <div className="relative w-full">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-8 -z-10 hidden rounded-[3rem] bg-gradient-to-tr from-[#6a46f0]/25 via-[#e50914]/15 to-[#6a46f0]/20 blur-3xl sm:block"
                  />

                  <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#09090d] p-2.5 shadow-[0_30px_90px_rgba(0,0,0,0.9)] ring-1 ring-white/5 sm:p-3">
                    <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
                      <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        poster={`${BASE_PATH}/orbitaplay/app-demo.jpg`}
                        className="h-full w-full object-cover"
                      >
                        <source src={`${BASE_PATH}/orbitaplay/app-demo.mp4`} type="video/mp4" />
                      </video>
                    </div>
                  </div>

                  <div className="mx-auto h-2 w-40 rounded-b-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    {tvPlatforms.map((platform) => (
                      <span
                        key={platform}
                        className="rounded-full border border-white/15 bg-white/[0.06] px-5 py-2 text-xs font-medium text-neutral-300 backdrop-blur-md sm:text-sm"
                      >
                        {platform}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* Outros Aplicativos Compatíveis (Full-Bleed 16:9 Cards) */}
          <div className="mt-20 border-t border-white/10 pt-14">
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 text-xs font-semibold text-neutral-200 backdrop-blur-md">
                  <Tv className="h-3.5 w-3.5 text-[#e50914]" />
                  <span>Outros Aplicativos</span>
                </div>
                <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
                  Também compatível com outros aplicativos.
                </h3>
                <p className="mt-2 max-w-2xl text-sm text-neutral-400 sm:text-base">
                  Além do Orbitaplay, seu acesso funciona nos principais players para Smart TV e TV
                  Box. Clique em qualquer app para ver mais detalhes.
                </p>
              </div>

              <div className="hidden items-center gap-2 md:flex">
                <button
                  type="button"
                  onClick={() => scrollAppsRail("left")}
                  aria-label="Aplicativo anterior"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/[0.1] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-xl transition-all duration-200 hover:border-white/40 hover:bg-white/[0.2] active:scale-95"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollAppsRail("right")}
                  aria-label="Próximo aplicativo"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/[0.1] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-xl transition-all duration-200 hover:border-white/40 hover:bg-white/[0.2] active:scale-95"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div
              ref={appsRailRef}
              className="flex gap-5 overflow-x-auto pt-2 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {partnerApps.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => openAppModal(app)}
                  className="group relative aspect-video w-[270px] shrink-0 cursor-pointer overflow-hidden rounded-2xl text-left transition-all duration-300 hover:z-10 hover:scale-[1.03] sm:w-[370px] lg:w-[440px]"
                >
                  <img
                    src={app.image}
                    alt={app.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/25 to-transparent" />

                  {app.screenshots.length > 1 && (
                    <span className="pointer-events-none absolute top-3.5 right-3.5 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-1 text-[11px] font-semibold text-neutral-200 backdrop-blur-md">
                      <Layers className="h-3 w-3 text-[#e50914]" />
                      {app.screenshots.length} telas
                    </span>
                  )}

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5">
                    <p className="text-lg font-extrabold text-white sm:text-xl">{app.name}</p>
                    <span className="mt-1.5 inline-block rounded-full border border-white/15 bg-black/70 px-3 py-1 text-xs font-medium text-neutral-200 backdrop-blur-md">
                      {app.devices}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partner App Details Modal */}
      <AnimatePresence>
        {selectedApp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedApp(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-[#0e0e13] shadow-[0_30px_90px_rgba(0,0,0,0.95)]"
            >
              <button
                type="button"
                onClick={() => setSelectedApp(null)}
                aria-label="Fechar"
                className="absolute top-4 right-4 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/70 text-white backdrop-blur-md transition hover:bg-black"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-video w-full bg-black">
                <img
                  src={selectedApp.screenshots[screenshotIndex] ?? selectedApp.image}
                  alt={`${selectedApp.name} tela ${screenshotIndex + 1}`}
                  className="h-full w-full object-cover"
                />

                {selectedApp.screenshots.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setScreenshotIndex(
                          (prev) =>
                            (prev - 1 + selectedApp.screenshots.length) %
                            selectedApp.screenshots.length
                        )
                      }
                      aria-label="Tela anterior"
                      className="absolute top-1/2 left-3 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/70 text-white backdrop-blur-md transition hover:bg-black"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setScreenshotIndex((prev) => (prev + 1) % selectedApp.screenshots.length)
                      }
                      aria-label="Próxima tela"
                      className="absolute top-1/2 right-3 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/70 text-white backdrop-blur-md transition hover:bg-black"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>

                    <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
                      {selectedApp.screenshots.map((shot, idx) => (
                        <button
                          key={shot}
                          type="button"
                          onClick={() => setScreenshotIndex(idx)}
                          aria-label={`Ver captura ${idx + 1}`}
                          className={`h-1.5 cursor-pointer rounded-full transition-all ${
                            idx === screenshotIndex
                              ? "w-6 bg-[#e50914]"
                              : "w-1.5 bg-white/45 hover:bg-white/80"
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h4 className="text-2xl font-extrabold text-white">{selectedApp.name}</h4>
                  <span className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 text-xs font-medium text-neutral-200">
                    {selectedApp.devices}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
                  {selectedApp.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Apple / Netflix Style Animated Reviews Section (right after Como funciona) */}
      <ReviewsSection />
    </>
  );
}
