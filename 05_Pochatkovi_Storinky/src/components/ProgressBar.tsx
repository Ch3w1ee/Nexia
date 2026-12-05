export default function ProgressBar({ label, value, max }: { label: string; value: number; max: number }) {
  return (
    <div className="progress-copy">
      <div className="progress-label">
        <span>{label}</span>
        <span>{value} / {max} XP</span>
      </div>
      <progress aria-label={label} value={value} max={max} />
    </div>
  )
}
