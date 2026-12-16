"use client";

import { useState } from "react";
import { Play } from "lucide-react";

interface AccordionItem {
  id: number;
  title: string;
  tag: string;
  description: string;
  imageUrl: string;
}

const accordionItems: AccordionItem[] = [
  {
    id: 1,
    title: "Séries & Originais",
    tag: "Catálogo 4K",
    description:
      "Maratone temporadas completas de suspense, ficção científica e drama com áudio dublado ou legendado.",
    imageUrl:
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    title: "Esportes ao Vivo",
    tag: "Transmissão em Tempo Real",
    description:
      "Futebol nacional e europeu, lutas, basquete e automobilismo com baixa latência e zero travamentos.",
    imageUrl:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    title: "Cinema em Casa",
    tag: "Canais Dedicados",
    description:
      "Grandes sucessos de bilheteria, lançamentos e clássicos em alta definição com som envolvente.",
    imageUrl:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    title: "Documentários",
    tag: "Natureza & História",
    description:
      "Produções premiadas sobre ciência, tecnologia, mundo selvagem e grandes acontecimentos.",
    imageUrl:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 5,
    title: "Infantil & Família",
    tag: "Controle Parental",
    description:
      "Desenhos, animações e programação segura para a diversão das crianças a qualquer hora.",
    imageUrl:
      "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1200&q=80",
  },
];

export function ImageAccordion() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="flex h-[420px] w-full flex-col gap-3 md:h-[460px] md:flex-row">
      {accordionItems.map((item, index) => {
        const isActive = index === activeIndex;
        return (
          <button
            key={item.id}
            type="button"
            onMouseEnter={() => setActiveIndex(index)}
            onClick={() => setActiveIndex(index)}
            className={`group relative overflow-hidden rounded-3xl border text-left transition-all duration-700 ease-out focus:outline-none ${
              isActive
                ? "flex-[4] border-emerald-400/50 shadow-2xl shadow-emerald-500/10"
                : "flex-[1] border-white/10 opacity-80 hover:opacity-100"
            }`}
          >
            {/* Background Image */}
            <img
              src={item.imageUrl}
              alt={item.title}
              className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ${
                isActive ? "scale-105" : "scale-100"
              }`}
            />

            {/* Gradient Overlay */}
            <div
              className={`absolute inset-0 transition-opacity duration-500 ${
                isActive
                  ? "bg-gradient-to-t from-[#07090f] via-[#07090f]/50 to-transparent"
                  : "bg-[#07090f]/65"
              }`}
            />

            {/* Collapsed Vertical Label (Desktop) */}
            {!isActive && (
              <div className="absolute inset-0 hidden items-center justify-center p-4 md:flex">
                <span className="-rotate-90 whitespace-nowrap text-sm font-bold tracking-wider text-white/90 uppercase">
                  {item.title}
                </span>
              </div>
            )}

            {/* Collapsed Label (Mobile) */}
            {!isActive && (
              <div className="absolute inset-0 flex items-center justify-between px-5 md:hidden">
                <span className="text-sm font-bold text-white">{item.title}</span>
                <span className="text-xs font-medium text-emerald-400">{item.tag}</span>
              </div>
            )}

            {/* Expanded Content */}
            <div
              className={`absolute inset-x-0 bottom-0 p-6 transition-all duration-500 sm:p-8 ${
                isActive
                  ? "translate-y-0 opacity-100"
                  : "pointer-events-none translate-y-6 opacity-0"
              }`}
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300 backdrop-blur-sm">
                <Play className="h-3 w-3 fill-current" />
                {item.tag}
              </span>
              <h3 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
                {item.title}
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
                {item.description}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
