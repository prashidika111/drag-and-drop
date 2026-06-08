import { useDraggable } from "@dnd-kit/core";
export function Drag({ id, text }: any) 
{
  const { attributes, listeners, setNodeRef, transform } = useDraggable({id,});
  const style = 
  {
    transform: transform
      ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
      : undefined,
  };
  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={style}
      className="
        rounded-xl
        bg-blue-500
        p-4
        text-white
        cursor-grab
      "
    >
      {text}
    </div>
  );
}
