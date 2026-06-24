import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import ChunkErrorGuard from "./components/ChunkErrorGuard";
import { AppProvider } from "./context/AppContext";

export const metadata: Metadata = {
  title: "Kambala | Professional Portfolio & Dashboard",
  description: "Welcome to Kambala, a premium interactive portfolio showcasing skills, certificates, and professional brand settings.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased font-sans">
      <body className="min-h-full flex flex-col bg-background text-foreground" suppressHydrationWarning>
        <AppProvider>
          <ChunkErrorGuard />
          <Navbar />
          <main className="flex flex-col flex-1">{children}</main>
        </AppProvider>
      </body>
    </html>
  );
}
