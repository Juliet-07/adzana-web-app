export default function Logo({ label = 'Adzana' }) {
  return (
    <svg className="logo" role="img" aria-label={label}>
      <use href="#adzana-wordmark" />
    </svg>
  )
}
