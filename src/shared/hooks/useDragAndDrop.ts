import { useState } from "react";
import { useLocalStorage } from "./useLocalStorage";

const options = ["1", "2", "3", "4", "5", "6", "7", "8"];
const defaultSelected = {
  "1": false,
  "2": false,
  "3": false,
  "4": false,
  "5": false,
  "6": false,
  "7": false,
  "8": false,
};

export const useDragAndDrop = () => {
  const [saveSelected, setSave] = useLocalStorage<Record<string, boolean>>("saveSelected", defaultSelected);
  const [selected, setSelected] = useState<Record<string, boolean>>(saveSelected || defaultSelected);
  const [draggedItem, setDraggedItem] = useState<string>("");

  const handleDragStart = (item: string) => (e: React.DragEvent<HTMLDivElement>) => {
    setDraggedItem(item);
    e.dataTransfer.setDragImage(new Image(), 0, 0);
  };

  const handleDrop = (item: string) => (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDraggedItem("");
    if (!draggedItem && item.slice(-1) === draggedItem.slice(-1)) return;
    setSelected((prev) => ({ ...prev, [item.slice(-1)]: true }));
    setSave({ ...selected, [item.slice(-1)]: true });
  };

  const onRemove = (item: string) => {
    setSelected((prev) => ({ ...prev, [item]: false }));
    setSave({ ...selected, [item.slice(-1)]: true });
  };

  const onReset = () => {
    setSave(defaultSelected);
    setSelected(defaultSelected);
  };

  return { options, selected, draggedItem, handleDragStart, handleDrop, onRemove, onReset };
};
