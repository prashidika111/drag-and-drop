export function Overlay({type}: any)
{
  return (
    <div
      className="
        scale-110
        rounded-3xl
        border
        border-cyan-400/30
        bg-cyan-500/20
        px-10
        py-6
        text-2xl
        font-bold
        text-white
        shadow-2xl
        shadow-cyan-500/30
        backdrop-blur-xl
      "
    >
      {type}
    </div>
  );
}