import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fastplayplus.com"),
  title: "FASTPLAY+",
  description:
    "Assista a canais ao vivo, esportes, filmes e séries com estabilidade, qualidade 4K e serviço 100% legalizado. Compatível com Smart TV, celular, Fire Stick e computador.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://fastplayplus.com/",
    siteName: "FASTPLAY+",
    title: "FASTPLAY+ | Filmes, Séries e TV ao Vivo em 4K",
    description:
      "Assista a canais ao vivo, esportes, filmes e séries com estabilidade, qualidade 4K e ativação em 5 minutos.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1280,
        height: 720,
        alt: "FASTPLAY+ | Filmes, Séries e TV ao Vivo em 4K",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FASTPLAY+ | Filmes, Séries e TV ao Vivo em 4K",
    description:
      "Assista a canais ao vivo, esportes, filmes e séries com estabilidade, qualidade 4K e ativação em 5 minutos.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "64x64" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.jpg",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={jakarta.variable}>
      <body className="font-sans antialiased selection:bg-[#e50914]/30 selection:text-white">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
