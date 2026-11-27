"use client";
import toast from "react-hot-toast";
import { FaTrash } from "react-icons/fa";
import { deleteComment } from "../../actions";

export default function DeleteButton({
  commentId,
  taskId,
}: {
  commentId: string;
  taskId: string;
}) {
  async function clientAction(commentId: string, taskId: string) {
    const result = await deleteComment(commentId, taskId);

    if (result?.status) {
      toast.success(result.message);
    } else {
      toast.error(result.message);
    }

    
  }

  return (
    <button
      className="cursor-pointer"
      onClick={() => clientAction(commentId, taskId)}
    >
      <FaTrash size={18} className="text-red-600" />
    </button>
  );
}
