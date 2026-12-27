import { useEffect } from 'react'

export function Splash({ onDone }: { onDone: () => void }) {
  useEffect(() => { const t = setTimeout(onDone, 2400); return () => clearTimeout(t) }, [onDone])
  return <div role="status" aria-label="Opening Hasini’s Academy" className="splash fixed inset-0 z-50 grid place-items-center bg-navy text-center text-white">
    <div>
      <div className="relative mx-auto grid h-64 w-64 place-items-center">
        <span className="absolute inset-0 rounded-full border-4 border-white/15 border-t-sun motion-safe:animate-spin" />
        <img src="/logo-full.webp" alt="" className="pop w-40" />
      </div>
    </div>
  </div>
}
