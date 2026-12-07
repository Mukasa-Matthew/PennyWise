type BrandMarkProps = {
  size?: number
}

// PennyWise mark: a "P" whose bowl is a coin.
function BrandMark({ size = 18 }: BrandMarkProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M7 20.5V4" strokeWidth="2.6" />
      <circle cx="12.75" cy="9.75" r="5.75" strokeWidth="2.6" />
      <path d="M12.75 7.75v4" strokeWidth="1.8" />
    </svg>
  )
}

export default BrandMark
