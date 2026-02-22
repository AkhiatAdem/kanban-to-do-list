import { Button } from "@/components/ui/button";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item";
import type { Tag, Task } from "@/types";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
export function ListItem({
  task,
  tags,
  onselect,
}: {
  task: Task;
  tags: Tag[];
  onselect: () => void;
}) {
  let taskTags: Tag[] = [];
  for (let i = 0; i < task.tags.length; i++) {
    for (let j = 0; j < tags.length; j++) {
      if (task.tags[i] === tags[j].id) {
        taskTags.push(tags[j]);
      }
    }
  }
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: task.id });
  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };
  return (
    <Item
      variant="outline"
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={style}
      onClick={onselect}
      className="hover:cursor-grab hover:opacity-75 focus:cursor-grabbing"
    >
      <ItemContent>
        <ItemTitle>{task.title}</ItemTitle>
        <ItemDescription>{task.descreption}</ItemDescription>
        <div className="flex flex-row flex-wrap gap-1">
          {taskTags.map((tag) => {
            return (
              <Button
                style={{ backgroundColor: tag.color }}
                className=" text-[7px] h-5 "
              >
                {tag.name}
              </Button>
            );
          })}
        </div>
      </ItemContent>
    </Item>
  );
}
