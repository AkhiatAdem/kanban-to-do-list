import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Tag } from "@/types";
import { useState } from "react";

export function AddTask({
  tags,
  onAdd,
}: {
  tags: Tag[];
  onAdd: (title: string, desc: string, selectedTags: number[]) => void;
}) {
  const [selectedIds, setselectedIds] = useState<number[]>([]);
  const [TaskName, setTaskName] = useState<string>("");
  const [TaskDesc, setTaskDesc] = useState<string>("");
  const [isOpen, setIsOpen] = useState<boolean>(false);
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
  const handleAddingTask = () => {
    if (TaskName.length == 0 || TaskDesc.length == 0) {
      alert("please fill all infos");
    } else {
      onAdd(TaskName, TaskDesc, selectedIds);
      setTaskDesc("");
      setTaskName("");
      setselectedIds([]);
      setIsOpen(false);
    }
  };
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <form>
        <DialogTrigger asChild>
          <Button variant="outline">add a new task</Button>
        </DialogTrigger>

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
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button onClick={() => handleAddingTask()}>Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
