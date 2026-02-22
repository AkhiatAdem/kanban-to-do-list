import type { Color, Column, Tag, Task } from "./types";

import { useState } from "react";
import { AddTask } from "./components/addTask";
import { AddTag } from "./components/addTag";
import { DndContext, closestCorners } from "@dnd-kit/core";

import type { DragEndEvent } from "@dnd-kit/core";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import type { DragOverEvent } from "@dnd-kit/core";
import KanbanColumn from "./components/column";
import { EditTask } from "./components/editTask";
import {
  useSensor,
  useSensors,
  PointerSensor,
  KeyboardSensor,
} from "@dnd-kit/core";
const columns: Column[] = [
  {
    id: 1,
    name: "To Do",
    tasks: [
      {
        id: 101,
        title: "Setup Authentication",
        descreption: "Implement JWT login and registration flow with Supabase.",
        tags: [1, 2],
      },
      {
        id: 102,
        title: "Landing Page Hero",
        descreption:
          "Create a responsive hero section with a call-to-action button.",
        tags: [3],
      },
      {
        id: 103,
        title: "User Profile Mockups",
        descreption:
          "Design the initial sketches for the user settings dashboard.",
        tags: [4],
      },
    ],
  },
  {
    id: 2,
    name: "In Progress",
    tasks: [
      {
        id: 201,
        title: "Kanban Drag & Drop",
        descreption: "Integrating dnd-kit for moving tasks between columns.",
        tags: [3, 5],
      },
    ],
  },
  {
    id: 3,
    name: "Done",
    tasks: [
      {
        id: 301,
        title: "Initial Repo Setup",
        descreption: "Configured Vite, Tailwind CSS, and Shadcn UI.",
        tags: [6],
      },
      {
        id: 302,
        title: "Color Palette Selection",
        descreption:
          "Define primary and secondary brand colors in tailwind.config.ts",
        tags: [4],
      },
    ],
  },
];

let tags: Tag[] = [
  { id: 4, name: "Design", color: "#8b5cf6" },
  { id: 6, name: "DevOps", color: "#64748b" },
  { id: 5, name: "Interactive", color: "#f59e0b" },
  { id: 3, name: "Frontend", color: "#10b981" },
  { id: 2, name: "High Priority", color: "#ef4444" },
  { id: 1, name: "Backend", color: "#3b82f6" },
];

function App() {
  const [tasks, setTasks] = useState(columns);
  const [Tags, setTags] = useState(tags);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5, // Drag only starts after moving 5px
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );
  function handleAddTask(title: string, desc: string, selectedTags: number[]) {
    const newTasks = tasks.map((col, index) => {
      if (index === 0) {
        return {
          ...col,
          tasks: [
            ...col.tasks,
            {
              id: Date.now(),
              title: title,
              descreption: desc,
              tags: selectedTags,
            },
          ],
        };
      }
      return col;
    });
    setTasks(newTasks);
  }
  function handleAddingTag(title: string, color: Color) {
    let tempTags = [...Tags];
    tempTags.push({ id: Date.now(), name: title, color: color });
    setTags(tempTags);
    console.log(Tags);
  }
  function handleEditingTask(updatedTask: Task, targetColumnId: number) {
    setTasks((prevColumns) => {
      const sourceColumn = prevColumns.find((col) =>
        col.tasks.some((t) => t.id === updatedTask.id)
      );

      if (!sourceColumn) return prevColumns;

      if (sourceColumn.id === targetColumnId) {
        return prevColumns.map((col) => {
          if (col.id === targetColumnId) {
            return {
              ...col,
              tasks: col.tasks.map((t) =>
                t.id === updatedTask.id ? updatedTask : t
              ),
            };
          }
          return col;
        });
      }

      return prevColumns.map((col) => {
        if (col.id === sourceColumn.id) {
          return {
            ...col,
            tasks: col.tasks.filter((t) => t.id !== updatedTask.id),
          };
        }

        if (col.id === targetColumnId) {
          return {
            ...col,
            tasks: [...col.tasks, updatedTask],
          };
        }
        return col;
      });
    });
  }
  function handleDeletingTask(taskId: number) {
    setTasks((prevColumns) => {
      return prevColumns.map((col) => {
        const taskExists = col.tasks.some((t) => t.id === taskId);

        if (taskExists) {
          return {
            ...col,
            tasks: col.tasks.filter((t) => t.id !== taskId),
          };
        }

        return col;
      });
    });
  }

  const findColumn = (id: number | string, columns: Column[]) => {
    if (columns.find((col) => col.id === id))
      return columns.find((col) => col.id === id);

    return columns.find((col) => col.tasks.some((t) => t.id === id));
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const activeCol = findColumn(active.id, tasks);
    const overCol = findColumn(over.id, tasks);

    if (!activeCol || !overCol || activeCol.id === overCol.id) return;

    setTasks((prev) => {
      const activeIndex = activeCol.tasks.findIndex((t) => t.id === active.id);
      const overIndex = overCol.tasks.findIndex((t) => t.id === over.id);
      let newIndex: number;
      if (overIndex < 0) {
        newIndex = overCol.tasks.length;
      } else {
        newIndex = overIndex;
      }

      return prev.map((col) => {
        if (col.id === activeCol.id) {
          const newTasks = [...col.tasks];
          newTasks.splice(activeIndex, 1);
          return { ...col, tasks: newTasks };
        }
        if (col.id === overCol.id) {
          const newTasks = [...col.tasks];
          newTasks.splice(newIndex, 0, activeCol.tasks[activeIndex]);
          return { ...col, tasks: newTasks };
        }
        return col;
      });
    });
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeCol = findColumn(active.id, tasks);
    const overCol = findColumn(over.id, tasks);

    if (activeCol && overCol && activeCol.id === overCol.id) {
      const oldIndex = activeCol.tasks.findIndex((t) => t.id === active.id);
      const newIndex = overCol.tasks.findIndex((t) => t.id === over.id);

      if (oldIndex !== newIndex) {
        setTasks((prev) =>
          prev.map((col) =>
            col.id === activeCol.id
              ? { ...col, tasks: arrayMove(col.tasks, oldIndex, newIndex) }
              : col
          )
        );
      }
    }
  };

  return (
    <>
      <div className="py-7 w-[100vw] gap-6 flex justify-center">
        <AddTask tags={Tags} onAdd={handleAddTask} />
        <AddTag tags={Tags} onAdd={handleAddingTag} />
      </div>
      <div className="flex flex-row gap-1 items-center justify-center w-[100vw]">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragEnd={handleDragEnd}
          onDragOver={handleDragOver}
        >
          {tasks.map((column) => {
            return (
              <KanbanColumn
                column={column}
                tasks={column.tasks}
                tags={Tags}
                onTaskclick={(task) => {
                  setSelectedTask(task);
                  console.log(task);
                }}
              />
            );
          })}
        </DndContext>
      </div>
      {selectedTask ? (
        <EditTask
          open={!!selectedTask}
          task={selectedTask}
          tags={Tags}
          onEdit={handleEditingTask}
          columnId={findColumn(selectedTask.id, tasks)?.id || 0}
          onClose={() => setSelectedTask(null)}
          onDelete={handleDeletingTask}
        />
      ) : null}
    </>
  );
}

export default App;
