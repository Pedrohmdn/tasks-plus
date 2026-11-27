import React from "react";
import { useFormStatus } from "react-dom";

export default function FormButton({
  children,
}: {
  children: React.ReactNode;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      className="bg-blue-500 rounded-lg py-2 font-bold text-lg cursor-pointer text-white disabled:cursor-not-allowed "
      disabled={pending}
    >
      {pending ? "Salvando..." : children}
    </button>
  );
}
