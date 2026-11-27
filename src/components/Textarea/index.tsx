import { HTMLProps } from "react";

export default function Textarea({ ...rest }: HTMLProps<HTMLTextAreaElement>) {
  return (
    <textarea
      {...rest}
      className="bg-background-secondary rounded-lg min-h-40  text-text-secondary outline-none p-4 resize-none w-full border-2 border-neutral-400"
    ></textarea>
  );
}
