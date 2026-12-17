function Pouch({ fill }: { fill: string }) {
  return (
    <>
      <defs>
        <rect id="pouch-body" x="49" y="52" width="343" height="267" rx="14" />
        <pattern id="zip-teeth" width="5" height="8" patternUnits="userSpaceOnUse">
          <path d="M1 0v4m2.5 0v4" stroke="#bdb9ad" strokeWidth="2" />
        </pattern>
      </defs>
      <path fill="#d4bd97" fillRule="evenodd" d="M8 94h50v56H8z M18 122a12 12 0 1 0 24 0a12 12 0 1 0-24 0" />
      <path fill="url(#weave)" fillRule="evenodd" d="M8 94h50v56H8z M18 122a12 12 0 1 0 24 0a12 12 0 1 0-24 0" />
      <circle cx="30" cy="122" r="13.5" fill="none" stroke="#6c6357" strokeWidth="6" />
      <circle cx="30" cy="122" r="13.5" fill="none" stroke="url(#silver)" strokeWidth="5" />

      <use href="#pouch-body" fill={fill} className="transition-colors" />
      <use href="#pouch-body" fill="url(#weave)" />
      <use href="#pouch-body" fill="url(#fold)" />
      <rect x="57" y="82" width="327" height="229" rx="8" fill="none" stroke="#edd7b4" strokeOpacity=".72" strokeDasharray="3 3" />
      <path d="M49 74v-8q0-14 14-14h315q14 0 14 14v8Z" fill="#1b1b23" />
      <rect x="54" y="56" width="333" height="8" rx="4" fill="url(#zip-teeth)" />
      <path d="M52 70h337" stroke="#b8a999" strokeDasharray="3 3" strokeOpacity=".65" />
      <g stroke="#544e45" fill="url(#silver)">
        <rect x="328" y="51" width="22" height="18" rx="5" />
        <g transform="translate(339 64) rotate(-20)">
          <rect x="-6" width="12" height="32" rx="4" />
          <rect x="-3" y="13" width="6" height="15" rx="2" fill="#22222a" />
        </g>
        <rect x="337" y="55" width="5" height="15" rx="2" />
      </g>
    </>
  )
}

function Keychain({ fill }: { fill: string }) {
  return (
    <>
      <defs>
        <rect id="strap" x="140" y="94" width="120" height="251" rx="6" />
      </defs>
      <g fill="none" strokeLinecap="round">
        <circle cx="200" cy="50" r="38" stroke="#64594d" strokeWidth="9" />
        <circle cx="200" cy="50" r="38" stroke="url(#silver)" strokeWidth="7.5" />
        <path d="M170 34a34 34 0 0 1 60 32" stroke="url(#silver)" strokeWidth="3" />
        <path d="M181 93v-8a19 19 0 0 1 38 0v8" stroke="#64594d" strokeWidth="8" />
        <path d="M181 93v-8a19 19 0 0 1 38 0v8" stroke="url(#silver)" strokeWidth="6" />
        <path d="M186 85q14 6 28 0" stroke="url(#silver)" strokeWidth="7" />
      </g>
      <use href="#strap" fill={fill} className="transition-colors" />
      <use href="#strap" fill="url(#weave)" />
      <use href="#strap" fill="url(#fold)" />
      <path d="M147 103v237m106-237v237" stroke="#edd7b4" strokeOpacity=".75" strokeDasharray="3 3" />
      <rect x="138" y="92" width="124" height="18" rx="3" fill="url(#silver)" stroke="#766c61" />
      <path d="M141 95h118" stroke="#fff8e6" />
      <path d="M141 107h118" stroke="#3a332d" strokeOpacity=".55" strokeWidth="2" strokeDasharray="2 2" />
    </>
  )
}

export default function ItemPreview({ item, fill }: { item: 'pouch' | 'keychain'; fill: string }) {
  return (
    <svg viewBox="0 0 400 360" className="absolute inset-0 h-full w-full drop-shadow-[0_7px_6px_rgba(61,45,24,0.20)]" aria-hidden="true">
      <defs>
        <pattern id="weave" width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M-1 1l2-2M0 4l4-4M3 5l2-2" stroke="#faeacf" strokeOpacity=".16" strokeWidth=".8" />
          <path d="M0 0l4 4" stroke="#16111a" strokeOpacity=".24" />
        </pattern>
        <linearGradient id="fold" x2="0" y2="1">
          <stop stopColor="#120d09" stopOpacity=".4" />
          <stop offset=".12" stopColor="#fff4df" stopOpacity=".06" />
          <stop offset=".8" stopColor="#251b20" stopOpacity="0" />
          <stop offset=".98" stopColor="#120d09" stopOpacity=".22" />
          <stop offset="1" stopColor="#120d09" stopOpacity=".48" />
        </linearGradient>
        <linearGradient id="silver" x2=".9" y2=".35">
          <stop stopColor="#817d77" />
          <stop offset=".18" stopColor="#fff7e8" />
          <stop offset=".4" stopColor="#9a948d" />
          <stop offset=".56" stopColor="#d3cdc3" />
          <stop offset=".72" stopColor="#fffaf0" />
          <stop offset="1" stopColor="#807f7c" />
        </linearGradient>
      </defs>
      {item === 'pouch' ? <Pouch fill={fill} /> : <Keychain fill={fill} />}
    </svg>
  )
}
