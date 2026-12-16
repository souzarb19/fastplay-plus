import {
  Check,
  Film,
  Gamepad2,
  Globe,
  Headphones,
  Laptop,
  Monitor,
  Play,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tv,
  Wifi,
  Zap,
} from "lucide-react";
import { FaqSection } from "@/components/FaqSection";

const WHATSAPP_NUMBER = "5511999999999";

function getWhatsAppLink(planName?: string) {
  const text = planName
    ? `Olá! Quero assinar o plano ${planName} da FastPlay+.`
    : "Olá! Quero saber mais sobre os planos da FastPlay+.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

const benefits = [
  {
    icon: ShieldCheck,
    title: "100% Legalizado e Seguro",
    description:
      "Conteúdo distribuído com licença oficial, sem risco de bloqueios, quedas inesperadas ou aplicativos maliciosos.",
  },
  {
    icon: Zap,
    title: "Sinal Ultra Estável em 4K",
    description:
      "Servidores de alta disponibilidade no Brasil com baixa latência para você assistir ao vivo sem travamentos.",
  },
  {
    icon: Wifi,
    title: "Sem Antenas nem Cabos",
    description:
      "Esqueça furos na parede e visita técnica. Basta conectar na sua internet e dar play em poucos minutos.",
  },
  {
    icon: Headphones,
    title: "Suporte Humanizado",
    description:
      "Atendimento rápido via WhatsApp para ajudar na instalação, configuração e qualquer dúvida do dia a dia.",
  },
];

const devices = [
  {
    icon: Tv,
    name: "Smart TVs",
    detail: "Samsung, LG, Android TV e Roku",
  },
  {
    icon: Smartphone,
    name: "Celulares & Tablets",
    detail: "Android e iOS (iPhone / iPad)",
  },
  {
    icon: Monitor,
    name: "TV Box & Sticks",
    detail: "Fire TV Stick, Chromecast e Apple TV",
  },
  {
    icon: Laptop,
    name: "Computadores",
    detail: "Navegador Web no Windows e Mac",
  },
];

const categories = [
  {
    icon: Tv,
    title: "Canais Abertos e Fechados",
    description: "Notícias, variedades, documentários e programação ao vivo 24h.",
  },
  {
    icon: Gamepad2,
    title: "Esportes ao Vivo",
    description: "Futebol nacional e internacional, lutas, basquete e automobilismo.",
  },
  {
    icon: Film,
    title: "Filmes e Séries",
    description: "Canais dedicados de cinema e catálogo sob demanda atualizado.",
  },
  {
    icon: Globe,
    title: "Infantil e Família",
    description: "Desenhos, animações e controle parental para a tranquilidade dos pais.",
  },
];

const plans = [
  {
    name: "Essencial",
    price: "39,90",
    period: "/mês",
    description: "Ideal para quem quer TV ao vivo com qualidade e economia.",
    popular: false,
    features: [
      "Grade completa de canais essenciais",
      "Qualidade HD e Full HD",
      "1 tela simultânea",
      "Guia de programação (EPG)",
      "Suporte via WhatsApp",
      "Sem fidelidade",
    ],
  },
  {
    name: "Plus 4K",
    price: "69,90",
    period: "/mês",
    description: "O favorito para esportes ao vivo, filmes e toda a família.",
    popular: true,
    features: [
      "Grade completa + canais de esportes e cinema",
      "Qualidade Full HD e 4K",
      "2 telas simultâneas",
      "Conteúdo sob demanda (VOD)",
      "Suporte prioritário via WhatsApp",
      "Sem fidelidade",
    ],
  },
  {
    name: "Família Max",
    price: "99,90",
    period: "/mês",
    description: "Máxima liberdade para assistir em vários cômodos ao mesmo tempo.",
    popular: false,
    features: [
      "Todos os canais + pacotes premium",
      "Qualidade Full HD e 4K HDR",
      "4 telas simultâneas",
      "Perfis individuais e controle parental",
      "Suporte VIP 7 dias por semana",
      "Sem fidelidade",
    ],
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#07090f] text-slate-100">
      {/* Header / Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07090f]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <a href="#" className="flex items-center gap-2 text-xl font-extrabold tracking-tight">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 text-slate-950 shadow-lg shadow-emerald-500/20">
              <Play className="h-5 w-5 fill-current" />
            </span>
            <span>
              FastPlay<span className="text-emerald-400">+</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex">
            <a href="#beneficios" className="transition hover:text-white">
              Benefícios
            </a>
            <a href="#dispositivos" className="transition hover:text-white">
              Dispositivos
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
            className="rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-400"
          >
            Ver Planos
          </a>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-20 pb-24 sm:pt-28 sm:pb-32">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[130px]"
          />

          <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-300 sm:text-sm">
              <Sparkles className="h-4 w-4" />
              TV por Internet 100% Legalizada e Homologada
            </div>

            <h1 className="mx-auto max-w-4xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl sm:leading-[1.1]">
              Sua TV ao vivo em{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                alta definição
              </span>
              , sem cabos e sem travamentos.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
              Assista aos seus canais favoritos, esportes ao vivo, filmes e séries na Smart TV,
              celular ou computador. Ativação imediata, estabilidade garantida e zero fidelidade.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#planos"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-7 py-4 text-base font-bold text-slate-950 shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-400 sm:w-auto"
              >
                <Play className="h-5 w-5 fill-current" />
                Escolher meu plano
              </a>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-4 text-base font-semibold text-white transition hover:bg-white/10 sm:w-auto"
              >
                Falar no WhatsApp
              </a>
            </div>

            {/* Trust strip */}
            <div className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:grid-cols-4">
              <div>
                <p className="text-2xl font-extrabold text-white">4K</p>
                <p className="text-xs text-slate-400">Qualidade Ultra HD</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-white">99.9%</p>
                <p className="text-xs text-slate-400">Estabilidade de sinal</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-white">5 min</p>
                <p className="text-xs text-slate-400">Ativação imediata</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-white">0%</p>
                <p className="text-xs text-slate-400">Multa ou fidelidade</p>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section id="beneficios" className="border-t border-white/10 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                Por que escolher a FastPlay+?
              </h2>
              <p className="mt-4 text-slate-400">
                Tecnologia de streaming de ponta com a tranquilidade de um serviço oficial.
              </p>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition hover:border-emerald-500/40"
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="border-t border-white/10 bg-white/[0.015] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                Entretenimento completo para todos os gostos
              </h2>
              <p className="mt-4 text-slate-400">
                Programação ao vivo e sob demanda organizada para você encontrar tudo rápido.
              </p>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {categories.map((cat) => (
                <div
                  key={cat.title}
                  className="rounded-2xl border border-white/10 bg-[#0b101b] p-6"
                >
                  <cat.icon className="mb-4 h-7 w-7 text-cyan-400" />
                  <h3 className="text-lg font-bold text-white">{cat.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{cat.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Compatible Devices Section */}
        <section id="dispositivos" className="border-t border-white/10 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                Assista onde e quando quiser
              </h2>
              <p className="mt-4 text-slate-400">
                Compatível com os principais aparelhos e sistemas do mercado.
              </p>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {devices.map((device) => (
                <div
                  key={device.name}
                  className="flex flex-col items-center rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-center"
                >
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400">
                    <device.icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-base font-bold text-white">{device.name}</h3>
                  <p className="mt-1 text-sm text-slate-400">{device.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Plans Section */}
        <section id="planos" className="border-t border-white/10 bg-white/[0.015] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                Planos transparentes, sem surpresas
              </h2>
              <p className="mt-4 text-slate-400">
                Escolha o plano ideal para você. Pagamento facilitado via Pix ou cartão de crédito.
              </p>
            </div>

            <div className="mt-14 grid gap-8 lg:grid-cols-3">
              {plans.map((plan) => (
                <div
                  key={plan.name}
                  className={`relative flex flex-col rounded-3xl border p-8 ${
                    plan.popular
                      ? "border-emerald-400 bg-gradient-to-b from-emerald-500/10 to-[#0b101b] shadow-2xl shadow-emerald-500/10"
                      : "border-white/10 bg-[#0b101b]"
                  }`}
                >
                  {plan.popular && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-emerald-400 px-4 py-1 text-xs font-extrabold tracking-wide text-slate-950 uppercase">
                      Mais escolhido
                    </span>
                  )}

                  <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                  <p className="mt-2 text-sm text-slate-400">{plan.description}</p>

                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="text-sm font-semibold text-slate-400">R$</span>
                    <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                    <span className="text-sm text-slate-400">{plan.period}</span>
                  </div>

                  <ul className="mt-8 flex-1 space-y-3.5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-slate-300">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={getWhatsAppLink(plan.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-8 inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-sm font-bold transition ${
                      plan.popular
                        ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                        : "bg-white/10 text-white hover:bg-white/20"
                    }`}
                  >
                    Assinar {plan.name}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="border-t border-white/10 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                Perguntas Frequentes
              </h2>
              <p className="mt-4 text-slate-400">
                Tire suas dúvidas sobre o funcionamento e a contratação da FastPlay+.
              </p>
            </div>
            <FaqSection />
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-t border-white/10 py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="rounded-3xl border border-emerald-500/30 bg-gradient-to-r from-emerald-500/15 via-cyan-500/10 to-emerald-500/15 p-8 text-center sm:p-12">
              <h2 className="text-2xl font-extrabold text-white sm:text-4xl">
                Pronto para transformar sua forma de assistir TV?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-slate-300">
                Fale com nossa equipe no WhatsApp agora mesmo e ative seu acesso em poucos minutos.
              </p>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-8 py-4 text-base font-bold text-slate-950 shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-400"
              >
                <Play className="h-5 w-5 fill-current" />
                Começar agora no WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 text-center text-sm text-slate-500">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-semibold text-slate-300">
            FastPlay<span className="text-emerald-400">+</span> — TV por Internet Legalizada
          </p>
          <p className="mt-2">
            © {new Date().getFullYear()} FastPlay+. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
