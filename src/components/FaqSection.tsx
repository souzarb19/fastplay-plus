"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";

const faqs = [
  {
    question: "A FastPlay+ é um serviço legalizado?",
    answer:
      "Sim. Trabalhamos exclusivamente com distribuição autorizada e licenciada de canais via internet (IPTV oficial), garantindo segurança, estabilidade de sinal e suporte dedicado.",
  },
  {
    question: "Preciso instalar antena ou cabos na minha casa?",
    answer:
      "Não! Tudo funciona 100% pela sua internet. Basta instalar o aplicativo na sua Smart TV, celular, tablet, computador ou TV Box homologada.",
  },
  {
    question: "Qual velocidade de internet é recomendada?",
    answer:
      "Para HD recomendamos a partir de 15 Mbps. Para transmissões em Full HD e 4K sem travamentos, recomendamos a partir de 35 Mbps.",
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
      "A ativação é imediata. Assim que o pagamento via Pix ou cartão é confirmado, você recebe seu acesso e o passo a passo direto no WhatsApp.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl space-y-2.5">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={faq.question}
            className="overflow-hidden rounded-lg bg-[#141418] transition hover:bg-[#1c1c22]"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
              aria-expanded={isOpen}
            >
              <span className="text-base font-medium text-white sm:text-lg">
                {faq.question}
              </span>
              {isOpen ? (
                <X className="h-5 w-5 shrink-0 text-neutral-400" />
              ) : (
                <Plus className="h-5 w-5 shrink-0 text-neutral-400" />
              )}
            </button>
            {isOpen && (
              <div className="border-t border-black/60 px-6 py-5 text-sm leading-relaxed text-neutral-300 sm:text-base">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
