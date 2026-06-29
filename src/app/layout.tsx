import "@/styles/globals.css";

import { Metadata } from "next";
import { Layout } from "@/components/layout";

export const metadata: Metadata = {
    title: 'Site.Set',
    description: 'Venda seus produtos como afiliado em um único lugar',
    robots: 'index, follow',
    openGraph: {
        title: 'Site.Set',
        description: 'Venda seus produtos como afiliado em um único lugar',
        url: 'https:// urldosite /og-image.jpg',
        siteName: 'Site.Set',
        locale: 'pt-BR',
        type: 'website',
        images: [
            {
                url: 'https:// urldosite /og-image.jpg',
                width: 800,
                height: 600,
                alt: 'Site.Set'
            }
        ]
    }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
