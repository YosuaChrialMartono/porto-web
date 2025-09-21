import { TbGridDots } from "react-icons/tb";

export default function Home() {
  return (
    <div className="p-8 flex flex-col align-middle font-sans min-h-screen bg-black items-center w-screen overflow-hidden">
      <div className="w-full justify-between flex">
        <TbGridDots />
        <TbGridDots />
        <TbGridDots />
      </div>
      <h1 className="text-white font-extrabold uppercase tracking-tight text-[35vw] leading-none cursor-default">YOSUA</h1>
    </div>
  );
}
