import { Task } from "../Task/Task";
import "./Colum.css";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";

export const Colum = ({ tasks }) => {
  return (
    <div className="column">
      <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
        {tasks.map((task) => (
          <Task key={task.id} task={task} />
        ))}
      </SortableContext>
    </div>
  );
};