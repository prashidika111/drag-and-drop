import { Card } from "./card";
export function Sidebar() {
  return (
    <div
      className="
        w-[340px]
        h-full
        border-l
        border-white/10
        bg-white/5
        backdrop-blur-2xl
        p-6
        flex
        flex-col
      "
    >
      <div>
        <h1 className="mt-3 text-4xl font-bold text-white">
          Components
        </h1>
      </div>

      <div className="mt-10 flex flex-col gap-5">
        <Card id="Header" title="Header"/>
        <Card id="Image" title="Image"/>
        <Card id="Text" title="Text"/>
        <Card id="Footer" title="Footer"/>
      </div>
    </div>
  );
}
export function Dropped({ item }: { item: any }) 
{
  if (item.type === "Header") 
  {
    return (
      <div className="rounded-xl bg-blue-500 px-6 py-4 text-2xl font-bold text-white h-[55px] w-[240px] flex items-center">
        This is a header.
      </div>
    );
  }
  if (item.type === "Image") 
  {
    return (
      <img
        src="download.jfif"
        alt="Dropped content"
        className="h-[320px] w-[260px] rounded-xl object-cover shadow-2xl"
      />
    );
  }
  if (item.type === "Text") 
  {
    return (
      <div className="h-[45px] w-[240px] overflow-hidden rounded-xl bg-black p-3 text-white flex items-center">
        <marquee>This is a scrolling text</marquee>
      </div>
    );
  }
  return (
    <div className="rounded-xl bg-slate-800 px-6 py-4 text-white h-[50px] w-[160px] flex items-center">
      This is a footer.
    </div>
  );
}