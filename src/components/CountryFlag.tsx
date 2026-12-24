import Flag from './Flag'

export default function CountryFlag({
  code,
  label,
}: {
  code: string
  label: string
}) {
  return (
    <span className="country-flag" title={label}>
      <Flag code={code} />
      <span className="sr-only">{label}</span>
    </span>
  )
}
