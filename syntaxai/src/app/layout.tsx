import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "SyntaxAI — Learn. Code. Understand.",
  description:
    "A local-first coding learning platform for structured C and Python lessons.",
};

const themeScript = `
  (function () {
    try {
      var savedTheme = localStorage.getItem("syntaxai-theme");
      var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      var isDark = savedTheme === "dark" || (savedTheme !== "light" && prefersDark);
      document.documentElement.classList.toggle("dark", isDark);
    } catch (error) {
      console.warn("SyntaxAI could not initialize the theme.", error);
    }
  })();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full">
        <Navbar />
        <div className="min-h-screen md:ml-[17.5rem]">
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
