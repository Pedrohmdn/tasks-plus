import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "../styles/globals.css";
import { SessionProvider } from "@/components/SessionProvider";
import { Toaster } from "react-hot-toast";

const roboto = Roboto({
  subsets: ["latin-ext"],
  variable: "--font-roboto",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Tarefas+ | Organize suas tarefas de uma forma fácil",
  description: "Organize suas tarefas",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`h-full antialiased ${roboto.variable}`}>
      <body className="min-h-full flex flex-col">
        <Toaster position="bottom-right" reverseOrder={false} />
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}
