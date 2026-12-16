import {
  Headphones,
  Laptop,
  Monitor,
  Play,
  ShieldCheck,
  Smartphone,
  Tv,
  Wifi,
  Zap,
} from "lucide-react";
import { FaqSection } from "@/components/FaqSection";
import { FunnelSections } from "@/components/FunnelSections";
import { ImageAccordion } from "@/components/ImageAccordion";
import { PricingSection } from "@/components/PricingSection";
import { ScrollReveal } from "@/components/ScrollReveal";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

const WHATSAPP_NUMBER = "5511999999999";

function getWhatsAppLink() {
  const text = "Olá! Quero saber mais sobre os planos da FastPlay+.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

const benefits = [
  {
    icon: ShieldCheck,
    title: "100% Legalizado",
    description: "Distribuição oficial licenciada, sem bloqueios e com segurança total.",
  },
  {
    icon: Zap,
    title: "Estabilidade em 4K",
    description: "Servidores no Brasil com baixa latência para assistir ao vivo sem travar.",
  },
  {
    icon: Wifi,
    title: "Zero Cabos",
    description: "Sem antenas nem visita técnica. Conecte na sua internet e dê play.",
  },
  {
    icon: Headphones,
    title: "Suporte Rápido",
    description: "Atendimento humanizado via WhatsApp para configurar em poucos minutos.",
  },
];

const devices = [
  { icon: Tv, name: "Smart TVs", detail: "Samsung, LG, Android TV e Roku" },
  { icon: Smartphone, name: "Celulares", detail: "Android e iOS" },
  { icon: Monitor, name: "TV Box & Sticks", detail: "Fire TV, Chromecast e Apple TV" },
  { icon: Laptop, name: "Computadores", detail: "Windows e Mac no navegador" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#06080d] text-slate-100">
      {/* Minimal Header */}
      <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#06080d]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-2.5 text-lg font-bold tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-slate-950">
              <Play className="h-4 w-4 fill-current" />
            </span>
            <span>
              FastPlay<span className="text-emerald-400">+</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-slate-400 md:flex">
            <a href="#catalogo" className="transition hover:text-white">
              Catálogo
            </a>
            <a href="#como-funciona" className="transition hover:text-white">
              Como funciona
            </a>
            <a href="#planos" className="transition hover:text-white">
              Planos
            </a>
            <a href="#faq" className="transition hover:text-white">
              Dúvidas
            </a>
          </nav>

          <a
            href="#planos"
            className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
          >
            Ver Planos
          </a>
        </div>
      </header>

      <main>
        {/* Clean Hero with Background Video */}
        <section className="relative overflow-hidden pt-28 pb-32 sm:pt-36 sm:pb-40">
          <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
            <video
              autoPlay
              muted
              loop
              playsInline
              poster="https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1920&q=80"
              className="h-full w-full scale-105 object-cover opacity-30"
            >
              <source
                src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
                type="video/mp4"
              />
            </video>
            <div className="absolute inset-0 bg-gradient-to-b from-[#06080d]/70 via-[#06080d]/60 to-[#06080d]" />
          </div>

          <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
            <ScrollReveal delay={0.05}>
              <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-emerald-400 uppercase">
                TV por Internet 100% Legalizada
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.12}>
              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl sm:leading-[1.08]">
                TV ao vivo em 4K,{" "}
                <span className="text-slate-400">sem cabos e sem travamentos.</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
                Canais ao vivo, esportes, filmes e séries na sua Smart TV, celular ou computador.
                Ativação em 5 minutos e zero fidelidade.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.28}>
              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href="#planos"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-7 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-400 sm:w-auto"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Escolher plano
                </a>
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/10 sm:w-auto"
                >
                  Falar no WhatsApp
                </a>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Interactive Image Accordion */}
        <section id="catalogo" className="border-t border-white/[0.06] py-24 sm:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <ScrollReveal>
              <div className="mx-auto mb-14 max-w-xl text-center">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Tudo o que você gosta, em um só lugar
                </h2>
                <p className="mt-3 text-sm text-slate-400 sm:text-base">
                  Passe o mouse ou toque para explorar as categorias.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <ImageAccordion />
            </ScrollReveal>
          </div>
        </section>

        {/* Minimalist Benefits & Devices */}
        <section className="border-t border-white/[0.06] py-24 sm:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((item, idx) => (
                <ScrollReveal key={item.title} delay={idx * 0.06}>
                  <div>
                    <item.icon className="mb-4 h-6 w-6 text-emerald-400" />
                    <h3 className="text-base font-semibold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <div className="mt-20 border-t border-white/[0.06] pt-16">
              <ScrollReveal>
                <p className="text-center text-xs font-semibold tracking-[0.2em] text-slate-500 uppercase">
                  Compatível com seus dispositivos
                </p>
              </ScrollReveal>
              <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
                {devices.map((device, idx) => (
                  <ScrollReveal key={device.name} delay={idx * 0.05}>
                    <div className="flex flex-col items-center text-center">
                      <device.icon className="mb-3 h-6 w-6 text-slate-300" />
                      <p className="text-sm font-semibold text-white">{device.name}</p>
                      <p className="mt-1 text-xs text-slate-500">{device.detail}</p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Funnel: Comparison, 3 Steps & Testimonials */}
        <FunnelSections />

        {/* Pricing Plans */}
        <section id="planos" className="border-t border-white/[0.06] py-24 sm:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <ScrollReveal>
              <div className="mx-auto max-w-xl text-center">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Planos simples e transparentes
                </h2>
                <p className="mt-3 text-sm text-slate-400 sm:text-base">
                  Ativação imediata, suporte dedicado e garantia de 7 dias.
                </p>
              </div>
            </ScrollReveal>

            <PricingSection />
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-t border-white/[0.06] py-24 sm:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <ScrollReveal>
              <div className="mx-auto mb-12 max-w-xl text-center">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Perguntas frequentes
                </h2>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <FaqSection />
            </ScrollReveal>
          </div>
        </section>

        {/* Clean Final CTA */}
        <section className="border-t border-white/[0.06] py-24 text-center">
          <div className="mx-auto max-w-2xl px-6">
            <ScrollReveal>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">
                Pronto para dar o play?
              </h2>
              <p className="mt-4 text-sm text-slate-400 sm:text-base">
                Fale com nossa equipe no WhatsApp e comece a assistir em minutos.
              </p>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-7 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-400"
              >
                <Play className="h-4 w-4 fill-current" />
                Começar agora
              </a>
            </ScrollReveal>
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-white/[0.06] py-10 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-6xl px-6">
          <p className="font-medium text-slate-400">
            FastPlay<span className="text-emerald-400">+</span> · TV por Internet Legalizada
          </p>
          <p className="mt-2">© {new Date().getFullYear()} FastPlay+. Todos os direitos reservados.</p>
        </div>
      </footer>

      <WhatsAppFloat />
    </div>
  );
}
