import paths from "./icon-paths.json";

export type IconName = keyof typeof paths | "facebook";

export function Icon({ name }: { name: IconName }) {
  if (name === "facebook") {
    return <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 22V13h3l.6-4H14V7q0-2 2-2h2V2h-3q-5 0-5 5v2H7v4h3v9Z" /></svg>;
  }
  const solid = name === "play" || name === "pause";
  return (
    <svg className={`icon ${name}`} viewBox="0 0 24 24" aria-hidden="true"
      fill={solid ? "currentColor" : "none"} stroke="currentColor"
      strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}
