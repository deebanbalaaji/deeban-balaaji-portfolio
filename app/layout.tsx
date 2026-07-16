import type { Metadata } from "next";
import { Geist, Geist_Mono, Miss_Fajardose } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const wordmark = Miss_Fajardose({ variable: "--font-wordmark", weight: "400", subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const image = `${protocol}://${host}/og.png`;
  const title = "Deeban Balaaji Thiruvarul · Engineering Portfolio";
  const description = "Aeronautical engineer and multidisciplinary designer combining UAV research, product design and structured project delivery.";

  return {
    title,
    description,
    openGraph: { title, description, type: "website", images: [{ url: image, width: 1672, height: 941 }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

const themeScript = `
  (() => {
    try {
      const mode = localStorage.getItem('portfolio-theme') || 'system';
      const resolved = mode === 'system'
        ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
        : mode;
      document.documentElement.dataset.theme = resolved;
      document.documentElement.dataset.themeMode = mode;
    } catch (_) {}
  })();
`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body className={`${geistSans.variable} ${geistMono.variable} ${wordmark.variable}`} suppressHydrationWarning>{children}</body>
    </html>
  );
}
