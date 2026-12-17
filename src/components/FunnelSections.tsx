import { Check, Star, X } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

const BASE_PATH = "/fastplay-plus";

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

const comparisons = [
  { feature: "Sem cabos, antenas ou visita técnica" },
  { feature: "Sem fidelidade e sem multa de cancelamento" },
  { feature: "Qualidade Full HD e 4K" },
  { feature: "Ativação imediata em até 5 minutos" },
  { feature: "Smart TV, celular, TV Box e computador" },
];

const testimonials = [
  {
    name: "Rafael Mendes",
    city: "São Paulo, SP",
    quote:
      "Cancelei minha TV a cabo de quase R$ 200. A imagem na FastPlay+ é super nítida e não travou nem na final do campeonato.",
  },
  {
    name: "Camila Ferreira",
    city: "Belo Horizonte, MG",
    quote:
      "Ativação em menos de 5 minutos pelo WhatsApp. O suporte ajudou a configurar tudo na TV da sala e no celular.",
  },
  {
    name: "Diego Oliveira",
    city: "Curitiba, PR",
    quote:
      "Serviço legalizado que funciona de verdade. Uso o plano Plus 4K em casa e vale cada centavo.",
  },
];

export function FunnelSections() {
  return (
    <>
      {/* How It Works — Full-Width Hero-Scale Showcase with Official Orbitaplay Smart TV */}
      <section id="como-funciona" className="border-t border-white/10 py-28 sm:py-36">
        <div className="w-full px-6 sm:px-10 lg:px-14">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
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

                <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl lg:leading-[1.04]">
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
                    className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-[15px] font-semibold tracking-[-0.01em] text-black shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_10px_28px_rgba(0,0,0,0.45)] transition-all duration-200 hover:bg-white/90 active:scale-[0.98]"
                  >
                    Escolher Plano
                  </a>
                  <a
                    href="#dispositivos"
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
                  {/* Subtle Ambient Purple + Crimson Cinema Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-8 -z-10 rounded-[3rem] bg-gradient-to-tr from-[#6a46f0]/25 via-[#e50914]/15 to-[#6a46f0]/20 blur-3xl"
                  />

                  {/* Sleek Thin-Bezel Smart TV Frame */}
                  <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#09090d] p-2.5 shadow-[0_30px_90px_rgba(0,0,0,0.9)] ring-1 ring-white/5 sm:p-3">
                    <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
                      <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        poster={`${BASE_PATH}/orbitaplay/app-demo.jpg`}
                        className="h-full w-full object-cover"
                      >
                        <source src={`${BASE_PATH}/orbitaplay/app-demo.mp4`} type="video/mp4" />
                      </video>
                    </div>
                  </div>

                  {/* Subtle TV Stand Accent */}
                  <div className="mx-auto h-2 w-40 rounded-b-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                  {/* Compatible TV Platforms Pills */}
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
        </div>
      </section>

      {/* Clean Comparison Table */}
      <section className="border-t border-white/10 py-24">
        <div className="mx-auto max-w-3xl px-6">
          <ScrollReveal>
            <div className="mx-auto max-w-xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                FastPlay+ vs. TV a Cabo
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="mt-12 overflow-hidden rounded-xl border border-white/10 bg-[#0d0d10]">
              <div className="grid grid-cols-12 border-b border-white/10 px-6 py-4 text-xs font-bold tracking-wider uppercase">
                <div className="col-span-6 text-neutral-500">Benefício</div>
                <div className="col-span-3 text-center text-[#e50914]">FastPlay+</div>
                <div className="col-span-3 text-center text-neutral-500">TV a Cabo</div>
              </div>
              <div className="divide-y divide-white/10">
                {comparisons.map((row) => (
                  <div
                    key={row.feature}
                    className="grid grid-cols-12 items-center px-6 py-4 text-sm"
                  >
                    <div className="col-span-6 pr-2 text-neutral-200">{row.feature}</div>
                    <div className="col-span-3 flex justify-center">
                      <Check className="h-4 w-4 text-[#e50914]" />
                    </div>
                    <div className="col-span-3 flex justify-center">
                      <X className="h-4 w-4 text-neutral-600" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Minimal Testimonials */}
      <section className="border-t border-white/10 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <ScrollReveal>
            <div className="mx-auto max-w-xl text-center">
              <p className="text-xs font-bold tracking-[0.2em] text-[#e50914] uppercase">
                Avaliação 4.9 / 5.0
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                O que dizem nossos assinantes
              </h2>
            </div>
          </ScrollReveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, idx) => (
              <ScrollReveal key={t.name} delay={idx * 0.08}>
                <div className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#0d0d10] p-6">
                  <div>
                    <div className="mb-4 flex gap-1 text-[#e50914]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed text-neutral-300">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 pt-4">
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-neutral-500">{t.city}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
