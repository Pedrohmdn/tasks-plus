import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import type { Task } from "@/app/(site)/(private)/dashboard/_components/TaskList";
import Container from "@/components/Container";
import CommentForm from "./_components/Form";
import TaskComments from "./_components/TaskComments";
import { getCachedTask } from "./queries";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { connection } from "next/server";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const task = await getCachedTask(id);

  if (!task || !task.public) {
    return {
      title: "Tarefa não encontrada",
    };
  }

  const formattedTitle =
    task.task.length > 50 ? `${task.task.slice(0, 50)}...` : task.task;

  return {
    title: formattedTitle,
    description: `Detalhes da tarefa criada por ${task.user.split(/[.\-_@]/)[0]}`,
  };
}

async function TaskDetail({ params }: Props) {
  const { id } = await params;
  const userTask = await getCachedTask(id);

  if (!userTask || !userTask.public) {
    redirect("/");
  }
  
  await connection();
  const session = await getServerSession(authOptions);

  return (
    <main className="pb-16">
      <Container>
        <div className="flex flex-col pt-14">
          <h2 className="text-4xl font-bold mb-6">Tarefa</h2>
          <article className="border-2 border-neutral-400 rounded-lg p-4">
            <h1 className="whitespace-pre-wrap w-full ">{userTask.task}</h1>
          </article>
          <section className="flex flex-col mt-12 gap-6 mb-10">
            <h2 className="text-2xl font-bold">Deixar comentário</h2>
            <CommentForm taskId={id} session={session} />
          </section>
          <Suspense fallback={<p>Carregando Comentários...</p>}>
            <TaskComments taskId={id} session={session} />
          </Suspense>
        </div>
      </Container>
    </main>
  );
}

export default function Task({ params }: Props) {
  return (
    <Suspense fallback={
        <p className="text-center text-lg font-medium">
          Carregando Tarefa...
        </p>
      }>
      <TaskDetail params={params} />
    </Suspense>
  );
}
