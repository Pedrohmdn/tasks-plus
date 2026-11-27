import Header from "@/components/Header";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    template: "Tarefas+ | %s",
    default: "Tarefas+ | Organize suas tarefas de uma forma fácil",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      {children}
    </>
  );
}
