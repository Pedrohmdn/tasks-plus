"use server";
import { addDoc, collection } from "firebase/firestore";
import { db } from "@/services/firebaseConnection";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export interface ActionStatus {
  status: boolean;
  message: string;
}

export async function handleSubmit(data: FormData): Promise<ActionStatus> {
  const task = data.get("task") as string;
  const checkboxPublic = data.get("public");
  if (task.trim() === "")
    return { status: false, message: "Digite uma tarefa válida!" };

  const session = await getServerSession(authOptions);

  if (!session) return { status: false, message: "" };

  try {
    await addDoc(collection(db, "tasks"), {
      task,
      public: checkboxPublic,
      user: session?.user?.email,
      created: new Date(),
    });

    return { status: true, message: "Tarefa registrada com sucesso!" };
  } catch (error) {
    console.error(error);
    return {
      status: false,
      message: "Erro ao registrar a tarefa, tente novamente!",
    };
  }
}
