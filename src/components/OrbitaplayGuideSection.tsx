"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, MessageCircle, Search } from "lucide-react";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
const WHATSAPP_NUMBER = "5511956784759";

type DeviceTab =
  | "Samsung TV"
  | "LG webOS"
  | "Android TV"
  | "Fire TV Stick"
  | "Roku"
  | "Celular";

const guideByDevice: Record<
  DeviceTab,
  {
    storeName: string;
    step1Desc: string;
    step2Desc: string;
    step3Desc: string;
  }
> = {
  "Samsung TV": {
    storeName: "Samsung Apps",
    step1Desc: "Abra a loja Apps da Samsung no menu inicial e busque por Orbitaplay.",
    step2Desc: "Baixe e instale o aplicativo oficial Orbitaplay gratuitamente na sua TV.",
    step3Desc: "Insira o código FastPlay+ recebido no WhatsApp e assista em 4K.",
  },
  "LG webOS": {
    storeName: "LG Content Store",
    step1Desc: "Acesse a LG Content Store pelo controle remoto e procure por Orbitaplay.",
    step2Desc: "Clique em Instalar e aguarde poucos segundos até concluir o download.",
    step3Desc: "Abra o app, digite seu código FastPlay+ e aproveite todos os canais.",
  },
  "Android TV": {
    storeName: "Google Play Store",
    step1Desc: "Abra a Google Play Store na sua Android TV / Google TV e busque Orbitaplay.",
    step2Desc: "Instale o aplicativo oficial diretamente com um clique.",
    step3Desc: "Entre com seu código FastPlay+ e comece a assistir em segundos.",
  },
  "Fire TV Stick": {
    storeName: "Amazon Appstore",
    step1Desc: "Vá na lupa do seu Fire TV Stick ou Downloader e busque por Orbitaplay.",
    step2Desc: "Conclua a instalação rápida e abra o app na tela inicial.",
    step3Desc: "Digite o acesso FastPlay+ enviado no WhatsApp e dê o play.",
  },
  Roku: {
    storeName: "Roku Channel Store",
    step1Desc: "Abra a loja de canais da Roku em Streaming Channels e pesquise Orbitaplay.",
    step2Desc: "Selecione Adicionar Canal para instalar gratuitamente na sua TV.",
    step3Desc: "Ative com seu código FastPlay+ e assista em alta definição.",
  },
  Celular: {
    storeName: "App Store / Play Store",
    step1Desc: "Abra a Play Store (Android) ou App Store (iPhone) e busque Orbitaplay.",
    step2Desc: "Toque em Obter/Instalar para baixar o aplicativo oficial.",
    step3Desc: "Faça login com seu acesso FastPlay+ e assista de qualquer lugar.",
  },
};

const deviceTabs: DeviceTab[] = [
  "Samsung TV",
  "LG webOS",
  "Android TV",
  "Fire TV Stick",
  "Roku",
  "Celular",
];

export function OrbitaplayGuideSection() {
  const [activeDevice, setActiveDevice] = useState<DeviceTab>("Samsung TV");
  const guide = guideByDevice[activeDevice];

  const supportLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Olá! Preciso de ajuda para instalar o Orbitaplay no meu aparelho (${activeDevice}).`
  )}`;

  return (
    <section id="guia-instalacao" className="border-t border-white/10 py-16 sm:py-28 lg:py-32">
      <div className="w-full px-6 sm:px-10 lg:px-14">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-semibold text-neutral-200 backdrop-blur-md sm:text-sm">
            <img
              src={`${BASE_PATH}/orbitaplay/icon.png`}
              alt="Orbitaplay"
              className="h-4 w-4 rounded-sm"
            />
            <span>Guia Rápido · Orbitaplay</span>
          </div>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Configure na sua TV em 30 segundos.
          </h2>

          <p className="mt-3 text-base text-neutral-400 sm:text-lg">
            Instale em menos de 1 minuto no seu aparelho.
          </p>
        </motion.div>

        {/* Apple Segmented Device Selector Bar */}
        <div className="mt-8 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="inline-flex min-w-full items-center justify-between gap-1.5 rounded-full border border-white/15 bg-white/[0.05] p-1.5 backdrop-blur-xl sm:min-w-0">
            {deviceTabs.map((tab) => {
              const active = activeDevice === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveDevice(tab)}
                  className={`shrink-0 cursor-pointer rounded-full px-5 py-2.5 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                    active
                      ? "bg-white text-black shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]"
                      : "text-neutral-300 hover:bg-white/[0.08] hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Visual Tutorial Cards */}
        <motion.div
          key={activeDevice}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid gap-6 lg:grid-cols-3"
        >
          {/* Step 1 Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/12 bg-gradient-to-b from-white/[0.06] to-[#0a0a0e] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
            <div className="flex aspect-[16/10] flex-col justify-center rounded-2xl border border-white/10 bg-[#09090d] p-5">
              <p className="text-[10px] font-bold tracking-widest text-neutral-500 uppercase">
                {guide.storeName}
              </p>
              <div className="mt-3 flex items-center gap-2 rounded-xl border border-[#6a46f0]/60 bg-black/70 px-3.5 py-2.5 text-sm text-white shadow-[0_0_20px_rgba(106,70,240,0.2)]">
                <Search className="h-4 w-4 text-[#8c6dff]" />
                <span>Orbitaplay</span>
                <span className="h-4 w-0.5 animate-pulse bg-[#8c6dff]" />
              </div>
              <div className="mt-3 space-y-1.5 opacity-45">
                <div className="h-2.5 w-3/4 rounded bg-white/15" />
                <div className="h-2.5 w-1/2 rounded bg-white/10" />
              </div>
            </div>
            <div className="mt-6">
              <p className="text-base font-bold text-white">01 · Abra a loja de apps</p>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-400">{guide.step1Desc}</p>
            </div>
          </div>

          {/* Step 2 Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/12 bg-gradient-to-b from-white/[0.06] to-[#0a0a0e] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
            <div className="flex aspect-[16/10] flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#09090d] p-5">
              <div className="w-full max-w-[230px] rounded-2xl border border-white/15 bg-white/[0.05] p-4 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <img
                    src={`${BASE_PATH}/orbitaplay/icon.png`}
                    alt="Orbitaplay"
                    className="h-11 w-11 rounded-xl border border-white/15 bg-black p-1.5"
                  />
                  <div>
                    <p className="text-sm font-bold text-white">Orbitaplay</p>
                    <p className="text-[11px] text-neutral-400">★★★★★ · Grátis</p>
                  </div>
                </div>
                <div className="mt-4 rounded-full bg-white py-2 text-center text-xs font-bold text-black">
                  Instalar
                </div>
              </div>
            </div>
            <div className="mt-6">
              <p className="text-base font-bold text-white">02 · Instale o Orbitaplay</p>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-400">{guide.step2Desc}</p>
            </div>
          </div>

          {/* Step 3 Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/12 bg-gradient-to-b from-white/[0.06] to-[#0a0a0e] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
            <div className="flex aspect-[16/10] flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#09090d] p-5">
              <div className="rounded-xl border border-[#e50914]/50 bg-black/80 px-6 py-3 text-xl font-extrabold tracking-[0.2em] text-white shadow-[0_0_28px_rgba(229,9,20,0.25)]">
                FP-8429
              </div>
              <div className="mt-3.5 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Conectado em 4K
              </div>
            </div>
            <div className="mt-6">
              <p className="text-base font-bold text-white">03 · Digite seu código FastPlay+</p>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-400">{guide.step3Desc}</p>
            </div>
          </div>
        </motion.div>

        {/* Bottom Support Strip */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex flex-col items-center gap-3 rounded-2xl border border-white/12 bg-white/[0.04] px-6 py-4 backdrop-blur-xl sm:flex-row sm:rounded-full sm:gap-5">
            <span className="text-sm text-neutral-300">Precisa de ajuda na instalação?</span>
            <a
              href={supportLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-black transition hover:bg-neutral-200 sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" />
              Falar com Suporte no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
