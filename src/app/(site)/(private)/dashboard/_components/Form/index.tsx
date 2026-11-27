"use client";
import FormButton from "@/components/Button";
import Textarea from "@/components/Textarea";
import { handleSubmit } from "../../actions";
import { useActionState, useEffect } from "react";
import toast from "react-hot-toast";

export default function TaskForm() {
  async function clientAction(formData: FormData) {
    const result = await handleSubmit(formData);

    if (result?.status) {
      toast.success(result.message);
    } else {
      toast.error(result.message);
    }
  }

  return (
    <form className=" flex flex-col gap-4 mb-8" action={clientAction}>
      <Textarea
        name="task"
        id="task"
        placeholder="Digite a sua tarefa..."
        required
      />
      <div className="flex items-center gap-2">
        <input type="checkbox" name="public" id="public" className="h-5 w-5" />{" "}
        <span>Deixar a tarefa pública</span>
      </div>
      <FormButton>Registrar</FormButton>
    </form>
  );
}
