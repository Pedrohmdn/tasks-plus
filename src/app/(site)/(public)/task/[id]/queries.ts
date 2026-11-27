import { db } from "@/services/firebaseConnection";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import { cacheLife, cacheTag } from "next/cache";
import { Task } from "@/app/(site)/(private)/dashboard/_components/TaskList";

export interface Comment {
  comment: string;
  taskId: string;
  user: string;
  name: string;
  created: Date;
  id: string;
}

export async function getCachedComments(id: string) {
  "use cache";

  cacheTag(`comments-${id}`);

  try {
    const queryRef = query(
      collection(db, "comments"),
      where("taskId", "==", id),
      orderBy("created", "desc"),
    );
    const snapshot = await getDocs(queryRef);

    if (snapshot.empty) {
      return null;
    }

    const comments: Comment[] = snapshot.docs.map((comment) => ({
      comment: comment.data().comment,
      name: comment.data().name,
      user: comment.data().user,
      taskId: comment.data().taskId,
      created: new Date(comment.data().created.seconds * 1000),
      id: comment.id,
    }));

    return comments;
  } catch (error) {
    console.error("Erro ao buscar tarefa:", error);
    return null;
  }
}

export async function getCachedTask(id: string) {
  "use cache";
  cacheLife("seconds");

  try {
    const docRef = doc(db, "tasks", id);
    const snapshot = await getDoc(docRef);

    if (!snapshot.exists()) {
      return null;
    }

    const task: Task = {
      id: snapshot.id,
      task: snapshot.data().task,
      public: snapshot.data().public,
      user: snapshot.data().user,
      created: new Date(snapshot.data().created.seconds * 1000),
    };

    return task;
  } catch (error) {
    console.error("Erro ao buscar tarefa:", error);
    return null;
  }
}
