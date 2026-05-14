import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PodcastSEO – Convert Podcast Transcripts into SEO Blog Posts",
  description: "Automatically transform your podcast transcripts into SEO-optimized blog posts with headings, meta tags, and keyword optimization. Perfect for podcasters and content creators."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="056bdd47-e012-47de-bd92-2d6ca6360e22"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
