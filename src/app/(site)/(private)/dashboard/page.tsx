import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import Container from "@/components/Container";
import TaskList from "./_components/TaskList";

import type { Metadata } from "next";
import TaskForm from "./_components/Form";
import { connection } from "next/server";

export const metadata: Metadata = {
  title: "Meu Painel de Tarefas",
};

async function PrivateContent() {
  await connection();
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/");
  }

  return (
    <main className="flex flex-col gap-16 bg-background-secondary min-h-screen pb-16">
      <div className="bg-background-primary text-text-primary">
        <Container>
          <div className="flex flex-col pt-14">
            <h2 className="text-4xl font-bold mb-6">Qual é sua tarefa?</h2>
            <TaskForm />
          </div>
        </Container>
      </div>

      <Container>
        <h2 className="text-4xl font-bold mb-6 text-center">Minhas Tarefas</h2>

        <section className="flex flex-col gap-4">
          <TaskList userData={session} />
        </section>
      </Container>
    </main>
  );
}

export default function Dashboard() {
  return (
    <Suspense
      fallback={
        <p className="text-center text-lg font-medium">
          Carregando Dashboard...
        </p>
      }
    >
      <PrivateContent />
    </Suspense>
  );
}
