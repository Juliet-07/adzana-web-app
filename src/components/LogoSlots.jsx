/** Placeholder tiles for partner logos. Swap for <img> logos once confirmed. */
export default function LogoSlots({ count }) {
  return Array.from({ length: count }, (_, i) => (
    <div className="logo-tile" key={i}>
      Partner logo
    </div>
  ))
}
