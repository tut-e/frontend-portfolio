import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { LanguageProvider } from "@/components/providers/language-provider";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import dynamic from "next/dynamic";

const CommandPalette = dynamic(() =>
  import("@/components/layout/command-palette").then(
    (mod) => mod.CommandPalette,
  ),
);

const CustomCursor = dynamic(() =>
  import("@/components/ui/custom-cursor").then((mod) => mod.CustomCursor),
);

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
  display: "optional",
  preload: true,
  fallback: ["system-ui", "-apple-system", "sans-serif"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  variable: "--font-mono",
  display: "optional",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://frontend-portfolio-seven-psi.vercel.app"), // реальный домен после деплоя
  title: "tut-e — Frontend Engineer",
  description:
    "Портфолио фронтенд-разработчика: интерактивные веб-приложения, Next.js, TypeScript, анимации и производительность.",
  openGraph: {
    title: "tut-e — Frontend Engineer",
    description:
      "Создаю быстрые, доступные и отзывчивые веб-интерфейсы на React и Next.js.",
    type: "website",
    locale: "ru_RU",
  },
  twitter: {
    card: "summary_large_image",
    title: "tut-e — Frontend Engineer",
    description:
      "Создаю быстрые, доступные и отзывчивые веб-интерфейсы на React и Next.js.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased selection:bg-[var(--accent)] selection:text-white">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <LanguageProvider>
            <SmoothScrollProvider>
              {children}
              <CommandPalette />
              <CustomCursor />
            </SmoothScrollProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
