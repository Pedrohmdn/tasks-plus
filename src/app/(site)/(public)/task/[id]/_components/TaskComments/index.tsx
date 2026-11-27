import { getCachedComments } from "../../queries";
import {  Session } from "next-auth";
import DeleteButton from "../DeleteButton";


export default async function TaskComments({ taskId, session }: { taskId: string, session: Session | null }) {
  const comments = await getCachedComments(taskId);
  

  return (
    <section>
      {comments === null ? (
        <span className="font-medium text-lg text-neutral-600 text-center">
          Essa Tarefa ainda não tem nenhum comentário!
        </span>
      ) : (
        <h2 className="text-2xl font-bold mb-8">Todos os Comentários</h2>
      )}
      <div className="flex flex-col gap-4">
        {comments?.map((comment) => (
          <article
            key={comment.id}
            className="flex flex-col gap-4 border-2 border-neutral-400 rounded-lg p-4"
          >
            <div className="flex items-center gap-3">
              <label className="bg-neutral-100 py-1 px-2 rounded-lg">
                {comment.name}
              </label>
              {comment.user === session?.user?.email && (
                <DeleteButton commentId={comment.id} taskId={taskId} />
              )}
            </div>
            <p className="whitespace-pre-wrap">{comment.comment}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
