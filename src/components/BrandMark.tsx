type BrandMarkProps = {
  size?: number
}

export default function BrandMark({ size = 32 }: BrandMarkProps) {
  return (
    <img
      className="brand-mark"
      src="/apple-touch-icon.png"
      alt=""
      width={size}
      height={size}
    />
  )
}
