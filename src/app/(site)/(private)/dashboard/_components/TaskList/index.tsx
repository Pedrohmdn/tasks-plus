"use client";

import { db } from "@/services/firebaseConnection";
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import { Session } from "next-auth";
import Link from "next/link";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiShare2, FiTrash } from "react-icons/fi";

export interface Task {
  id: string;
  task: string;
  user: string;
  public: string | null;
  created: Date;
}

interface TaskListProps {
  userData: Session | null;
}

export default function TaskList(prop: TaskListProps) {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    if (!prop?.userData?.user?.email) return;

    const queryRef = query(
      collection(db, "tasks"),
      where("user", "==", prop?.userData?.user?.email),
      orderBy("created", "desc"),
    );

    const unsubscribe = onSnapshot(queryRef, (snapshot) => {
      const list: Task[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        task: doc.data().task,
        public: doc.data().public,
        user: doc.data().user,
        created: doc.data().created,
      }));

      setTasks(list);
    });

    return () => unsubscribe();
  }, [prop?.userData?.user?.email]);

  async function deleteTask(taskInfo: Task) {
    try {
      await deleteDoc(doc(db, "tasks", taskInfo.id));
      toast.success(`Tarefa excluída!`);
    } catch (error) {
      toast.error(`Não foi possível excluír a tarefa, tente novamente!`);
      console.error(error);
    }
  }

  async function handleShare(id: string) {
    await navigator.clipboard.writeText(`${window.location.origin}/task/${id}`);
    toast.success("Link copiado");
  }

  return (
    <>
      {tasks.length === 0 && (
        <span className="font-medium text-lg text-neutral-600 text-center">
          Você ainda não tem nenhum tarefa registrada
        </span>
      )}
      {tasks.map((task) => (
        <article
          className="border-2 border-neutral-400 rounded-lg p-4 flex flex-col gap-3.5 "
          key={task.id}
        >
          {task.public && (
            <div className="flex items-center gap-2">
              <label className="bg-blue-500 p-2 text-sm text-text-primary rounded-lg">
                PUBLICA
              </label>
              <button
                className="cursor-pointer"
                onClick={() => handleShare(task.id)}
              >
                <FiShare2 size={20} className="text-blue-500" />
              </button>
            </div>
          )}
          <div className="flex gap-5  items-center justify-between ">
            {task.public ? (
              <Link href={`/task/${task.id}`}>
                <p className="whitespace-pre-wrap">{task.task}</p>
              </Link>
            ) : (
              <p className="whitespace-pre-wrap">{task.task}</p>
            )}
            <button className="cursor-pointer" onClick={() => deleteTask(task)}>
              <FiTrash size={24} className="text-red-500" />
            </button>
          </div>
        </article>
      ))}
    </>
  );
}
