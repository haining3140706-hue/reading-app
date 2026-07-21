/**
 * Gradient placeholder book cover with emoji + title.
 * @param {object} props
 * @param {object} props.cover { from, to, emoji }
 * @param {string} props.title book title
 * @param {number|string} [props.width='100%']
 * @param {number} [props.height=150]
 */
export default function BookCover({ cover, title, width = '100%', height = 150 }) {
  return (
    <div
      className="flex flex-col items-center justify-center rounded-xl text-white select-none"
      style={{
        width,
        height,
        background: `linear-gradient(150deg, ${cover.from} 0%, ${cover.to} 100%)`,
        boxShadow: 'inset 0 -18px 30px rgba(0,0,0,0.18)',
      }}
      aria-label={`${title}封面`}
    >
      <span style={{ fontSize: height * 0.3, lineHeight: 1 }}>{cover.emoji}</span>
      <span
        className="mt-2 px-2 text-center font-bold"
        style={{ fontSize: Math.max(12, height * 0.09), lineHeight: 1.3 }}
      >
        {title}
      </span>
    </div>
  )
}
