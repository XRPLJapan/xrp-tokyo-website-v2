import { Geist, Geist_Mono, Shippori_Mincho } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import Script from "next/script";
import { NextIntlClientProvider } from "next-intl";
import { GiveawayDialogProvider } from "@/components/giveaway-dialog";
import { GoogleAnalyticsPageView } from "@/components/google-analytics";
import { Header } from "@/components/header";
import { LocaleInitializer } from "@/components/locale-initializer";
import { StructuredData } from "@/components/structured-data";
import { GOOGLE_ADS_CONVERSION_ID } from "@/lib/gtag";
import { getServerLocale } from "@/lib/locale-server";
import { getMetadata } from "@/lib/metadata";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// 縦組みの「東京」などに使う明朝。日本語の字形は unicode-range で必要な分だけ読まれる
const shipporiMincho = Shippori_Mincho({
  variable: "--font-shippori-mincho",
  weight: ["500", "800"],
  subsets: ["latin"],
  display: "swap",
});

export async function generateMetadata() {
  const locale = await getServerLocale();
  return getMetadata(locale);
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getServerLocale();
  const messages = (await import(`../../messages/${locale}.json`)).default;

  return (
    <html lang={locale} className="dark">
      <head>
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            />
            <Script
              id="google-analytics"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GA_MEASUREMENT_ID}', {
                    page_path: window.location.pathname,
                  });
                  gtag('config', '${GOOGLE_ADS_CONVERSION_ID}');
                `,
              }}
            />
          </>
        )}
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${shipporiMincho.variable} antialiased`}
        suppressHydrationWarning
      >
        {GA_MEASUREMENT_ID && (
          <Suspense fallback={null}>
            <GoogleAnalyticsPageView />
          </Suspense>
        )}
        <LocaleInitializer />
        <StructuredData />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <GiveawayDialogProvider>
            <Header />
            {children}
          </GiveawayDialogProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
