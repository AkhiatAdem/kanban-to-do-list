import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { ListItem } from "./ListItem";
import type { Column, Task, Tag } from "@/types";
export default function KanbanColumn({
  column,
  tasks,
  tags,
  onTaskclick,
}: {
  column: Column;
  tasks: Task[];
  tags: Tag[];
  onTaskclick: (task: Task) => void;
}) {
  const { setNodeRef } = useDroppable({
    id: column.id,
  });

  return (
    <div
      ref={setNodeRef}
      className="flex min-h-svh flex-col gap-1 w-[30%] min-h-[500px]"
    >
      <h1 className="font-bold text-lg mb-4">{column.name}</h1>

      <SortableContext
        id={column.id.toString()}
        items={tasks}
        strategy={verticalListSortingStrategy}
      >
        <div className="flex flex-col gap-2 h-full">
          {tasks.map((task) => (
            <ListItem
              key={task.id}
              task={task}
              tags={tags}
              onselect={() => onTaskclick(task)}
            />
          ))}
        </div>
      </SortableContext>
    </div>
  );
}
