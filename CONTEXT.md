# FastPlay+ — Contexto do Projeto (Handoff)

> **Propósito deste arquivo:** manter todo o contexto de design, arquitetura, decisões tomadas e próximos passos sincronizados no GitHub para continuidade em qualquer aparelho ou nova conversa com agente de IA.

---

## 1. Visão Geral
- **Marca:** `FASTPLAY+` (site de vendas de IPTV legalizado rodando no aplicativo **Orbitaplay**)
- **Repositório GitHub:** `https://github.com/souzarb19/fastplay-plus` (público para uso do GitHub Pages)
- **Site Online (GitHub Pages):** `https://souzarb19.github.io/fastplay-plus/`
- **Deploy Automático:** qualquer `git push` na branch `main` dispara `.github/workflows/deploy.yml` (Next.js static export com `output: "export"` e `basePath: "/fastplay-plus"`).
- **Stack:** Next.js 16 (App Router + Turbopack), React, TypeScript, Tailwind CSS v4, Framer Motion, Lucide Icons, Lenis (rolagem suave).

---

## 2. Identidade Visual e Preferências do Usuário (IMPORTANTE)
- **Estilo geral:** plataforma de streaming de alto padrão (**Netflix + Apple TV+ / Liquid Glass**).
- **Cores:**
  - Fundo principal: preto cinema puro (`#000000`)
  - Superfícies/cards: `#0a0a0d` / `#121216` com vidro fosco (`bg-white/[0.06] backdrop-blur-xl`)
  - Cor de destaque / secundária: vermelho streaming (`#e50914`)
- **Logo:** `FASTPLAY +` em `font-black tracking-tighter uppercase` (`FASTPLAY` branco + espaço + `+` em `#e50914`, fonte `Plus Jakarta Sans`). **Manter essa fonte/estilo.**
- **Botões (Estilo Apple):**
  - Primário: pílula branca (`rounded-full bg-white text-black`) com reflexo superior sutil (`inset 0 1px 0`) e feedback tátil (`active:scale-[0.98]`).
  - Secundário: vidro fosco *Liquid Glass* (`rounded-full border border-white/25 bg-white/[0.12] backdrop-blur-xl`).
- **Rolagem e animações:**
  - Rolagem suave com inércia via **Lenis** (`src/components/SmoothScroll.tsx`) + barra fina de progresso vermelha no topo (`2px`).
  - Links da Navbar e CTAs rolam centralizando a seção na tela (`scrollToSection(id, "center")`).
- **Regras específicas definidas pelo usuário:**
  - **Hero:** largura total alinhada à esquerda (`w-full px-6 sm:px-10 lg:px-14`), sem selos/badges acima do `<h1>`, fonte do título equilibrada (`lg:text-[52px]`), cards visíveis acima da dobra, fundo alternando automaticamente a cada 5s com alto contraste (`opacity-90 contrast-[1.2]`) e gradiente cinema.
  - **Cards da Hero:** zoom leve no hover + auto-play de vídeo prévia, **sem bordas brancas** ao passar o mouse ou selecionar.
  - **Imagens de esportes/filmes:** usar **sempre imagens reais da internet em máxima resolução (4K `image.tmdb.org/t/p/original/` para filmes e séries no fundo da Hero + `/w780/` nos cards, e Wikimedia Commons/Wikipedia + logos oficiais para esportes)**, **nunca imagens geradas por IA** para filmes, séries ou ligas esportivas reais.
  - **Cards de Dispositivos:** ícones, selos e títulos (*Smart TVs*, *Celulares & Tablets*, *TV Box & Sticks*, *Computadores*) destacados em vermelho `#e50914`.
  - **Seções removidas por decisão do usuário (não recolocar):**
    - Comparativo *FastPlay+ vs. TV a Cabo*
    - Seção *Explore por categoria* (`ImageAccordion`)
    - Faixa de benefícios simples (*100% Legalizado / Estabilidade / Zero Cabos / Suporte*)

---

## 3. Estrutura Atual da Página (Ordem do Funil em `src/app/page.tsx`)
1. **`Navbar`** (`src/components/Navbar.tsx`) — Logo `FASTPLAY +`, links (*Canais*, *Como funciona*, *Planos*, *Dúvidas*) com scroll suave centralizado, botão Apple *Assinar*.
2. **`NetflixHero`** (`src/components/NetflixHero.tsx`) — Hero full-width, fundo alternando entre filmes/séries/esportes reais, abas (*Em Alta*, *Filmes*, *Séries*, *Esportes ao Vivo*, *4K HDR*), cards grandes com zoom leve e auto-play no hover.
   - Aba *Esportes ao Vivo* usa fotos reais + logos oficiais em `public/sports/` (*Brasileirão Série A*, *Premier League*, *Fórmula 1*, *NBA*, *Grand Slam*, *Champions League*).
3. **`ChannelGuideSection`** (`src/components/ChannelGuideSection.tsx`) — Grade de canais ao vivo com busca em tempo real e filtros por categoria.
4. **`FunnelSections`** (`src/components/FunnelSections.tsx`) — Seção *Como funciona na prática* em largura total com os 3 passos + moldura de Smart TV rodando o vídeo oficial do **Orbitaplay** (`public/orbitaplay/app-demo.mp4` e `icon.png`) + `ReviewsSection` (`src/components/ReviewsSection.tsx`) no estilo Apple/Netflix com cards animados.
5. **`SavingsCalculatorSection`** (`src/components/SavingsCalculatorSection.tsx`) — Calculadora interativa de economia anual com checkboxes e barras comparativas animadas.
6. **`PricingSection`** (`src/components/PricingSection.tsx`) — Seção compacta e centralizada (`max-w-5xl`) com foco no card central + modal de pré-checkout que coleta nome e aparelho antes de abrir o WhatsApp.
7. **`DevicesSection`** (`src/components/DevicesSection.tsx`) — 4 cards grandes animados com ícones e títulos em `#e50914`, alvo centralizado do botão *Ver dispositivos*.
8. **`OrbitaplayGuideSection`** (`src/components/OrbitaplayGuideSection.tsx`) — Guia visual de instalação em 30s com abas por aparelho (*Samsung TV, LG webOS, Android TV, Fire TV Stick, Roku, Celular*).
9. **`FaqSection`** (`src/components/FaqSection.tsx`) — FAQ estilo Netflix + CTA final + rodapé + `WhatsAppFloat` (`src/components/WhatsAppFloat.tsx`).

---

## 4. Próxima Alteração Pendente (Pronta para Aplicar!)
O usuário pediu para atualizar a seção de **Planos** (`src/components/PricingSection.tsx`) trocando o toggle atual para **`1 Tela` / `2 Telas`** (mantendo o visual preto + vermelho `#e50914` + estilo Apple já aprovado na prévia) com os **valores exatos abaixo**:

### Valores de `1 Tela`
| Plano | Badge | Subtítulo | De | Por |
|---|---|---|---|---|
| **Mensal** | `OFERTA ESPECIAL` | Flexibilidade total, sem compromisso | ~~R$ 35,00~~ | **R$ 27,89** `/ mês` |
| **Trimestral** *(centro / destaque)* | `MAIS POPULAR · 30% OFF` | Economize mais a cada trimestre | ~~R$ 105,00~~ | **R$ 73,90** `/ 3 meses` |
| **Anual** | `36% OFF · SUPER PLANO` | Maior economia do ano | ~~R$ 360,00~~ | **R$ 230,00** `/ ano` |

### Valores de `2 Telas`
| Plano | Badge | Subtítulo | De | Por |
|---|---|---|---|---|
| **Mensal** | `OFERTA ESPECIAL` | Flexibilidade total, sem compromisso | ~~R$ 59,90~~ | **R$ 49,90** `/ mês` |
| **Trimestral** *(centro / destaque)* | `MAIS POPULAR · 15% OFF` | Economize mais a cada trimestre | ~~R$ 165,00~~ | **R$ 139,90** `/ 3 meses` |
| **Anual** | `30% OFF · SUPER PLANO` | Maior economia do ano | ~~R$ 540,00~~ | **R$ 380,00** `/ ano` |

### Itens de lista nos 3 cards
- Teste grátis antes de assinar
- Todos os canais ao vivo
- Filmes e séries ilimitados
- Qualidade HD/4K
- Suporte via chat
- Sem fidelidade
- Guia de programação

*(Ao aplicar esses valores, atualizar também o valor de referência na `SavingsCalculatorSection.tsx` e a mensagem montada para o WhatsApp no modal de pré-checkout!)*

---

## 5. Pendências Futuras para Lançamento
- [ ] Substituir `WHATSAPP_NUMBER = "5511999999999"` pelo número oficial do usuário nos arquivos:
  - `src/app/page.tsx`
  - `src/components/PricingSection.tsx`
  - `src/components/OrbitaplayGuideSection.tsx`
  - `src/components/WhatsAppFloat.tsx`
- [ ] (Opcional) Integrar checkout automático (Pix/Cartão via Mercado Pago, Asaas ou Stripe)
- [ ] Adicionar páginas de Termos de Uso e Política de Privacidade + Meta Pixel / Google Analytics para tráfego pago
- [ ] Adicionar favicon personalizado `FASTPLAY+` e imagem Open Graph para compartilhamento
- [ ] Nota: `src/components/ImageAccordion.tsx` e `src/components/HeroVideoBackground.tsx` ficaram sem uso após refatorações e podem ser removidos em limpeza futura.
