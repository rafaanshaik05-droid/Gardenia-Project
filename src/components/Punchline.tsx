/** One of the campaign lines. Each sentence stays whole, so a line only ever breaks between them. */
export function Punchline({ children, className = "" }: { children: string; className?: string }) {
  return (
    <p className={`text-balance text-lg leading-relaxed md:text-xl ${className}`}>
      {(children.match(/[^.?]+[.?]?/g) ?? []).map((s) => <span key={s} className="mr-[0.3em] inline-block last:mr-0">{s.trim()}</span>)}
    </p>
  );
}
