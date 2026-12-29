/** Text that `HeroTyping` types out. Lower orders come first. */
export function Typed({ order, children }: { order: number; children: string }) {
  return (
    <span data-typed={order}>
      {[...children].map((letter, index) => (
        <span key={index} className="untyped">
          {letter}
        </span>
      ))}
    </span>
  );
}

/** The same for text inside a drawing, which needs a drawn cursor. */
export function TypedLabel({ order, x, y, children }: { order: number; x: number; y: number; children: string }) {
  return (
    <>
      <text data-typed={order} x={x} y={y} textAnchor="middle" fontSize={10} fontWeight={500} className="font-display">
        {[...children].map((letter, index) => (
          <tspan key={index} className="untyped">
            {letter}
          </tspan>
        ))}
      </text>
      <rect y={y - 8.5} width={1.1} height={10.5} visibility="hidden" className="typed-caret" />
    </>
  );
}
