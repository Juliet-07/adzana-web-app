/** Renders an icon from the shared sprite (see Sprite.jsx). */
export default function Icon({ name, className = 'ico', ...rest }) {
  return (
    <svg className={className} aria-hidden="true" focusable="false" {...rest}>
      <use href={`#i-${name}`} />
    </svg>
  )
}
