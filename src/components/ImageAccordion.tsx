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
    tag: "4K HDR",
    description:
      "Temporadas completas de suspense, ficção científica e drama com áudio dublado ou legendado.",
    imageUrl:
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    title: "Esportes ao Vivo",
    tag: "AO VIVO",
    description:
      "Futebol nacional e europeu, lutas, basquete e automobilismo em tempo real sem travamentos.",
    imageUrl:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    title: "Cinema em Casa",
    tag: "LANÇAMENTOS",
    description:
      "Grandes sucessos de bilheteria e canais dedicados de filmes com som envolvente.",
    imageUrl:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    title: "Documentários",
    tag: "ULTRA HD",
    description:
      "Produções premiadas sobre ciência, tecnologia, natureza e grandes histórias reais.",
    imageUrl:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 5,
    title: "Infantil & Família",
    tag: "KIDS",
    description:
      "Desenhos, animações e controle parental para a diversão segura de toda a família.",
    imageUrl:
      "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1200&q=80",
  },
];

export function ImageAccordion() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="flex h-[400px] w-full flex-col gap-2.5 md:h-[440px] md:flex-row">
      {accordionItems.map((item, index) => {
        const isActive = index === activeIndex;
        return (
          <button
            key={item.id}
            type="button"
            onMouseEnter={() => setActiveIndex(index)}
            onClick={() => setActiveIndex(index)}
            className={`group relative overflow-hidden rounded-xl border text-left transition-all duration-700 ease-out focus:outline-none ${
              isActive
                ? "flex-[4] border-white/25"
                : "flex-[1] border-white/10 opacity-75 hover:opacity-100"
            }`}
          >
            <img
              src={item.imageUrl}
              alt={item.title}
              className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ${
                isActive ? "scale-105" : "scale-100"
              }`}
            />

            <div
              className={`absolute inset-0 transition-opacity duration-500 ${
                isActive
                  ? "bg-gradient-to-t from-black via-black/45 to-transparent"
                  : "bg-black/65"
              }`}
            />

            {!isActive && (
              <div className="absolute inset-0 hidden items-center justify-center p-4 md:flex">
                <span className="-rotate-90 whitespace-nowrap text-xs font-bold tracking-[0.2em] text-white/90 uppercase">
                  {item.title}
                </span>
              </div>
            )}

            {!isActive && (
              <div className="absolute inset-0 flex items-center justify-between px-5 md:hidden">
                <span className="text-sm font-bold text-white">{item.title}</span>
                <span className="text-[11px] font-bold text-[#e50914]">{item.tag}</span>
              </div>
            )}

            <div
              className={`absolute inset-x-0 bottom-0 p-6 transition-all duration-500 sm:p-8 ${
                isActive
                  ? "translate-y-0 opacity-100"
                  : "pointer-events-none translate-y-6 opacity-0"
              }`}
            >
              <span className="inline-flex items-center gap-1.5 rounded bg-[#e50914] px-2.5 py-0.5 text-[11px] font-extrabold tracking-wider text-white uppercase">
                <Play className="h-2.5 w-2.5 fill-current" />
                {item.tag}
              </span>
              <h3 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
                {item.title}
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-neutral-300">
                {item.description}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
