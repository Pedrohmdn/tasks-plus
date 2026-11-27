"use server";

import { ActionStatus } from "@/app/(site)/(private)/dashboard/actions";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { db } from "@/services/firebaseConnection";
import { addDoc, collection, deleteDoc, doc, getDoc } from "firebase/firestore";
import { getServerSession } from "next-auth";
import { updateTag } from "next/cache";

export async function handleSubmit(
  taskId: string,
  data: FormData,
): Promise<ActionStatus> {
  const comment = data.get("comment") as string;

  if (comment.trim() === "")
    return { status: false, message: "Digite um comentário válido!" };

  const session = await getServerSession(authOptions);

  if (!session) return { status: false, message: "" };

  try {
    const response = await getDoc(doc(db, "tasks", taskId));

    if (!response.exists()) {
      return {
        status: false,
        message:
          "A tarefa foi deletada pelo usuário. Não é possível fazer um novo comentário",
      };
    }
    await addDoc(collection(db, "comments"), {
      comment,
      taskId,
      user: session.user?.email,
      name: session.user?.name,
      created: new Date(),
    });
    updateTag(`comments-${taskId}`);

    return { status: true, message: "Comentário enviado com sucesso!" };
  } catch (error) {
    console.error(error);
    return {
      status: false,
      message: "Erro ao enviar o comentário, tente novamente!",
    };
  }
}

export async function deleteComment(
  commentId: string,
  taskId: string,
): Promise<ActionStatus> {
  try {
    await deleteDoc(doc(db, "comments", commentId));
    updateTag(`comments-${taskId}`);
    return {
      status: true,
      message: "Comentário deletado",
    };
  } catch (error) {
    console.error(error);
    return {
      status: true,
      message: "Não foi possível deletar o Comentário, tente novamente!",
    };
  }
}
