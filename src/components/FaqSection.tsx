"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "A FastPlay+ é um serviço legalizado?",
    answer:
      "Sim. Trabalhamos exclusivamente com distribuição autorizada e licenciada de canais via internet (IPTV oficial), garantindo segurança jurídica, estabilidade de sinal e suporte dedicado.",
  },
  {
    question: "Preciso instalar antena ou cabos na minha casa?",
    answer:
      "Não! Tudo funciona 100% pela sua conexão de internet. Basta instalar o aplicativo compatível na sua Smart TV, celular, tablet, computador ou TV Box homologada.",
  },
  {
    question: "Qual velocidade de internet é recomendada?",
    answer:
      "Para qualidade HD recomendamos a partir de 15 Mbps. Para transmissões em Full HD e 4K sem travamentos, recomendamos internet a partir de 35 Mbps.",
  },
  {
    question: "Posso assistir em mais de uma tela ao mesmo tempo?",
    answer:
      "Sim! Temos planos com 1, 2 ou até 4 telas simultâneas para toda a família assistir em dispositivos diferentes ao mesmo tempo.",
  },
  {
    question: "Existe fidelidade ou multa de cancelamento?",
    answer:
      "Não há fidelidade. Você pode cancelar ou trocar de plano quando quiser, sem burocracia e sem multas.",
  },
  {
    question: "Como funciona a ativação após o pagamento?",
    answer:
      "A ativação é imediata. Assim que o pagamento via Pix ou cartão é confirmado, você recebe seu acesso e o passo a passo de configuração direto no WhatsApp e por e-mail.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.02]">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={faq.question} className="p-6">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full items-center justify-between gap-4 text-left"
              aria-expanded={isOpen}
            >
              <span className="text-base font-semibold text-white sm:text-lg">
                {faq.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-emerald-400 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                {faq.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
