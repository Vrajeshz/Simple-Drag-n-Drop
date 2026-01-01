import "./Task.css";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

export const Task = ({ task }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    padding: "14px",
    margin: "8px 0",
    background: isDragging ? "#e0f2fe" : "#fff",
    borderRadius: "10px",
    boxShadow: isDragging
      ? "0 8px 20px rgba(0,0,0,0.25)"
      : "0 2px 5px rgba(0,0,0,0.15)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    cursor: "grab",
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="task"
      {...attributes}
      {...listeners}
    >
      {task.content}
    </div>
  );
};
