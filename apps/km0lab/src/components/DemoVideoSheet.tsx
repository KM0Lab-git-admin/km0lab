import { t, type Lang } from '@km0lab/app'
import { Button } from '@km0lab/ui'
import { Play } from 'lucide-react'

import BubbleSheet from '@/components/BubbleSheet'

interface DemoVideoSheetProps {
  open: boolean
  lang: Lang
  container: HTMLElement | null
  onStart: () => void
  onSkip: () => void
}

const STEPS = [
  'demo.video.step1',
  'demo.video.step2',
  'demo.video.step3',
] as const

/** Intro to the demo; the 9:16 frame is a placeholder ready for a muted real video. */
const DemoVideoSheet = ({
  open,
  lang,
  container,
  onStart,
  onSkip,
}: DemoVideoSheetProps) => (
  <BubbleSheet
    open={open}
    onClose={onSkip}
    title={t('demo.video.title', lang)}
    lang={lang}
    container={container}
    footer={
      <div className="flex flex-col items-center gap-1">
        <Button
          type="button"
          variant="bubblePrimary"
          className="w-full"
          onClick={onStart}
        >
          {t('demo.video.start', lang)}
        </Button>
        <Button type="button" variant="bubbleLink" onClick={onSkip}>
          {t('demo.video.skip', lang)}
        </Button>
      </div>
    }
  >
    <div className="flex flex-col items-center gap-4">
      <div
        data-testid="demo-video"
        className="relative aspect-[9/16] h-[min(46dvh,360px)] overflow-hidden rounded-3xl bg-km0-blue-800 shadow-[var(--shadow-bubble)]"
      >
        <Button
          type="button"
          variant="bubbleSurface"
          size="icon"
          aria-label={t('demo.video.play', lang)}
          className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-km0-yellow-500 text-km0-blue-900"
        >
          <Play aria-hidden className="!h-7 !w-7 fill-current" />
        </Button>
        <span className="absolute bottom-3 right-3 rounded-full bg-km0-blue-900/70 px-2 py-0.5 font-ui text-xs font-bold text-primary-foreground">
          {t('demo.video.duration', lang)}
        </span>
      </div>
      <ol className="w-full space-y-2">
        {STEPS.map((key, index) => (
          <li
            key={key}
            className="flex items-center gap-3 font-ui text-sm font-bold text-km0-blue-800"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-km0-yellow-500 text-km0-blue-900">
              {index + 1}
            </span>
            {t(key, lang)}
          </li>
        ))}
      </ol>
    </div>
  </BubbleSheet>
)

export default DemoVideoSheet
