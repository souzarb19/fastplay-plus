"use client";

import { useState } from "react";
import { ChevronRight, Play } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

interface MediaItem {
  id: string;
  title: string;
  meta: string;
  badge?: string;
  quality: string;
  image: string;
}

type CategoryKey = "Em Alta" | "Filmes" | "Séries" | "Esportes ao Vivo" | "4K HDR";

const catalogByCategory: Record<CategoryKey, MediaItem[]> = {
  "Em Alta": [
    {
      id: "dune-2",
      title: "Duna: Parte Dois",
      meta: "2024 · Ficção Científica",
      badge: "TOP 1",
      quality: "4K",
      image: "https://image.tmdb.org/t/p/w1280/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg",
    },
    {
      id: "stranger-things",
      title: "Stranger Things",
      meta: "Série · Suspense / Sci-Fi",
      badge: "TOP 2",
      quality: "4K HDR",
      image: "https://static.tvmaze.com/uploads/images/original_untouched/70/175852.jpg",
    },
    {
      id: "deadpool-wolverine",
      title: "Deadpool & Wolverine",
      meta: "2024 · Ação / Comédia",
      badge: "NOVO",
      quality: "4K",
      image: "https://image.tmdb.org/t/p/w1280/yDHYTfA3R0jFYba16jBB1ef8oIt.jpg",
    },
    {
      id: "the-last-of-us",
      title: "The Last of Us",
      meta: "Série · Drama / Ação",
      quality: "4K HDR",
      image: "https://static.tvmaze.com/uploads/images/original_untouched/429/1072778.jpg",
    },
    {
      id: "oppenheimer",
      title: "Oppenheimer",
      meta: "2023 · Drama / Suspense",
      quality: "4K",
      image: "https://image.tmdb.org/t/p/w1280/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg",
    },
    {
      id: "futebol-ao-vivo",
      title: "Futebol ao Vivo",
      meta: "Brasileirão & Champions",
      badge: "AO VIVO",
      quality: "4K",
      image:
        "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1280&q=80",
    },
  ],
  Filmes: [
    {
      id: "f-dune",
      title: "Duna: Parte Dois",
      meta: "2024 · Ficção Científica",
      badge: "TOP 1",
      quality: "4K",
      image: "https://image.tmdb.org/t/p/w1280/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg",
    },
    {
      id: "f-batman",
      title: "Batman",
      meta: "2022 · Ação / Crime",
      quality: "4K HDR",
      image: "https://image.tmdb.org/t/p/w1280/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg",
    },
    {
      id: "f-interstellar",
      title: "Interestelar",
      meta: "Clássico · Sci-Fi",
      quality: "4K",
      image: "https://image.tmdb.org/t/p/w1280/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
    },
    {
      id: "f-topgun",
      title: "Top Gun: Maverick",
      meta: "Ação · Aventura",
      quality: "4K HDR",
      image: "https://image.tmdb.org/t/p/w1280/odJ4hx6g6vBt4lBWKFD1tI8WS4x.jpg",
    },
    {
      id: "f-johnwick",
      title: "John Wick 4",
      meta: "Ação · Suspense",
      quality: "4K",
      image: "https://image.tmdb.org/t/p/w1280/7I6VUdPj6tQECNHdviJkUHD2u89.jpg",
    },
    {
      id: "f-spiderverse",
      title: "Homem-Aranha: Aranhaverso",
      meta: "Animação · Ação",
      quality: "4K HDR",
      image: "https://image.tmdb.org/t/p/w1280/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg",
    },
  ],
  Séries: [
    {
      id: "s-stranger",
      title: "Stranger Things",
      meta: "Suspense · Ficção",
      badge: "TOP 1",
      quality: "4K HDR",
      image: "https://static.tvmaze.com/uploads/images/original_untouched/70/175852.jpg",
    },
    {
      id: "s-tlou",
      title: "The Last of Us",
      meta: "Drama · Sobrevivência",
      quality: "4K HDR",
      image: "https://static.tvmaze.com/uploads/images/original_untouched/429/1072778.jpg",
    },
    {
      id: "s-breakingbad",
      title: "Breaking Bad",
      meta: "Drama · Crime",
      quality: "4K",
      image: "https://static.tvmaze.com/uploads/images/original_untouched/219/547904.jpg",
    },
    {
      id: "s-squidgame",
      title: "Round 6",
      meta: "Suspense · Drama",
      badge: "EM ALTA",
      quality: "4K HDR",
      image: "https://static.tvmaze.com/uploads/images/original_untouched/352/881314.jpg",
    },
    {
      id: "s-hotd",
      title: "A Casa do Dragão",
      meta: "Fantasia · Épico",
      quality: "4K HDR",
      image: "https://static.tvmaze.com/uploads/images/original_untouched/218/547436.jpg",
    },
    {
      id: "s-theboys",
      title: "The Boys",
      meta: "Ação · Super-heróis",
      quality: "4K",
      image: "https://static.tvmaze.com/uploads/images/original_untouched/206/515805.jpg",
    },
  ],
  "Esportes ao Vivo": [
    {
      id: "e-futebol",
      title: "Futebol ao Vivo",
      meta: "Campeonatos Nacionais",
      badge: "AO VIVO",
      quality: "4K",
      image:
        "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1280&q=80",
    },
    {
      id: "e-lutas",
      title: "Noite de Lutas",
      meta: "MMA & Boxe Internacional",
      badge: "AO VIVO",
      quality: "FULL HD",
      image:
        "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=1280&q=80",
    },
    {
      id: "e-basquete",
      title: "Basquete Pro",
      meta: "Temporada Regular",
      badge: "AO VIVO",
      quality: "4K",
      image:
        "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1280&q=80",
    },
    {
      id: "e-corrida",
      title: "Velocidade & GP",
      meta: "Automobilismo Mundial",
      badge: "AO VIVO",
      quality: "4K",
      image:
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1280&q=80",
    },
    {
      id: "e-tenis",
      title: "Grand Slam",
      meta: "Tênis Internacional",
      quality: "FULL HD",
      image:
        "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=1280&q=80",
    },
    {
      id: "e-estadio",
      title: "Liga Europeia",
      meta: "Jogos Exclusivos",
      badge: "AO VIVO",
      quality: "4K",
      image:
        "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1280&q=80",
    },
  ],
  "4K HDR": [
    {
      id: "u-interstellar",
      title: "Interestelar",
      meta: "Ficção Científica · 4K",
      badge: "4K HDR",
      quality: "4K",
      image: "https://image.tmdb.org/t/p/w1280/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
    },
    {
      id: "u-oppenheimer",
      title: "Oppenheimer",
      meta: "IMAX · Drama",
      badge: "4K HDR",
      quality: "4K",
      image: "https://image.tmdb.org/t/p/w1280/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg",
    },
    {
      id: "u-got",
      title: "Game of Thrones",
      meta: "Fantasia · Completa",
      quality: "4K HDR",
      image: "https://static.tvmaze.com/uploads/images/original_untouched/213/533549.jpg",
    },
    {
      id: "u-topgun",
      title: "Top Gun: Maverick",
      meta: "Ação · Dolby Atmos",
      quality: "4K HDR",
      image: "https://image.tmdb.org/t/p/w1280/odJ4hx6g6vBt4lBWKFD1tI8WS4x.jpg",
    },
    {
      id: "u-batman",
      title: "Batman",
      meta: "Suspense · 4K HDR",
      quality: "4K HDR",
      image: "https://image.tmdb.org/t/p/w1280/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg",
    },
    {
      id: "u-spiderverse",
      title: "Aranhaverso",
      meta: "Animação · 4K HDR",
      quality: "4K HDR",
      image: "https://image.tmdb.org/t/p/w1280/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg",
    },
  ],
};

const categories: CategoryKey[] = [
  "Em Alta",
  "Filmes",
  "Séries",
  "Esportes ao Vivo",
  "4K HDR",
];

export function NetflixHero() {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("Em Alta");
  const items = catalogByCategory[activeCategory];
  const [activeItem, setActiveItem] = useState<MediaItem>(items[0]);

  function handleCategoryChange(cat: CategoryKey) {
    setActiveCategory(cat);
    setActiveItem(catalogByCategory[cat][0]);
  }

  return (
    <section className="relative flex min-h-[92vh] flex-col justify-between overflow-hidden pt-28 pb-12">
      {/* Dynamic Backdrop Image with Rich Cinema Gradient */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-black">
        <AnimatePresence mode="sync">
          <motion.img
            key={activeItem.image}
            src={activeItem.image}
            alt={activeItem.title}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 0.58, scale: 1.02 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </AnimatePresence>

        {/* Multi-layer Cinema Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/70" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(229,9,20,0.14),transparent_55%)]"
        />
      </div>

      {/* Main Hero Copy & Sleek Buttons */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-6xl px-6 py-8">
        <div className="max-w-2xl">
          <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-bold tracking-wider uppercase">
            <span className="rounded bg-[#e50914] px-2.5 py-0.5 text-white">AO VIVO</span>
            <span className="rounded border border-white/25 bg-black/50 px-2.5 py-0.5 text-neutral-200 backdrop-blur-sm">
              4K HDR
            </span>
            <span className="text-neutral-300">100% Legalizado · Sem Fidelidade</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white drop-shadow-md sm:text-6xl sm:leading-[1.06]">
            Filmes, séries e TV ao vivo em um só lugar.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg">
            Assista na Smart TV, celular ou computador com estabilidade real e ativação em 5
            minutos.
          </p>

          {/* Updated Sleek Streaming Buttons */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#planos"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-black shadow-xl shadow-black/40 transition hover:scale-[1.02] hover:bg-neutral-200 sm:text-base"
            >
              <Play className="h-4 w-4 fill-current" />
              Começar a Assistir
            </a>
            <a
              href="#como-funciona"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-white/40 hover:bg-white/20 sm:text-base"
            >
              Como funciona
              <ChevronRight className="h-4 w-4" />
            </a>
          </div>

          {/* Active preview indicator */}
          <div className="mt-6 flex items-center gap-2 text-xs text-neutral-400">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#e50914]" />
            <span>
              Em destaque: <strong className="text-neutral-200">{activeItem.title}</strong> ·{" "}
              {activeItem.meta}
            </span>
          </div>
        </div>
      </div>

      {/* Netflix-Style Category Menu & Real Movies/Series Strip */}
      <div className="relative z-10 mx-auto mt-6 w-full max-w-6xl px-6">
        {/* Category Tabs */}
        <div className="mb-4 flex items-center gap-6 overflow-x-auto border-b border-white/10 pb-3">
          {categories.map((cat) => {
            const isActive = cat === activeCategory;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`relative shrink-0 cursor-pointer pb-1 text-sm font-semibold transition ${
                  isActive ? "text-white" : "text-neutral-400 hover:text-neutral-200"
                }`}
              >
                {cat}
                {isActive && (
                  <motion.span
                    layoutId="hero-tab-underline"
                    className="absolute right-0 -bottom-[13px] left-0 h-0.5 bg-[#e50914]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Real Movie & Series Thumbnails with Smooth Hover Zoom */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {items.map((item) => {
            const isSelected = activeItem.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setActiveItem(item)}
                onClick={() => setActiveItem(item)}
                className={`group relative aspect-video cursor-pointer overflow-hidden rounded-lg border text-left transition-all duration-300 hover:z-20 hover:scale-105 ${
                  isSelected
                    ? "border-white/90 shadow-lg shadow-black/70 ring-1 ring-[#e50914]/60"
                    : "border-white/10 opacity-85 hover:border-white/40 hover:opacity-100"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Subtle bottom gradient inside card */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                {/* Badge (TOP 1 / AO VIVO / NOVO) */}
                {item.badge && (
                  <span className="absolute top-2 left-2 rounded bg-[#e50914] px-1.5 py-0.5 text-[10px] font-extrabold tracking-wide text-white uppercase">
                    {item.badge}
                  </span>
                )}

                {/* Quality pill */}
                <span className="absolute top-2 right-2 rounded bg-black/70 px-1.5 py-0.5 text-[9px] font-bold text-neutral-200 backdrop-blur-sm">
                  {item.quality}
                </span>

                {/* Center Play icon on hover */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur-sm">
                    <Play className="h-3.5 w-3.5 fill-current" />
                  </span>
                </div>

                {/* Title */}
                <div className="absolute inset-x-0 bottom-0 p-2.5">
                  <p className="truncate text-xs font-bold text-white">{item.title}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
