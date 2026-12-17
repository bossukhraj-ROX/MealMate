type FoodImageProps = {
  name: string
  alt: string
  className?: string
  priority?: boolean
}

export default function FoodImage({ name, alt, className, priority = false }: FoodImageProps) {
  return (
    <picture>
      <source srcSet={`/images/${name}.webp`} type="image/webp" />
      <img
        src={`/images/${name}.jpg`}
        alt={alt}
        className={`block w-full ${className ?? ''}`}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
      />
    </picture>
  )
}
