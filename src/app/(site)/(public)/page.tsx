"use cache";
import Image from "next/image";
import heroImage from "../../../../public/assets/hero.png";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/services/firebaseConnection";
import { cacheLife } from "next/cache";

interface HomeProps {
  comments: number;
  tasks: number;
}
async function getStatistics() {
  cacheLife("hours");
  const commentsRef = collection(db, "comments");
  const TasksRef = collection(db, "tasks");

  const comments = await getDocs(commentsRef);
  const tasks = await getDocs(TasksRef);

  return {
    comments: comments.empty ? 0 : comments.size,
    tasks: tasks.empty ? 0 : tasks.size,
  } satisfies HomeProps;
}

export default async function Home() {
  const statistics = await getStatistics();
  return (
    <main className=" bg-background-primary home-page flex items-center justify-center text-text-primary ">
      <section className="flex flex-col gap-10 px-5">
        <div className="max-w-120 object-contain">
          <Image
            src={heroImage}
            alt="Logo hero"
            className="w-[80%] md:w-full mx-auto"
            priority
          />
        </div>
        <div className="flex flex-col gap-6">
          <h2 className="text-center text-2xl md:text-3xl font-bold">
            Sistema feito para você organizar
            <br />
            seus estudos e tarefas
          </h2>
          <div className="flex gap-4  flex-col md:flex-row">
            <div className="bg-background-secondary text-text-secondary rounded-lg px-3.5 py-4 font-bold text-lg w-full text-center transition-transform hover:scale-105">
              <span>+{statistics.tasks} posts</span>
            </div>
            <div className="bg-background-secondary text-text-secondary rounded-lg px-3.5 py-4 font-bold text-lg w-full text-center transition-transform hover:scale-105">
              <span>+{statistics.comments} Comentários</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
