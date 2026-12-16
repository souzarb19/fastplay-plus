import { Check, Play, Star, X } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

const trendingPosters = [
  {
    rank: "1",
    title: "Futebol ao Vivo",
    badge: "AO VIVO",
    image:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=600&q=80",
  },
  {
    rank: "2",
    title: "Cinema 4K",
    badge: "4K HDR",
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80",
  },
  {
    rank: "3",
    title: "Séries Originais",
    badge: "NOVA TEMP.",
    image:
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=600&q=80",
  },
  {
    rank: "4",
    title: "Planeta & Ciência",
    badge: "ULTRA HD",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
  },
  {
    rank: "5",
    title: "Noite de Lutas",
    badge: "AO VIVO",
    image:
      "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=600&q=80",
  },
];

const steps = [
  {
    number: "01",
    title: "Escolha seu plano",
    description: "Selecione 1, 2 ou 4 telas no plano mensal ou anual com 20% de desconto.",
  },
  {
    number: "02",
    title: "Confirme em segundos",
    description: "Pagamento facilitado via Pix ou cartão, sem burocracia e sem fidelidade.",
  },
  {
    number: "03",
    title: "Dê play em 5 minutos",
    description: "Receba seu acesso e o passo a passo direto no WhatsApp e comece a assistir.",
  },
];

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
      {/* Streaming-Style Trending Poster Row */}
      <section className="border-t border-white/10 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <ScrollReveal>
            <div className="mb-8 flex items-end justify-between">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Em alta no FastPlay+
                </h2>
                <p className="mt-1 text-sm text-neutral-400">
                  Os canais e categorias mais assistidos da semana.
                </p>
              </div>
              <a
                href="#planos"
                className="hidden text-sm font-semibold text-[#e50914] transition hover:underline sm:inline"
              >
                Ver planos →
              </a>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {trendingPosters.map((item, idx) => (
              <ScrollReveal key={item.title} delay={idx * 0.06}>
                <a
                  href="#planos"
                  className="group relative block aspect-[2/3] overflow-hidden rounded-xl border border-white/10 bg-[#111114]"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                  <span className="absolute top-3 left-3 rounded bg-[#e50914] px-2 py-0.5 text-[10px] font-extrabold tracking-wider text-white uppercase">
                    {item.badge}
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <span className="text-4xl leading-none font-black text-white/25">
                      {item.rank}
                    </span>
                    <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-white">
                      <Play className="h-3.5 w-3.5 fill-current text-[#e50914]" />
                      {item.title}
                    </p>
                  </div>
                </a>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works in 3 Steps */}
      <section id="como-funciona" className="border-t border-white/10 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <ScrollReveal>
            <div className="mx-auto max-w-xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Como funciona
              </h2>
              <p className="mt-3 text-sm text-neutral-400 sm:text-base">
                Três passos simples para começar a assistir.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {steps.map((step, idx) => (
              <ScrollReveal key={step.number} delay={idx * 0.08}>
                <div className="border-t border-white/15 pt-6">
                  <span className="text-xs font-extrabold tracking-widest text-[#e50914]">
                    PASSO {step.number}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                    {step.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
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
