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
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Color, Tag } from "@/types";
import { useState } from "react";

export function AddTag({
  tags,
  onAdd,
}: {
  tags: Tag[];
  onAdd: (title: string, color: Color) => void;
}) {
  const [TagName, setTagName] = useState<string>("");
  const [TagColor, setTagColor] = useState<Color>("#fffff");
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const handleAddingTag = () => {
    if (TagName.length == 0) {
      alert("please fill all infos");
    } else if (
      tags.some((t) => t.name.toUpperCase() == TagName.toUpperCase())
    ) {
      alert("tag name already exists");
    } else {
      onAdd(TagName, TagColor);
      setTagColor("#fffff");
      setTagName("");
      setIsOpen(false);
    }
  };
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <form>
        <DialogTrigger asChild>
          <Button variant="outline">add a new Tag</Button>
        </DialogTrigger>

        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Add a Tag</DialogTitle>
            <DialogDescription>
              here you can add a Tag make sure to fill all the infos
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="tagName">Tag Name</Label>
              <Input
                id="tagName"
                name="tagName"
                placeholder="backend..."
                value={TagName}
                onChange={(e) => setTagName(e.target.value)}
              />
            </Field>

            <Field>
              <Label htmlFor="color">Pick Tag Color</Label>
              <Input
                id="color"
                type="color"
                className="w-12 h-12 p-1 cursor-pointer"
                defaultValue="#8b5cf6"
                value={TagColor}
                onChange={(e) => setTagColor(e.target.value as Color)}
              />
            </Field>
          </FieldGroup>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button onClick={() => handleAddingTag()}>Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
