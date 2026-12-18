const PIECES = ["🎉", "⭐", "🎊", "✨", "🌟", "🎈"];

export default function Confetti({ count = 18 }) {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-30">
      {Array.from({ length: count }, (_, k) => (
        <span
          key={k}
          className="fall absolute top-0 text-2xl sm:text-3xl"
          style={{
            left: `${(k * 97) % 100}%`,
            animationDelay: `${(k % 6) * 0.35}s`,
            animationDuration: `${2.6 + (k % 4) * 0.55}s`,
          }}
        >
          {PIECES[k % PIECES.length]}
        </span>
      ))}
    </div>
  );
}
