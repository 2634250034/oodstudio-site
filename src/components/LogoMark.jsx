/**
 * Oodstudio brand mark: a light rounded tile with two knocked-out bars.
 * Proportions match the Figma nodes "Nav / Logo outer" + cut 1/cut 2 (20×20, r6).
 */
export default function LogoMark({ size = 20, cutFill = 'var(--bg)' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="20" height="20" rx="6" fill="var(--fg)" />
      <rect x="3" y="5" width="14" height="3" rx="1.5" fill={cutFill} />
      <rect x="3" y="11" width="10" height="3" rx="1.5" fill={cutFill} />
    </svg>
  )
}
