import { company } from "@/lib/company";

export function Brand() {
  const rows = [8, 18, 28];
  const columns = [8.5, 19.5];
  const holes = rows.flatMap(y => columns.map(x => `M${x - 3.8} ${y}a3.8 3.8 0 1 0 7.6 0a3.8 3.8 0 1 0-7.6 0`)).join("");
  const strokes = rows.flatMap(y => columns.map(x => `M${x - 3} ${y + 3}l6-6`)).join("");
  return (
    <>
      <svg viewBox="0 0 28 36" className="mark" fill="currentColor" aria-hidden="true">
        <path fillRule="evenodd" d={`M4 0h20q4 0 4 4v28q0 4-4 4H4q-4 0-4-4V4q0-4 4-4Z${holes}`} />
        <path stroke="currentColor" strokeWidth="1.45" d={strokes} />
      </svg>
      <span>{company.name}</span>
    </>
  );
}
