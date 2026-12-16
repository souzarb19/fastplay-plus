import { Check, ShieldCheck, Star, X } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

const steps = [
  {
    number: "01",
    title: "Escolha seu plano",
    description:
      "Selecione o pacote ideal (1, 2 ou 4 telas) e escolha entre pagamento mensal ou anual com 20% de desconto.",
  },
  {
    number: "02",
    title: "Confirme via Pix ou cartão",
    description:
      "Atendimento rápido no WhatsApp ou checkout direto. Sem burocracia, sem análise de crédito e sem fidelidade.",
  },
  {
    number: "03",
    title: "Receba e dê play em 5 min",
    description:
      "Enviamos seu login e o passo a passo simples para instalar na sua Smart TV, celular, Fire Stick ou computador.",
  },
];

const comparisons = [
  { feature: "Instalação sem cabos ou antenas", fastplay: true, cable: false },
  { feature: "Sem fidelidade e sem multa de cancelamento", fastplay: true, cable: false },
  { feature: "Qualidade Full HD e 4K em qualquer tela", fastplay: true, cable: false },
  { feature: "Ativação imediata em até 5 minutos", fastplay: true, cable: false },
  { feature: "Assista na Smart TV, celular e computador", fastplay: true, cable: false },
  { feature: "Preço acessível e transparente", fastplay: true, cable: false },
];

const testimonials = [
  {
    name: "Rafael Mendes",
    city: "São Paulo, SP",
    device: "Smart TV Samsung 4K",
    quote:
      "Cancelei minha TV a cabo que custava quase R$ 200. A imagem na FastPlay+ é super nítida e não travou nem na final do campeonato.",
  },
  {
    name: "Camila Ferreira",
    city: "Belo Horizonte, MG",
    device: "Fire TV Stick + iPhone",
    quote:
      "A ativação foi em menos de 5 minutos pelo WhatsApp. O suporte me ajudou a configurar tudo na TV da sala e no celular das crianças.",
  },
  {
    name: "Diego Oliveira",
    city: "Curitiba, PR",
    device: "Smart TV LG",
    quote:
      "Finalmente um serviço legalizado que funciona de verdade. Uso o plano Plus 4K com minha esposa e vale cada centavo.",
  },
];

export function FunnelSections() {
  return (
    <>
      {/* Comparison: TV a Cabo vs FastPlay+ */}
      <section className="border-t border-white/10 bg-white/[0.015] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <ScrollReveal>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                TV a Cabo Tradicional vs. FastPlay+
              </h2>
              <p className="mt-4 text-slate-400">
                Veja por que milhares de pessoas estão trocando os cabos pela liberdade do
                streaming oficial.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="mt-12 overflow-hidden rounded-3xl border border-white/10 bg-[#0b101b]">
              <div className="grid grid-cols-12 border-b border-white/10 bg-white/[0.03] px-6 py-4 text-xs font-bold tracking-wider uppercase sm:text-sm">
                <div className="col-span-6 text-slate-400">Recurso</div>
                <div className="col-span-3 text-center text-emerald-400">FastPlay+</div>
                <div className="col-span-3 text-center text-slate-500">TV a Cabo</div>
              </div>
              <div className="divide-y divide-white/10">
                {comparisons.map((row) => (
                  <div
                    key={row.feature}
                    className="grid grid-cols-12 items-center px-6 py-4 text-sm"
                  >
                    <div className="col-span-6 pr-2 font-medium text-slate-200">{row.feature}</div>
                    <div className="col-span-3 flex justify-center">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                        <Check className="h-4 w-4" />
                      </span>
                    </div>
                    <div className="col-span-3 flex justify-center">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-rose-500/15 text-rose-400">
                        <X className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* How It Works in 3 Steps */}
      <section id="como-funciona" className="border-t border-white/10 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ScrollReveal>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                Comece a assistir em 3 passos simples
              </h2>
              <p className="mt-4 text-slate-400">
                Sem técnico em casa, sem espera e sem complicação.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {steps.map((step, idx) => (
              <ScrollReveal key={step.number} delay={idx * 0.1}>
                <div className="relative h-full rounded-3xl border border-white/10 bg-white/[0.02] p-8">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-lg font-extrabold text-emerald-400">
                    {step.number}
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-white">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{step.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof / Testimonials */}
      <section className="border-t border-white/10 bg-white/[0.015] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ScrollReveal>
            <div className="mx-auto max-w-2xl text-center">
              <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1 text-xs font-bold text-amber-300">
                <Star className="h-3.5 w-3.5 fill-current" />
                Avaliação 4.9 / 5.0 pelos assinantes
              </div>
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                Quem assina a FastPlay+ recomenda
              </h2>
            </div>
          </ScrollReveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, idx) => (
              <ScrollReveal key={t.name} delay={idx * 0.1}>
                <div className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-[#0b101b] p-7">
                  <div>
                    <div className="mb-4 flex gap-1 text-amber-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed text-slate-300">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 border-t border-white/10 pt-4">
                    <p className="text-sm font-bold text-white">{t.name}</p>
                    <p className="text-xs text-slate-400">
                      {t.city} · {t.device}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Guarantee Banner */}
          <ScrollReveal delay={0.2}>
            <div className="mx-auto mt-12 flex max-w-3xl flex-col items-center justify-center gap-4 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-6 text-center sm:flex-row sm:text-left">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">
                  Garantia incondicional de 7 dias
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  Teste a FastPlay+ sem risco. Se não ficar satisfeito com a qualidade e
                  estabilidade, devolvemos 100% do seu valor.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
