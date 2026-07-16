import React from 'react'

export function Logo({ width = 220 }) {
  return (
    <svg width={width} height={width * 0.176} viewBox="0 0 250 44" preserveAspectRatio="xMinYMid meet">
      <circle cx="17" cy="22" r="14" fill="#35C4B5" />
      <circle cx="29" cy="22" r="14" fill="#FFC845" fillOpacity="0.85" />
      <text x="54" y="29" fontFamily="Figtree,system-ui,sans-serif" fontSize="21" fontWeight="800" letterSpacing="-0.3" fill="#FFFFFF">
        South Coast Bank
      </text>
    </svg>
  )
}

const S = (props) => ({
  width: props.size || 20,
  height: props.size || 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
})

export const IconHome = (p) => (<svg {...S(p)}><path d="M3 10.5 12 4l9 6.5V20h-5.5v-5.5h-7V20H3z" /></svg>)
export const IconCard = (p) => (<svg {...S(p)}><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10.5h18" /></svg>)
export const IconTxn = (p) => (<svg {...S(p)}><path d="M7 20V7M7 7 4 10M7 7l3 3M17 4v13m0 0 3-3m-3 3-3-3" /></svg>)
export const IconPay = (p) => (<svg {...S(p)}><circle cx="12" cy="12" r="9" /><path d="M12 6.5v11M15.2 8.8c0-1.3-1.4-2-3.2-2s-3.2.7-3.2 2 1.4 2 3.2 2 3.2.7 3.2 2-1.4 2-3.2 2-3.2-.7-3.2-2" /></svg>)
export const IconUser = (p) => (<svg {...S(p)}><circle cx="12" cy="8.5" r="3.5" /><path d="M4.5 20c1.3-3.2 4.1-5 7.5-5s6.2 1.8 7.5 5" /></svg>)
export const IconEye = (p) => (<svg {...S(p)}><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="3" /></svg>)
export const IconLogout = (p) => (<svg {...S(p)}><path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 8l-4 4 4 4M6 12h10" /></svg>)
export const IconLock = (p) => (<svg {...S(p)}><rect x="4" y="10" width="16" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>)
export const IconBack = (p) => (<svg {...S(p)}><path d="M15 5l-7 7 7 7" /></svg>)
export const IconCheck = (p) => (<svg {...S(p)} strokeWidth="2.4"><path d="M4.5 12.5l5 5 10-11" /></svg>)
export const IconPlus = (p) => (<svg {...S(p)} strokeWidth="2"><path d="M12 5v14M5 12h14" /></svg>)
export const IconFreeze = (p) => (<svg {...S(p)} strokeWidth="2"><path d="M12 2v20M4 6l16 12M20 6 4 18M2 12h20" /></svg>)
export const IconFace = (p) => (<svg {...S(p)}><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2" /><path d="M9 10v1M15 10v1M9 15.5c.8.7 1.8 1 3 1s2.2-.3 3-1" /></svg>)
export const IconBackspace = (p) => (<svg {...S(p)}><path d="M21 6H8l-5 6 5 6h13a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1z" /><path d="M13 9.5l4 5M17 9.5l-4 5" /></svg>)
