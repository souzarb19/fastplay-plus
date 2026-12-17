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
import { NetflixHero } from "@/components/NetflixHero";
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
    <div className="min-h-screen bg-black text-white">
      {/* Streaming Top Navbar — Full-Width Edge-Aligned FASTPLAY + Logo */}
      <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-black/90 via-black/55 to-transparent backdrop-blur-sm">
        <div className="flex w-full items-center justify-between px-6 py-4 sm:px-10 lg:px-14">
          <a
            href="#"
            className="flex items-center gap-1.5 text-xl font-black tracking-tighter uppercase"
          >
            <span className="text-white">FASTPLAY</span>
            <span className="text-[#e50914]">+</span>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-neutral-300 md:flex">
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
            className="rounded-full border border-white/20 bg-white/[0.12] px-5 py-2 text-sm font-semibold tracking-[-0.01em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] backdrop-blur-xl transition-all duration-200 hover:border-white/35 hover:bg-white/[0.2] active:scale-[0.97]"
          >
            Assinar
          </a>
        </div>
      </header>

      <main>
        {/* Interactive Netflix-Style Hero with Real Movies & Series */}
        <NetflixHero />

        {/* Interactive Image Accordion */}
        <section id="catalogo" className="border-t border-white/10 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <ScrollReveal>
              <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    Explore por categoria
                  </h2>
                  <p className="mt-1 text-sm text-neutral-400">
                    Passe o mouse ou toque para descobrir tudo o que está disponível.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <ImageAccordion />
            </ScrollReveal>
          </div>
        </section>

        {/* Funnel: 3 Steps, Comparison & Testimonials */}
        <FunnelSections />

        {/* Benefits & Devices */}
        <section className="border-t border-white/10 py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((item, idx) => (
                <ScrollReveal key={item.title} delay={idx * 0.06}>
                  <div>
                    <item.icon className="mb-4 h-6 w-6 text-[#e50914]" />
                    <h3 className="text-base font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                      {item.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <div id="dispositivos" className="mt-20 border-t border-white/10 pt-16">
              <ScrollReveal>
                <p className="text-center text-xs font-bold tracking-[0.2em] text-neutral-500 uppercase">
                  Assista onde quiser
                </p>
              </ScrollReveal>
              <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
                {devices.map((device, idx) => (
                  <ScrollReveal key={device.name} delay={idx * 0.05}>
                    <div className="flex flex-col items-center text-center">
                      <device.icon className="mb-3 h-6 w-6 text-neutral-300" />
                      <p className="text-sm font-semibold text-white">{device.name}</p>
                      <p className="mt-1 text-xs text-neutral-500">{device.detail}</p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Plans */}
        <section id="planos" className="border-t border-white/10 py-24">
          <div className="mx-auto max-w-6xl px-6">
            <ScrollReveal>
              <div className="mx-auto max-w-xl text-center">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Escolha o plano ideal para você
                </h2>
                <p className="mt-3 text-sm text-neutral-400 sm:text-base">
                  Ativação imediata, suporte dedicado e garantia de 7 dias.
                </p>
              </div>
            </ScrollReveal>

            <PricingSection />
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-t border-white/10 py-24">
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

        {/* Final CTA */}
        <section className="border-t border-white/10 py-24 text-center">
          <div className="mx-auto max-w-2xl px-6">
            <ScrollReveal>
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Pronto para assistir?
              </h2>
              <p className="mt-4 text-sm text-neutral-400 sm:text-base">
                Fale com nossa equipe no WhatsApp e ative seu acesso em poucos minutos.
              </p>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-[15px] font-semibold tracking-[-0.01em] text-black shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_10px_28px_rgba(0,0,0,0.4)] transition-all duration-200 hover:bg-white/90 active:scale-[0.98]"
              >
                <Play className="h-4 w-4 fill-current" />
                Começar agora
              </a>
            </ScrollReveal>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 text-center text-xs text-neutral-500">
        <div className="mx-auto max-w-6xl px-6">
          <p className="flex items-center justify-center gap-1 font-black tracking-tighter text-neutral-300 uppercase">
            <span>FASTPLAY</span>
            <span className="text-[#e50914]">+</span>
            <span className="ml-1 font-normal tracking-normal text-neutral-500 normal-case">
              · TV por Internet Legalizada
            </span>
          </p>
          <p className="mt-2">© {new Date().getFullYear()} FastPlay+. Todos os direitos reservados.</p>
        </div>
      </footer>

      <WhatsAppFloat />
    </div>
  );
}
