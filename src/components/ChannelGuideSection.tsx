"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Film,
  Flame,
  Globe,
  Newspaper,
  Search,
  Sparkles,
  Trophy,
  Tv,
} from "lucide-react";
import { scrollToSection } from "./Navbar";

type ChannelCategory =
  | "Todos"
  | "Esportes"
  | "Filmes & Séries"
  | "Notícias"
  | "Infantil"
  | "Documentários";

interface Channel {
  id: string;
  name: string;
  quality: string;
  category: Exclude<ChannelCategory, "Todos">;
  program: string;
  progress: number;
  icon: typeof Tv;
}

const channels: Channel[] = [
  {
    id: "esporte-1",
    name: "ESPORTE 1",
    quality: "4K",
    category: "Esportes",
    program: "Final do Campeonato — Ao Vivo",
    progress: 68,
    icon: Trophy,
  },
  {
    id: "cine-max",
    name: "CINE MAX",
    quality: "HDR",
    category: "Filmes & Séries",
    program: "Sessão 4K: Ficção Científica",
    progress: 42,
    icon: Film,
  },
  {
    id: "news-24h",
    name: "NEWS 24H",
    quality: "FULL HD",
    category: "Notícias",
    program: "Jornal da Noite — Ao Vivo",
    progress: 75,
    icon: Newspaper,
  },
  {
    id: "futebol-hd",
    name: "FUTEBOL HD",
    quality: "4K",
    category: "Esportes",
    program: "Copa Nacional — Pré-Jogo",
    progress: 55,
    icon: Trophy,
  },
  {
    id: "kids-play",
    name: "KIDS PLAY",
    quality: "FULL HD",
    category: "Infantil",
    program: "Aventuras no Espaço",
    progress: 34,
    icon: Sparkles,
  },
  {
    id: "doc-world",
    name: "DOC WORLD",
    quality: "4K",
    category: "Documentários",
    program: "Planeta Selvagem 4K",
    progress: 82,
    icon: Globe,
  },
  {
    id: "series-plus",
    name: "SERIES+",
    quality: "4K HDR",
    category: "Filmes & Séries",
    program: "Maratona: Mistério S02",
    progress: 61,
    icon: Tv,
  },
  {
    id: "arena-lutas",
    name: "ARENA LUTAS",
    quality: "4K",
    category: "Esportes",
    program: "Main Event: Pesos Pesados",
    progress: 88,
    icon: Flame,
  },
];

const categories: ChannelCategory[] = [
  "Todos",
  "Esportes",
  "Filmes & Séries",
  "Notícias",
  "Infantil",
  "Documentários",
];

export function ChannelGuideSection() {
  const [selectedCategory, setSelectedCategory] = useState<ChannelCategory>("Todos");
  const [query, setQuery] = useState("");

  const filteredChannels = useMemo(() => {
    const q = query.trim().toLowerCase();
    return channels.filter((ch) => {
      const matchesCategory =
        selectedCategory === "Todos" || ch.category === selectedCategory;
      const matchesQuery =
        !q ||
        ch.name.toLowerCase().includes(q) ||
        ch.program.toLowerCase().includes(q) ||
        ch.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <section id="grade" className="border-t border-white/10 py-24 sm:py-32">
      <div className="w-full px-6 sm:px-10 lg:px-14">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-semibold text-neutral-200 backdrop-blur-md">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#e50914]" />
            <span>Grade Oficial · 4K & Full HD</span>
          </div>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Encontre seus canais favoritos.
          </h2>
        </motion.div>

        {/* Search Bar + Category Filter Pills */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-neutral-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar canal, esporte ou categoria..."
              className="w-full rounded-full border border-white/15 bg-white/[0.05] py-3 pr-4 pl-11 text-sm text-white placeholder-neutral-500 backdrop-blur-xl outline-none transition focus:border-white/35 focus:bg-white/[0.08]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                    active
                      ? "bg-white text-black shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]"
                      : "border border-white/15 bg-white/[0.05] text-neutral-300 backdrop-blur-md hover:border-white/30 hover:bg-white/[0.12] hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Channel Cards Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredChannels.map((ch, idx) => (
            <motion.div
              key={ch.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
              whileHover={{ y: -5 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-b from-white/[0.07] to-white/[0.02] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl transition-colors duration-300 hover:border-white/30"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-black/55 px-3 py-2">
                  <ch.icon className="h-4 w-4 text-neutral-200" />
                  <div className="leading-tight">
                    <p className="text-xs font-extrabold tracking-wide text-white">{ch.name}</p>
                    <p className="text-[10px] font-semibold text-neutral-400">{ch.quality}</p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e50914] px-2.5 py-1 text-[10px] font-extrabold tracking-wider text-white uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  AO VIVO
                </span>
              </div>

              <div className="mt-7">
                <p className="truncate text-sm font-semibold text-neutral-100">{ch.program}</p>
                <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#e50914] to-[#ff4d57]"
                    style={{ width: `${ch.progress}%` }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredChannels.length === 0 && (
          <p className="mt-10 text-center text-sm text-neutral-400">
            Nenhum canal encontrado para &ldquo;{query}&rdquo;. Tente buscar por Esportes, Filmes ou
            4K.
          </p>
        )}

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <a
            href="#planos"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("planos", "center");
            }}
            className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/[0.1] px-7 py-3.5 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-xl transition-all duration-200 hover:border-white/40 hover:bg-white/[0.18] active:scale-[0.98]"
          >
            Ver todos os planos com esses canais
          </a>
        </div>
      </div>
    </section>
  );
}
