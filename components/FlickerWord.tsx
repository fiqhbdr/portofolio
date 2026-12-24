// Letters flicker like a dying neon sign: mostly lit, with irregular drop-outs.
// Pure CSS keyframes; timings are hand-picked per index so the letters never
// fail in sync. Each word is nowrap so the browser can only break at spaces,
// not between two inline-block letters.
const BROKEN = new Set([2, 9]);

export default function FlickerWord({ text }: { text: string }) {
  let index = 0;
  const words = text.split(" ");

  return (
    <span className="text-accent [text-shadow:0_0_22px_rgba(168,216,255,0.45)]">
      {words.map((word, wi) => (
        <span key={wi}>
          <span className="inline-block whitespace-nowrap">
          {word.split("").map((ch) => {
            const i = index++;
            return (
              <span
                key={i}
                className={`inline-block ${
                  BROKEN.has(i) ? "animate-flicker-broken" : "animate-flicker"
                }`}
                style={{
                  animationDelay: `${(i * 0.37) % 2.1}s`,
                  animationDuration: `${4.2 + (i % 3) * 0.9}s`,
                }}
              >
                {ch}
              </span>
            );
          })}
          </span>
          {wi < words.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}
