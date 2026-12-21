"use client";

import { motion } from "framer-motion";
import { Laptop, Monitor, Smartphone, Tv } from "lucide-react";

const devices = [
  {
    icon: Tv,
    name: "Smart TVs",
    tag: "4K HDR Nativo",
    detail: "Samsung, LG webOS, Android TV, Google TV, Philips e Roku TV.",
  },
  {
    icon: Smartphone,
    name: "Celulares & Tablets",
    tag: "Android & iOS",
    detail: "Assista no iPhone, iPad, Android ou tablet de qualquer lugar.",
  },
  {
    icon: Monitor,
    name: "TV Box & Sticks",
    tag: "Plug & Play",
    detail: "Amazon Fire TV Stick, Apple TV 4K, Chromecast e Xiaomi Mi Box.",
  },
  {
    icon: Laptop,
    name: "Computadores",
    tag: "Web & App",
    detail: "Windows, Mac e notebooks direto no navegador ou aplicativo.",
  },
];

export function DevicesSection() {
  return (
    <section
      id="dispositivos"
      className="scroll-mt-24 border-t border-white/10 py-16 sm:py-28 lg:py-32"
    >
      <div className="w-full px-6 sm:px-10 lg:px-14">
        {/* Hero-Scale Left-Aligned Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-neutral-200 backdrop-blur-md sm:text-sm">
            <Tv className="h-4 w-4 text-[#e50914]" />
            <span>Compatibilidade total · Orbitaplay</span>
          </div>

          <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.04]">
            Assista em qualquer tela.
          </h2>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-400 sm:text-lg lg:text-xl">
            Sua assinatura FastPlay+ acompanha você na TV da sala, no quarto, no celular ou no
            computador.
          </p>
        </motion.div>

        {/* Large Animated Apple / Netflix Glass Device Cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {devices.map((device, idx) => (
            <motion.div
              key={device.name}
              initial={{ opacity: 0, y: 34, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-xl transition-colors duration-300 hover:border-white/30 sm:p-10"
            >
              {/* Subtle red ambient glow on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[#e50914]/0 blur-2xl transition-all duration-500 group-hover:bg-[#e50914]/25"
              />

              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#e50914]/35 bg-[#e50914]/15 text-[#e50914] shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_0_24px_rgba(229,9,20,0.2)] transition-all duration-300 group-hover:scale-110 group-hover:border-[#e50914]/65 group-hover:bg-[#e50914]/25 group-hover:text-[#ff3b45]">
                    <device.icon className="h-8 w-8" />
                  </div>
                  <span className="rounded-full border border-[#e50914]/25 bg-[#e50914]/10 px-3 py-1 text-xs font-semibold text-[#ff5c66]">
                    {device.tag}
                  </span>
                </div>

                <h3 className="mt-8 text-2xl font-extrabold tracking-tight text-[#e50914] transition-colors duration-300 group-hover:text-[#ff3b45]">
                  {device.name}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-neutral-300">
                  {device.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
