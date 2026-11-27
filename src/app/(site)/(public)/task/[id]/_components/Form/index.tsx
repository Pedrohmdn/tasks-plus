"use client";
import FormButton from "@/components/Button";
import Textarea from "@/components/Textarea";
import { handleSubmit } from "../../actions";
import toast from "react-hot-toast";
import { Session } from "next-auth";

export default function CommentForm({
  taskId,
  session,
}: {
  taskId: string;
  session: Session | null;
}) {
  async function clientAction(formData: FormData) {
    const result = await handleSubmit(taskId, formData);

    if (result?.status) {
      toast.success(result.message);
    } else {
      toast.error(result.message);
    }
  }

  return (
    <form className=" flex flex-col gap-4 mb-8" action={clientAction}>
      <Textarea
        name="comment"
        id="comment"
        placeholder="Digite seu comentário..."
        required
        disabled={!session ? true : false}
      />
      {!session ? (
        <button
          className="bg-neutral-400 rounded-lg py-2 font-bold text-lg text-white cursor-not-allowed"
          disabled={true}
        >
          Faça o login para enviar um comentário
        </button>
      ) : (
        <FormButton>Enviar comentário</FormButton>
      )}
    </form>
  );
}
