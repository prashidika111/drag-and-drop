import { useDroppable, useDraggable } from "@dnd-kit/core";
import { Dropped } from "./sidebar";
import type { DroppedItem } from "../App";
interface CanvasProps 
{
  dropped: DroppedItem[];
}
export function Canvas({ dropped }: CanvasProps) {
  const { setNodeRef: setDroppableRef } = useDroppable({
    id: "canvas",
  });

  return (
    <div
      ref={setDroppableRef}
      className="flex-1 h-full bg-zinc-900 relative overflow-hidden"
    >
      {dropped.map((item) => (
        <DraggableCanvasItem key={item.id} item={item} />
      ))}
    </div>
  );
}
function DraggableCanvasItem({ item }: { item: DroppedItem }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: item.id, 
  });
  const style = {
    position: "absolute" as const,
    left: `${item.x}px`,
    top: `${item.y}px`,
    transform: transform
      ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
      : undefined,
    zIndex: transform ? 50 : 10, 
  };
  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="cursor-grab active:cursor-grabbing touch-none"
    > 
      <Dropped item={item} />
    </div>
  );
}