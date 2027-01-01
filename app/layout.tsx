import NextTopLoader from "nextjs-toploader";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import type { Metadata } from "next";
import "./globals.css";

import Layouts from "@/common/components/layouts";
import ThemeProviderContext from "@/common/stores/theme";
import { METADATA, DOMAIN } from "@/common/constants/metadata";
import { inter } from "@/common/styles/fonts";
import SkeletonThemeProvider from "@/SkeletonThemeProvider";
import { MAINTENANCE_MODE } from "@/config";
import MaintenancePage from "@/modules/maintenance";

export const metadata: Metadata = {
  metadataBase: new URL(DOMAIN),
  alternates: {
    canonical: "./",
  },
  title: MAINTENANCE_MODE
    ? `Sedang Dalam Perbaikan & Upgrade ${METADATA.exTitle}`
    : undefined,
  description: MAINTENANCE_MODE
    ? "Website onicgustino.my.id sedang dalam tahap perbaikan dan upgrade untuk tampilan serta performa yang lebih baik. Kami akan segera kembali."
    : METADATA.description,
  keywords: METADATA.keyword,
  creator: METADATA.creator,
  authors: {
    name: METADATA.creator,
    url: METADATA.openGraph.url,
  },
  openGraph: {
    images: METADATA.profile,
    url: METADATA.openGraph.url,
    siteName: METADATA.openGraph.siteName,
    locale: METADATA.openGraph.locale,
    type: "website",
  },
};

const RootLayout = async ({
  children,
  params: { locale },
}: Readonly<{
  children: React.ReactNode;
  params: { locale: string };
}>) => {
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning={true}>
      <Script
        defer
        src="https://cloud.umami.is/script.js"
        data-website-id="91c868c5-2a89-4a1d-b292-56c40ea30137"

        // data-domains="satriabahari.site"
        // data-website-id="8e2c9f27-a12b-48ca-8130-808ebe377aca"
      ></Script>
      <body
        className={`${inter.className}${MAINTENANCE_MODE ? " bg-[#09090b]" : ""}`}
      >
        <NextTopLoader
          color="#fbe400"
          initialPosition={0.08}
          crawlSpeed={200}
          height={3}
          crawl={true}
          showSpinner={false}
          easing="ease"
          speed={200}
          shadow="0 0 10px #fbe400,0 0 5px #ffffb8"
        />
        {MAINTENANCE_MODE ? (
          <MaintenancePage />
        ) : (
          <NextIntlClientProvider messages={messages}>
            <ThemeProviderContext>
              <SkeletonThemeProvider>
                <Layouts>{children}</Layouts>
              </SkeletonThemeProvider>
            </ThemeProviderContext>
          </NextIntlClientProvider>
        )}
        <Analytics />
      </body>
    </html>
  );
};

export default RootLayout;
