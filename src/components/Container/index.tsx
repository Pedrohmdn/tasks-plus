import { ReactNode } from "react";

export default function Container({ children }: { children: React.ReactNode }) {
  return <div className="max-w-300 w-full mx-auto px-5">{children}</div>;
}
