import type { Metadata, Viewport } from "next";
import { Orbitron } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { INSTALL_CAPTURE_SCRIPT } from "@/lib/install-script";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

const APP_NAME = "SagDoch";
const APP_DEFAULT_TITLE = "SagDoch - Partyspiele";
const APP_TITLE_TEMPLATE = "%s - SagDoch";
const APP_DESCRIPTION =
  "Verschiedene Partyspiele wie Wahrheit oder Pflicht, Ich hab noch nie, und mehr für deine nächste Party";

export const metadata: Metadata = {
  applicationName: APP_NAME,
  title: {
    default: APP_DEFAULT_TITLE,
    template: APP_TITLE_TEMPLATE,
  },
  description: APP_DESCRIPTION,
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: APP_NAME, // Name unter dem Icon auf dem iPhone
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: "website",
    siteName: APP_NAME,
    title: {
      default: APP_DEFAULT_TITLE,
      template: APP_TITLE_TEMPLATE,
    },
    description: APP_DESCRIPTION,
  },
  twitter: {
    card: "summary",
    title: {
      default: APP_DEFAULT_TITLE,
      template: APP_TITLE_TEMPLATE,
    },
    description: APP_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#0F0F1B",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  // Die Tastatur legt sich über den Inhalt, nichts springt (siehe LOCKED.md)
  interactiveWidget: "overlays-content",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" dir="ltr" suppressHydrationWarning={true}>
      <head>
        <meta
          name="google-site-verification"
          content="pwT4xGmw1yQ0vLmlGRXKJVgSY8YKM3zydN1sSofkZ8g"
        />
      </head>
      <body className={orbitron.variable}>
        {/* Installieren-Dialog überall abfangen: Landingpage und Pause-Screen bieten ihn an. */}
        <script dangerouslySetInnerHTML={{ __html: INSTALL_CAPTURE_SCRIPT }} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
