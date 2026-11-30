import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import Script from "next/script";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import { AppProviders } from "@/components/providers";
import { env } from "@/env";

export const dynamic = "force-dynamic";

const abril_fatfaceregular = localFont({
  src: [
    {
      path: "../../public/fonts/abrilfatface-regular-webfont.woff2",
      weight: "400",
      style: "normal",
    },
  ],
});

const lexend = localFont({
  src: [
    {
      path: "../../public/fonts/lexend-variablefont_wght-webfont.woff2",
      weight: "400",
      style: "normal",
    },
  ],
});

export const metadata: Metadata = {
  title: "Celluloid",
  description: "Video annotation platform for education",
  verification: {
    // Google Search Console ownership token
    google: "DEyrIB9XsDww7qtsblhxqgtL4xZvo0PUdlT7LfK1lU8",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();
  const messages = await getMessages();
  return (
    <html
      lang={locale}
      className={`${lexend.className} ${abril_fatfaceregular.className}`}
    >
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <AppRouterCacheProvider options={{ enableCssLayer: true }}>
            <AppProviders>{children}</AppProviders>
          </AppRouterCacheProvider>
        </NextIntlClientProvider>
        {env.NEXT_PUBLIC_STAGE === "production" && (
          <Script
            defer
            data-domain="celluloid.me"
            src="https://p0x53.up.railway.app/js/script.js"
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
