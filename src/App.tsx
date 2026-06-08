import { DndContext } from "@dnd-kit/core";
import type { DragEndEvent } from "@dnd-kit/core";
import { useState } from "react";
import { Sidebar } from "./components/sidebar";
import { Canvas } from "./components/canvas";
export interface DroppedItem 
{
  id: number;
  type: string;
  x: number;
  y: number;
}
export default function App() 
{
  const [dropped, setDropped] = useState<DroppedItem[]>([]);
  function handleDragEnd(event: DragEndEvent) 
  {
    const { over, active, delta } = event;
    if (!over || over.id !== "canvas") return;
    const activeId = active.id;
    if (typeof activeId === "number") 
    {
      setDropped((prev) =>
        prev.map((item) =>
          item.id === activeId
            ? { ...item, x: item.x + delta.x, y: item.y + delta.y } 
            : item
        )
      );
    } 
    else 
    {
      const canvasRect = over.rect;
      const activeRect = active.rect.current.translated;
      if (!canvasRect || !activeRect) return;
      const newItem: DroppedItem = 
      {
        id: Date.now(),
        type: String(activeId),
        x: activeRect.left - canvasRect.left,
        y: activeRect.top - canvasRect.top,
      };
      setDropped((prev) => [...prev, newItem]);
    }
  }
  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="h-screen w-screen flex bg-zinc-950 overflow-hidden select-none">
        <Canvas dropped={dropped} />
        <Sidebar />
      </div>
    </DndContext>
  );
}