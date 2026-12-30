import { t, tf, type Lang } from '@km0lab/app'
import { Button } from '@km0lab/ui'
import { ChevronRight, QrCode } from 'lucide-react'

interface DemoQrHomeCardProps {
  scanned: number
  total: number
  lang: Lang
  onOpen: () => void
  caption?: string
}

const DemoQrHomeCard = ({
  scanned,
  total,
  lang,
  onOpen,
  caption,
}: DemoQrHomeCardProps) => (
  <Button
    type="button"
    variant="bubbleSurface"
    onClick={onOpen}
    className="h-auto w-full justify-between gap-3 rounded-3xl bg-card p-4 text-left text-km0-blue-800 shadow-[var(--shadow-bubble)]"
  >
    <span className="flex min-w-0 items-center gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-km0-yellow-500 text-km0-blue-900">
        <QrCode aria-hidden className="!h-5 !w-5" />
      </span>
      <span className="min-w-0 whitespace-normal">
        <span className="block font-ui text-sm font-extrabold">
          {t('demo.qr.title', lang)} ·{' '}
          {tf('demo.qr.progress', lang, { count: scanned, total })}
        </span>
        {caption && (
          <span className="block font-body text-xs font-normal text-muted-foreground">
            {caption}
          </span>
        )}
      </span>
    </span>
    <ChevronRight aria-hidden className="!h-5 !w-5 shrink-0" />
  </Button>
)

export default DemoQrHomeCard
