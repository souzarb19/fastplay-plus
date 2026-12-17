"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, VolumeX } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { scrollToSection } from "./Navbar";

interface MediaItem {
  id: string;
  title: string;
  meta: string;
  badge?: string;
  quality: string;
  image: string;
  logo?: string;
  previewVideo: string;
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
      image: "https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg",
      previewVideo: "https://assets.mixkit.co/videos/45676/45676-720.mp4",
    },
    {
      id: "stranger-things",
      title: "Stranger Things",
      meta: "Série · Suspense / Sci-Fi",
      badge: "TOP 2",
      quality: "4K HDR",
      image: "https://image.tmdb.org/t/p/original/56v2KjBlU4XaOv9rVYEQypROD7P.jpg",
      previewVideo: "https://assets.mixkit.co/videos/31029/31029-720.mp4",
    },
    {
      id: "deadpool-wolverine",
      title: "Deadpool & Wolverine",
      meta: "2024 · Ação / Comédia",
      badge: "NOVO",
      quality: "4K",
      image: "https://image.tmdb.org/t/p/original/yDHYTfA3R0jFYba16jBB1ef8oIt.jpg",
      previewVideo: "https://assets.mixkit.co/videos/48288/48288-720.mp4",
    },
    {
      id: "the-last-of-us",
      title: "The Last of Us",
      meta: "Série · Drama / Ação",
      quality: "4K HDR",
      image: "https://image.tmdb.org/t/p/original/uDgy6hyPd82kOHh6I95FLtLnj6p.jpg",
      previewVideo: "https://assets.mixkit.co/videos/19630/19630-720.mp4",
    },
    {
      id: "oppenheimer",
      title: "Oppenheimer",
      meta: "2023 · Drama / Suspense",
      quality: "4K",
      image: "https://image.tmdb.org/t/p/original/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg",
      previewVideo: "https://assets.mixkit.co/videos/38818/38818-720.mp4",
    },
    {
      id: "futebol-ao-vivo",
      title: "Brasileirão Série A",
      meta: "Futebol Brasileiro · Ao Vivo",
      badge: "AO VIVO",
      quality: "4K",
      image: "/fastplay-plus/sports/brasileirao.jpg",
      logo: "/fastplay-plus/sports/logo-brasileirao.png",
      previewVideo: "https://assets.mixkit.co/videos/9585/9585-720.mp4",
    },
  ],
  Filmes: [
    {
      id: "f-dune",
      title: "Duna: Parte Dois",
      meta: "2024 · Ficção Científica",
      badge: "TOP 1",
      quality: "4K",
      image: "https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg",
      previewVideo: "https://assets.mixkit.co/videos/45676/45676-720.mp4",
    },
    {
      id: "f-batman",
      title: "Batman",
      meta: "2022 · Ação / Crime",
      quality: "4K HDR",
      image: "https://image.tmdb.org/t/p/original/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg",
      previewVideo: "https://assets.mixkit.co/videos/35540/35540-720.mp4",
    },
    {
      id: "f-interstellar",
      title: "Interestelar",
      meta: "Clássico · Sci-Fi",
      quality: "4K",
      image: "https://image.tmdb.org/t/p/original/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
      previewVideo: "https://assets.mixkit.co/videos/14185/14185-720.mp4",
    },
    {
      id: "f-topgun",
      title: "Top Gun: Maverick",
      meta: "Ação · Aventura",
      quality: "4K HDR",
      image: "https://image.tmdb.org/t/p/original/odJ4hx6g6vBt4lBWKFD1tI8WS4x.jpg",
      previewVideo: "https://assets.mixkit.co/videos/48288/48288-720.mp4",
    },
    {
      id: "f-johnwick",
      title: "John Wick 4",
      meta: "Ação · Suspense",
      quality: "4K",
      image: "https://image.tmdb.org/t/p/original/7I6VUdPj6tQECNHdviJkUHD2u89.jpg",
      previewVideo: "https://assets.mixkit.co/videos/31029/31029-720.mp4",
    },
    {
      id: "f-spiderverse",
      title: "Homem-Aranha: Aranhaverso",
      meta: "Animação · Ação",
      quality: "4K HDR",
      image: "https://image.tmdb.org/t/p/original/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg",
      previewVideo: "https://assets.mixkit.co/videos/19630/19630-720.mp4",
    },
  ],
  Séries: [
    {
      id: "s-stranger",
      title: "Stranger Things",
      meta: "Suspense · Ficção",
      badge: "TOP 1",
      quality: "4K HDR",
      image: "https://image.tmdb.org/t/p/original/56v2KjBlU4XaOv9rVYEQypROD7P.jpg",
      previewVideo: "https://assets.mixkit.co/videos/31029/31029-720.mp4",
    },
    {
      id: "s-tlou",
      title: "The Last of Us",
      meta: "Drama · Sobrevivência",
      quality: "4K HDR",
      image: "https://image.tmdb.org/t/p/original/uDgy6hyPd82kOHh6I95FLtLnj6p.jpg",
      previewVideo: "https://assets.mixkit.co/videos/19630/19630-720.mp4",
    },
    {
      id: "s-breakingbad",
      title: "Breaking Bad",
      meta: "Drama · Crime",
      quality: "4K",
      image: "https://image.tmdb.org/t/p/original/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg",
      previewVideo: "https://assets.mixkit.co/videos/35540/35540-720.mp4",
    },
    {
      id: "s-squidgame",
      title: "Round 6",
      meta: "Suspense · Drama",
      badge: "EM ALTA",
      quality: "4K HDR",
      image: "https://image.tmdb.org/t/p/original/qw3J9cNeLioOLoR68WX7z79aCdK.jpg",
      previewVideo: "https://assets.mixkit.co/videos/38818/38818-720.mp4",
    },
    {
      id: "s-hotd",
      title: "A Casa do Dragão",
      meta: "Fantasia · Épico",
      quality: "4K HDR",
      image: "https://image.tmdb.org/t/p/original/etj8E2o0Bud0HkONVQPjyCkIvpv.jpg",
      previewVideo: "https://assets.mixkit.co/videos/45676/45676-720.mp4",
    },
    {
      id: "s-theboys",
      title: "The Boys",
      meta: "Ação · Super-heróis",
      quality: "4K",
      image: "https://image.tmdb.org/t/p/original/mGVrXeIjyecj6TKmwPVpHlscEmw.jpg",
      previewVideo: "https://assets.mixkit.co/videos/48288/48288-720.mp4",
    },
  ],
  "Esportes ao Vivo": [
    {
      id: "e-brasileirao",
      title: "Brasileirão Série A",
      meta: "Futebol Brasileiro · Ao Vivo",
      badge: "AO VIVO",
      quality: "4K",
      image: "/fastplay-plus/sports/brasileirao.jpg",
      logo: "/fastplay-plus/sports/logo-brasileirao.png",
      previewVideo: "https://assets.mixkit.co/videos/9585/9585-720.mp4",
    },
    {
      id: "e-premier-league",
      title: "Premier League",
      meta: "Campeonato Inglês · Ao Vivo",
      badge: "AO VIVO",
      quality: "4K HDR",
      image: "/fastplay-plus/sports/premier-league.jpg",
      logo: "/fastplay-plus/sports/logo-premier.png",
      previewVideo: "https://assets.mixkit.co/videos/9585/9585-720.mp4",
    },
    {
      id: "e-f1",
      title: "Fórmula 1",
      meta: "Grande Prêmio · Ao Vivo",
      badge: "AO VIVO",
      quality: "4K HDR",
      image: "/fastplay-plus/sports/f1.jpg",
      logo: "/fastplay-plus/sports/logo-f1.png",
      previewVideo: "https://assets.mixkit.co/videos/35540/35540-720.mp4",
    },
    {
      id: "e-nba",
      title: "NBA",
      meta: "Basquete · Temporada Regular",
      badge: "AO VIVO",
      quality: "4K",
      image: "/fastplay-plus/sports/nba.jpg",
      logo: "/fastplay-plus/sports/logo-nba.png",
      previewVideo: "https://assets.mixkit.co/videos/9585/9585-720.mp4",
    },
    {
      id: "e-grand-slam",
      title: "Grand Slam",
      meta: "Tênis Internacional · Ao Vivo",
      badge: "AO VIVO",
      quality: "FULL HD",
      image: "/fastplay-plus/sports/grand-slam.jpg",
      previewVideo: "https://assets.mixkit.co/videos/9585/9585-720.mp4",
    },
    {
      id: "e-champions",
      title: "Champions League",
      meta: "Liga dos Campeões · Ao Vivo",
      badge: "AO VIVO",
      quality: "4K HDR",
      image: "/fastplay-plus/sports/champions-league.jpg",
      logo: "/fastplay-plus/sports/logo-champions.png",
      previewVideo: "https://assets.mixkit.co/videos/9585/9585-720.mp4",
    },
  ],
  "4K HDR": [
    {
      id: "u-interstellar",
      title: "Interestelar",
      meta: "Ficção Científica · 4K",
      badge: "4K HDR",
      quality: "4K",
      image: "https://image.tmdb.org/t/p/original/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
      previewVideo: "https://assets.mixkit.co/videos/14185/14185-720.mp4",
    },
    {
      id: "u-oppenheimer",
      title: "Oppenheimer",
      meta: "IMAX · Drama",
      badge: "4K HDR",
      quality: "4K",
      image: "https://image.tmdb.org/t/p/original/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg",
      previewVideo: "https://assets.mixkit.co/videos/38818/38818-720.mp4",
    },
    {
      id: "u-got",
      title: "Game of Thrones",
      meta: "Fantasia · Completa",
      quality: "4K HDR",
      image: "https://image.tmdb.org/t/p/original/2OMB0ynKlyIenMJWI2Dy9IWT4c.jpg",
      previewVideo: "https://assets.mixkit.co/videos/45676/45676-720.mp4",
    },
    {
      id: "u-topgun",
      title: "Top Gun: Maverick",
      meta: "Ação · Dolby Atmos",
      quality: "4K HDR",
      image: "https://image.tmdb.org/t/p/original/odJ4hx6g6vBt4lBWKFD1tI8WS4x.jpg",
      previewVideo: "https://assets.mixkit.co/videos/48288/48288-720.mp4",
    },
    {
      id: "u-batman",
      title: "Batman",
      meta: "Suspense · 4K HDR",
      quality: "4K HDR",
      image: "https://image.tmdb.org/t/p/original/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg",
      previewVideo: "https://assets.mixkit.co/videos/35540/35540-720.mp4",
    },
    {
      id: "u-spiderverse",
      title: "Aranhaverso",
      meta: "Animação · 4K HDR",
      quality: "4K HDR",
      image: "https://image.tmdb.org/t/p/original/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg",
      previewVideo: "https://assets.mixkit.co/videos/18791/18791-720.mp4",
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
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const railRef = useRef<HTMLDivElement>(null);

  const activeItem = items[activeIndex] ?? items[0];

  // Auto-rotate hero background every 5 seconds (pauses while hovering any card)
  useEffect(() => {
    if (hoveredId !== null) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [hoveredId, items.length]);

  function handleCategoryChange(cat: CategoryKey) {
    setActiveCategory(cat);
    setActiveIndex(0);
    setHoveredId(null);
    railRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  }

  function scrollRail(direction: "left" | "right") {
    if (!railRef.current) return;
    const amount = direction === "left" ? -480 : 480;
    railRef.current.scrollBy({ left: amount, behavior: "smooth" });
  }

  return (
    <section className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden pt-20 pb-8">
      {/* Full-Bleed Auto-Rotating High-Contrast Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-black">
        <AnimatePresence mode="sync">
          <motion.img
            key={activeItem.image}
            src={activeItem.image}
            alt={activeItem.title}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 0.9, scale: 1.01 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="absolute inset-0 h-full w-full object-cover object-center contrast-[1.2] saturate-[1.2]"
          />
        </AnimatePresence>

        {/* Directional Cinema Gradients (strong left readability, vivid right showcase) */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-black/40" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(229,9,20,0.16),transparent_45%)]"
        />
      </div>

      {/* Main Hero Copy — Far Left Edge-Aligned, Clean & Compact */}
      <div className="relative z-10 w-full px-6 pt-4 pb-6 sm:px-10 lg:px-14">
        <div className="max-w-xl">
          <h1 className="text-3xl font-extrabold tracking-tight text-white drop-shadow-lg sm:text-5xl lg:text-[52px] lg:leading-[1.08]">
            Filmes, séries e TV ao vivo em um só lugar.
          </h1>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-neutral-200 drop-shadow sm:text-base lg:text-[17px]">
            Assista na Smart TV, celular ou computador com estabilidade real e ativação em 5
            minutos.
          </p>

          {/* Apple-Style Liquid Glass & Crisp Pill Buttons */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href="#planos"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("planos", "center");
              }}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold tracking-[-0.01em] text-black shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_10px_28px_rgba(0,0,0,0.45)] transition-all duration-200 hover:bg-white/90 active:scale-[0.98]"
            >
              <Play className="h-4 w-4 fill-current" />
              Começar a Assistir
            </a>
            <a
              href="#como-funciona"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("como-funciona", "center");
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/[0.12] px-7 py-3.5 text-[15px] font-semibold tracking-[-0.01em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_8px_24px_rgba(0,0,0,0.3)] backdrop-blur-xl transition-all duration-200 hover:border-white/40 hover:bg-white/[0.2] active:scale-[0.98]"
            >
              Como funciona
              <ChevronRight className="h-4 w-4 opacity-80" />
            </a>
          </div>

          {/* Active preview indicator + progress dots */}
          <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-neutral-200 drop-shadow">
            <div className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-[#e50914]" />
              <span>
                Em destaque: <strong className="text-white">{activeItem.title}</strong> ·{" "}
                {activeItem.meta}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Ver ${item.title}`}
                  className={`h-1.5 cursor-pointer rounded-full transition-all ${
                    idx === activeIndex
                      ? "w-6 bg-[#e50914]"
                      : "w-1.5 bg-white/35 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Netflix-Style Menu & Centered Hover-Play Cards */}
      <div className="relative z-10 mt-4 w-full px-6 sm:px-10 lg:px-14">
        {/* Category Tabs + Rail Controls */}
        <div className="mb-4 flex items-center justify-between gap-4 border-b border-white/15 pb-3">
          <div className="flex items-center gap-7 overflow-x-auto">
            {categories.map((cat) => {
              const isActive = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`relative shrink-0 cursor-pointer pb-1 text-sm font-bold transition sm:text-base ${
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

          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onClick={() => scrollRail("left")}
              aria-label="Anterior"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/[0.1] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-xl transition-all duration-200 hover:border-white/40 hover:bg-white/[0.2] active:scale-95"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail("right")}
              aria-label="Próximo"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/[0.1] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-xl transition-all duration-200 hover:border-white/40 hover:bg-white/[0.2] active:scale-95"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Large Showcase Cards Rail with Auto-Play Video on Hover */}
        <div
          ref={railRef}
          className="flex gap-5 overflow-x-auto pt-2 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, idx) => {
            const isSelected = idx === activeIndex;
            const isHovered = hoveredId === item.id;

            return (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                onMouseEnter={() => {
                  setActiveIndex(idx);
                  setHoveredId(item.id);
                }}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => {
                  setActiveIndex(idx);
                  setHoveredId(isHovered ? null : item.id);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    setActiveIndex(idx);
                    setHoveredId(item.id);
                  }
                }}
                className={`group relative aspect-video w-[290px] shrink-0 cursor-pointer overflow-hidden rounded-2xl text-left transition-all duration-300 hover:z-20 hover:scale-[1.04] sm:w-[340px] lg:w-[390px] ${
                  isSelected
                    ? "opacity-100 shadow-2xl shadow-black"
                    : "opacity-85 hover:opacity-100"
                }`}
              >
                {/* High-contrast Thumbnail Poster (w780 for instant card load; Hero uses native 4K original) */}
                <img
                  src={item.image.replace("/t/p/original/", "/t/p/w780/")}
                  alt={item.title}
                  className="h-full w-full object-cover contrast-[1.12] saturate-[1.12] transition-transform duration-500 group-hover:scale-105"
                />

                {/* Auto-Playing Hover Preview Video */}
                {isHovered && (
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster={item.image}
                    className="absolute inset-0 h-full w-full object-cover"
                  >
                    <source src={item.previewVideo} type="video/mp4" />
                  </video>
                )}

                {/* Bottom Gradient Inside Card */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent" />

                {/* Top Left Badge */}
                {item.badge && (
                  <span className="pointer-events-none absolute top-3.5 left-3.5 rounded bg-[#e50914] px-2.5 py-1 text-xs font-extrabold tracking-wide text-white uppercase shadow">
                    {item.badge}
                  </span>
                )}

                {/* Top Right Quality / Preview Indicator */}
                <div className="pointer-events-none absolute top-3.5 right-3.5 flex items-center gap-1.5">
                  {isHovered && (
                    <span className="inline-flex items-center gap-1 rounded bg-black/80 px-2.5 py-1 text-[11px] font-bold text-[#ff4d57] backdrop-blur-sm">
                      <VolumeX className="h-3.5 w-3.5" />
                      PRÉVIA
                    </span>
                  )}
                  <span className="rounded bg-black/80 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                    {item.quality}
                  </span>
                </div>

                {/* Title, Meta & Official League Logo Badge */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                  <div className="min-w-0">
                    <p className="truncate text-base font-extrabold text-white sm:text-lg">
                      {item.title}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-neutral-300 sm:text-sm">
                      {item.meta}
                    </p>
                  </div>
                  {item.logo && (
                    <div className="flex h-10 shrink-0 items-center justify-center rounded-lg bg-white/95 px-2.5 py-1.5 shadow-lg">
                      <img
                        src={item.logo}
                        alt={`Logo ${item.title}`}
                        className="h-full max-w-[68px] object-contain"
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
