const flags: Record<string, JSX.Element> = {
  IN: (
    <>
      <rect width="18" height="4" fill="#FF9933" />
      <rect y="4" width="18" height="4" fill="#FFFFFF" />
      <rect y="8" width="18" height="4" fill="#138808" />
      <circle cx="9" cy="6" r="1.35" fill="none" stroke="#000080" strokeWidth="0.35" />
    </>
  ),
  JM: (
    <>
      <rect width="18" height="12" fill="#FCD116" />
      <polygon points="1.2,0 9,4.6 16.8,0" fill="#007749" />
      <polygon points="1.2,12 9,7.4 16.8,12" fill="#007749" />
      <polygon points="0,1 0,11 7.2,6" fill="#000000" />
      <polygon points="18,1 18,11 10.8,6" fill="#000000" />
    </>
  ),
  MX: (
    <>
      <rect width="6" height="12" fill="#006847" />
      <rect x="6" width="6" height="12" fill="#FFFFFF" />
      <rect x="12" width="6" height="12" fill="#CE1126" />
      <circle cx="9" cy="6" r="1.15" fill="#C4A35A" />
    </>
  ),
  IT: (
    <>
      <rect width="6" height="12" fill="#009246" />
      <rect x="6" width="6" height="12" fill="#FFFFFF" />
      <rect x="12" width="6" height="12" fill="#CE2B37" />
    </>
  ),
  CN: (
    <>
      <rect width="18" height="12" fill="#DE2910" />
      <polygon points="3.2,1.5 3.7,2.9 5.2,2.9 4,3.8 4.5,5.2 3.2,4.3 1.9,5.2 2.4,3.8 1.2,2.9 2.7,2.9" fill="#FFDE00" />
    </>
  ),
  TH: (
    <>
      <rect width="18" height="12" fill="#A51931" />
      <rect y="2" width="18" height="8" fill="#F4F5F8" />
      <rect y="3.6" width="18" height="4.8" fill="#2D2A4A" />
    </>
  ),
  GR: (
    <>
      <rect width="18" height="12" fill="#0D5EAF" />
      <rect y="1.33" width="18" height="1.33" fill="#FFFFFF" />
      <rect y="4" width="18" height="1.33" fill="#FFFFFF" />
      <rect y="6.66" width="18" height="1.33" fill="#FFFFFF" />
      <rect y="9.33" width="18" height="1.33" fill="#FFFFFF" />
      <rect width="7" height="6.66" fill="#0D5EAF" />
      <rect x="3" width="1.15" height="6.66" fill="#FFFFFF" />
      <rect y="2.75" width="7" height="1.15" fill="#FFFFFF" />
    </>
  ),
  JP: (
    <>
      <rect width="18" height="12" fill="#FFFFFF" />
      <circle cx="9" cy="6" r="2.5" fill="#BC002D" />
    </>
  ),
  NG: (
    <>
      <rect width="6" height="12" fill="#008751" />
      <rect x="6" width="6" height="12" fill="#FFFFFF" />
      <rect x="12" width="6" height="12" fill="#008751" />
    </>
  ),
  MA: (
    <>
      <rect width="18" height="12" fill="#C1272D" />
      <polygon points="9,2.3 10.1,5.3 13.3,5.4 10.7,7.3 11.7,10.3 9,8.4 6.3,10.3 7.3,7.3 4.7,5.4 7.9,5.3" fill="none" stroke="#006233" strokeWidth="0.45" />
    </>
  ),
  KR: (
    <>
      <rect width="18" height="12" fill="#FFFFFF" />
      <circle cx="9" cy="6" r="2.35" fill="#CD2E3A" />
      <path d="M9 3.65a2.35 2.35 0 0 1 0 4.7 1.18 1.18 0 0 1 0-2.35 1.18 1.18 0 0 0 0-2.35z" fill="#0047A0" />
    </>
  ),
  TR: (
    <>
      <rect width="18" height="12" fill="#E30A17" />
      <circle cx="7.2" cy="6" r="2.5" fill="#FFFFFF" />
      <circle cx="8.1" cy="6" r="2" fill="#E30A17" />
      <polygon points="11.2,6 12.3,6.35 11.55,5.4 11.7,6.55 10.7,6.15" fill="#FFFFFF" />
    </>
  ),
  LB: (
    <>
      <rect width="18" height="12" fill="#EE161F" />
      <rect y="3" width="18" height="6" fill="#FFFFFF" />
      <polygon points="9,4.1 10.3,6.2 7.7,6.2" fill="#00A651" />
      <polygon points="9,5.2 11.2,8.2 6.8,8.2" fill="#00A651" />
      <rect x="8.55" y="8.1" width="0.9" height="1.15" fill="#6B3E26" />
    </>
  ),
  ES: (
    <>
      <rect width="18" height="12" fill="#AA151B" />
      <rect y="3" width="18" height="6" fill="#F1BF00" />
    </>
  ),
  VN: (
    <>
      <rect width="18" height="12" fill="#DA251D" />
      <polygon points="9,2.6 10.1,5.6 13.3,5.6 10.7,7.5 11.7,10.5 9,8.6 6.3,10.5 7.3,7.5 4.7,5.6 7.9,5.6" fill="#FFCD00" />
    </>
  ),
  ET: (
    <>
      <rect width="18" height="4" fill="#078930" />
      <rect y="4" width="18" height="4" fill="#FCDD09" />
      <rect y="8" width="18" height="4" fill="#DA121A" />
      <circle cx="9" cy="6" r="1.7" fill="#0F47AF" />
    </>
  ),
  PL: (
    <>
      <rect width="18" height="6" fill="#FFFFFF" />
      <rect y="6" width="18" height="6" fill="#DC143C" />
    </>
  ),
  BR: (
    <>
      <rect width="18" height="12" fill="#009C3B" />
      <polygon points="9,1.4 16.2,6 9,10.6 1.8,6" fill="#FFDF00" />
      <circle cx="9" cy="6" r="2.15" fill="#002776" />
    </>
  ),
  MY: (
    <>
      <rect width="18" height="12" fill="#FFFFFF" />
      <rect width="18" height="1.7" fill="#CC0001" />
      <rect y="3.4" width="18" height="1.7" fill="#CC0001" />
      <rect y="6.8" width="18" height="1.7" fill="#CC0001" />
      <rect y="10.2" width="18" height="1.8" fill="#CC0001" />
      <rect width="9" height="6.8" fill="#010066" />
      <circle cx="3.7" cy="3.4" r="1.45" fill="#FFCC00" />
      <circle cx="4.3" cy="3.4" r="1.15" fill="#010066" />
    </>
  ),
  FR: (
    <>
      <rect width="6" height="12" fill="#0055A4" />
      <rect x="6" width="6" height="12" fill="#FFFFFF" />
      <rect x="12" width="6" height="12" fill="#EF4135" />
    </>
  ),
}

export default function Flag({ code }: { code: string }) {
  return (
    <span className="flag" aria-hidden="true">
      <svg viewBox="0 0 18 12">{flags[code] ?? flags.FR}</svg>
    </span>
  )
}
