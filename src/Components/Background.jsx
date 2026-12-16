export default function Background() {
  return (
    <div className="fixed w-full h-lvh -z-10 pointer-events-none">
      <div className="w-full h-full bg-[url('/Map/Junk.webp')] bg-top bg-cover" />
      <div className="absolute bottom-0 w-full h-[50vh] bg-linear-to-b from-black/75 to-[#020202] z-40" />
      <div className="absolute top-0 w-full h-[50vh] bg-linear-to-t from-black/75 to-[#020202] z-40" />{" "}
    </div>
  );
}
