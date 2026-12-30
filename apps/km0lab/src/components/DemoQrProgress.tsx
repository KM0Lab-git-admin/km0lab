import { tf, type Lang } from '@km0lab/app'

interface DemoQrProgressProps {
  scanned: number
  total: number
  lang: Lang
}

const DemoQrProgress = ({ scanned, total, lang }: DemoQrProgressProps) => {
  const label = tf('demo.qr.progress', lang, { count: scanned, total })
  return (
    <div className="space-y-1.5">
      <p className="font-ui text-sm font-extrabold text-km0-blue-800">
        {label}
      </p>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={scanned}
        aria-label={label}
        className="h-2.5 overflow-hidden rounded-full bg-km0-beige-100"
      >
        <div
          className="h-full rounded-full bg-km0-yellow-500 transition-[width]"
          style={{ width: `${total ? (scanned / total) * 100 : 0}%` }}
        />
      </div>
    </div>
  )
}

export default DemoQrProgress
