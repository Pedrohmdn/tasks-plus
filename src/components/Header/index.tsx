"use client";
import Link from "next/link";
import Container from "../Container";
import { signIn, signOut, useSession } from "next-auth/react";

export default function Header() {
  const { data: session, status } = useSession();
  return (
    <header className="bg-background-primary h-20 flex items-center text-text-primary w-full">
      <Container>
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href={"/"}>
              <h1 className="text-3xl font-bold">
                Tarefas <span className="text-red-600">+</span>
              </h1>
            </Link>
            {session?.user && (
              <Link
                href={"/dashboard"}
                className="bg-background-secondary text-text-secondary rounded-full cursor-pointer px-8 h-10 flex items-center justify-center "
              >
                Meu painel
              </Link>
            )}
          </div>
          {status === "loading" ? (
            <></>
          ) : session ? (
            <button
              className="border-2 border-slate-50 rounded-full cursor-pointer px-8 h-10 transition-all hover:bg-background-secondary hover:text-text-secondary"
              onClick={() => signOut()}
            >
              Sair
            </button>
          ) : (
            <button
              className="border-2 border-slate-50 rounded-full cursor-pointer px-8 h-10 transition-all hover:bg-background-secondary hover:text-text-secondary"
              onClick={() => signIn("google")}
            >
              Acessar
            </button>
          )}
        </nav>
      </Container>
    </header>
  );
}
