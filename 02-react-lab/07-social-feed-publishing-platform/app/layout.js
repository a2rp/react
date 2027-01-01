// layout.js - Provides the shared Fieldnote navigation, page frame, and metadata.
import { Header } from "@/components/header/index.jsx";
import { Footer } from "@/components/footer/index.jsx";
import "./globals.css";
import styles from "./layout.module.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata = {
    metadataBase: new URL(siteUrl),
    title: { default: "Fieldnote | A thoughtful publishing space", template: "%s | Fieldnote" },
    description: "A local-first publishing community for useful ideas, thoughtful replies, and small conversations.",
    openGraph: { title: "Fieldnote | A thoughtful publishing space", description: "A local-first publishing community for useful ideas and small conversations.", images: ["/preview.png"] },
    twitter: { card: "summary_large_image", title: "Fieldnote | A thoughtful publishing space", description: "A local-first publishing community for useful ideas and small conversations.", images: ["/preview.png"] },
};

export const runtime = "nodejs";

export default async function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                <div className={styles.site}>
                    <Header />
                    {children}
                    <Footer />
                </div>
            </body>
        </html>
    );
}
