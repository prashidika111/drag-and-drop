export function Dropped({ item }: any) 
{
  if (item.type === "Header") 
  {
    return (
      <div
        className="
          rounded-xl
          bg-blue-500
          px-6
          py-4
          text-2xl
          font-bold
          text-white
          h-[55px]
          w-[240px]
        "
      >
        This is a header.
      </div>
    );
  }
  if (item.type === "Image") 
  {
    return (
      <img
        src="download.jfif"
        className="
          h-[320px]
          w-[260px]
          rounded-xl
          object-cover
        "
      />
    );
  }
  if (item.type === "Text") 
  {
    return (
      <div
        className="
          h-[45px]
          w-[240px]
          overflow-hidden
          rounded-xl
          bg-black
          p-4
          text-white
        "
      >
        <marquee>This is a scrolling text</marquee>
      </div>
    );
  }
  return (
    <div
      className="
        rounded-xl
        bg-slate-800
        px-6
        py-4
        text-white
        h-[50px]
        w-[160px]
      "
    >
      This is a footer.
    </div>
  );
}
