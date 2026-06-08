import { useDraggable } from "@dnd-kit/core";
interface CardProps 
{
  id: string;
  title: string;
  description?: string;
}
export function Card({ id, title, description }: CardProps) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: id,
  });
  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined;
  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="
        p-4 
        bg-white/10 
        hover:bg-white/15 
        border 
        border-white/10 
        rounded-xl 
        cursor-grab 
        active:cursor-grabbing 
        transition-colors
        text-white
      "
    >
      <h3 className="font-semibold text-lg">{title}</h3>
      {description && <p className="text-xs text-white/60 mt-1">{description}</p>}
    </div>
  );
}