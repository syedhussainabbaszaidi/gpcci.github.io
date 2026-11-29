import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ClientEffects from "@/components/ClientEffects";
import { assetPath } from "@/lib/pages";

export const metadata: Metadata = {
  metadataBase: new URL("https://gpcci.com.pk"),
  title: "GPCCI – German Pakistan Chamber of Commerce & Industry",
  description:
    "The German-Pakistan Chamber of Commerce & Industry (GPCCI) promotes trade, economic, and commercial relations between Germany and Pakistan.",
  icons: {
    icon: assetPath("/assets/icons/gpcci-favicon.png"),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href={assetPath("/assets/css/bootstrap.min.css")} />
        <link rel="stylesheet" href={assetPath("/assets/css/bootstrap-icons.min.css")} />
        <link rel="stylesheet" href={assetPath("/assets/css/style.css")} />
      </head>
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
        <ClientEffects />
      </body>
    </html>
  );
}
