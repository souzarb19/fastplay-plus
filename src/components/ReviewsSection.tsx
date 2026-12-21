"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Star } from "lucide-react";

const reviews = [
  {
    name: "Rafael Mendes",
    initials: "RM",
    city: "São Paulo, SP",
    device: "Smart TV Samsung 4K",
    plan: "Plus 4K",
    quote:
      "Cancelei minha TV a cabo de quase R$ 200. A imagem no Orbitaplay é absurda de nítida e não travou nem na final do campeonato.",
  },
  {
    name: "Camila Ferreira",
    initials: "CF",
    city: "Belo Horizonte, MG",
    device: "Fire TV Stick + iPhone",
    plan: "Família Max",
    quote:
      "Ativação em menos de 5 minutos pelo WhatsApp. O suporte me ajudou a instalar na TV da sala e no celular das crianças.",
  },
  {
    name: "Diego Oliveira",
    initials: "DO",
    city: "Curitiba, PR",
    device: "Smart TV LG webOS",
    plan: "Plus 4K",
    quote:
      "Finalmente um serviço legalizado que funciona de verdade. Qualidade 4K real, interface limpa e vale cada centavo.",
  },
  {
    name: "Mariana Costa",
    initials: "MC",
    city: "Rio de Janeiro, RJ",
    device: "Apple TV 4K",
    plan: "Família Max",
    quote:
      "A fluidez lembra exatamente Apple TV+ e Netflix. Troco de canal em segundos e assisto séries sem nenhum engasgo.",
  },
];

export function ReviewsSection() {
  return (
    <section id="avaliacoes" className="border-t border-white/10 py-16 sm:py-28 lg:py-32">
      <div className="w-full px-6 sm:px-10 lg:px-14">
        {/* Left-Aligned Hero-Scale Header (Apple / Netflix Style) */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-neutral-200 backdrop-blur-md sm:text-sm">
              <Star className="h-4 w-4 fill-[#e50914] text-[#e50914]" />
              <span>4.9 / 5.0 · Avaliação dos assinantes</span>
            </div>

            <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.04]">
              Quem assina, não volta atrás.
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-400 sm:text-lg lg:text-xl">
              Experiência real de quem já trocou a TV tradicional pela estabilidade da FastPlay+.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="hidden items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-4 backdrop-blur-xl lg:flex"
          >
            <div className="flex gap-1 text-[#e50914]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-current" />
              ))}
            </div>
            <div className="border-l border-white/15 pl-3">
              <p className="text-lg font-extrabold text-white">99,4%</p>
              <p className="text-xs text-neutral-400">Satisfação comprovada</p>
            </div>
          </motion.div>
        </div>

        {/* Animated Apple / Netflix Glass Review Cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {reviews.map((review, idx) => (
            <motion.article
              key={review.name}
              initial={{ opacity: 0, y: 36, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-b from-white/[0.07] to-white/[0.02] p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-xl transition-colors duration-300 hover:border-white/30"
            >
              {/* Subtle Netflix crimson top-right ambient glow on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-[#e50914]/0 blur-2xl transition-all duration-500 group-hover:bg-[#e50914]/25"
              />

              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex gap-1 text-[#e50914]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <span className="rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[11px] font-semibold text-neutral-300">
                    {review.plan}
                  </span>
                </div>

                <p className="mt-6 text-base leading-relaxed font-medium text-neutral-100 sm:text-lg">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-8 flex items-center gap-3.5 border-t border-white/10 pt-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-sm font-bold text-white">
                  {review.initials}
                </div>
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 truncate text-sm font-bold text-white">
                    {review.name}
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#e50914]" />
                  </p>
                  <p className="truncate text-xs text-neutral-400">
                    {review.device} · {review.city}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
