import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { editTask } from "@/types";
import { useState } from "react";

export function EditTask({
  task,
  tags,
  open,
  onEdit,
  onClose,
  columnId,
  onDelete,
}: editTask) {
  const [selectedIds, setselectedIds] = useState<number[]>([...task.tags]);
  const [TaskName, setTaskName] = useState<string>(task.title);
  const [TaskDesc, setTaskDesc] = useState<string>(task.descreption);
  const [isOpen, setIsOpen] = useState<boolean>(open);
  const [selectedValue, setSelectedValue] = useState<string>(
    columnId.toString()
  );
  const handleCheckedChange = (tagId: number, isChecked: boolean) => {
    let updatedIds;
    if (isChecked) {
      updatedIds = [...selectedIds, tagId];
    } else {
      updatedIds = selectedIds.filter((id) => id !== tagId);
    }
    console.log(updatedIds);
    setselectedIds(updatedIds);
  };

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) onClose();
  };

  const handleEditingTask = () => {
    onEdit(
      {
        id: task.id,
        title: TaskName,
        descreption: TaskDesc,
        tags: selectedIds,
      },
      Number(selectedValue)
    );
    onClose();
  };
  const handleDeletingTasl = () => {
    onDelete(task.id);
    onClose();
  };
  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <form>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Add a task</DialogTitle>
            <DialogDescription>
              here you can add a task make sure to fill all the infos
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="taskName">Task Name</Label>
              <Input
                id="taskName"
                name="taskName"
                placeholder="fix a bug..."
                value={TaskName}
                onChange={(e) => setTaskName(e.target.value)}
              />
            </Field>
            <Field>
              <Label htmlFor="descreption">descreption</Label>
              <Input
                id="descreption"
                name="descreption"
                placeholder="bla bla"
                value={TaskDesc}
                onChange={(e) => setTaskDesc(e.target.value)}
              />
            </Field>
            <Field>
              <Label htmlFor="status">status</Label>
              <Select
                onValueChange={(value) => setSelectedValue(value)}
                defaultValue={columnId.toString()}
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select a status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">To Do</SelectItem>
                  <SelectItem value="2">In Progress</SelectItem>
                  <SelectItem value="3">Done</SelectItem>
                </SelectContent>
              </Select>
            </Field>

            <Field>
              <Label htmlFor="tags">Tags</Label>
              <div className="flex flex-row flex-wrap gap-x-4 gap-y-2 mb-7">
                {tags.map((tag) => {
                  return (
                    <div className="flex gap-1">
                      <Label>{tag.name}</Label>
                      <Checkbox
                        id={`tag-${tag.id}`}
                        checked={selectedIds.includes(tag.id)}
                        onCheckedChange={(checked) =>
                          handleCheckedChange(tag.id, !!checked)
                        }
                      />
                    </div>
                  );
                })}
              </div>
            </Field>
          </FieldGroup>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
            </DialogClose>
            <Button onClick={handleEditingTask}>Save changes</Button>
            <Button className="bg-red-500" onClick={handleDeletingTasl}>
              Delete Task
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
