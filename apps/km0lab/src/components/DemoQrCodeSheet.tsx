import { t, type DemoQrShop, type Lang } from '@km0lab/app'

import BubbleSheet from '@/components/BubbleSheet'
import DemoQrPattern from '@/components/DemoQrPattern'

interface DemoQrCodeSheetProps {
  shop: DemoQrShop | null
  lang: Lang
  container: HTMLElement | null
  onClose: () => void
}

const DemoQrCodeSheet = ({
  shop,
  lang,
  container,
  onClose,
}: DemoQrCodeSheetProps) => (
  <BubbleSheet
    open={!!shop}
    onClose={onClose}
    title={shop?.name ?? ''}
    lang={lang}
    container={container}
  >
    {shop && (
      <div className="flex flex-col items-center gap-4">
        <div className="aspect-square w-full max-w-[280px] p-1">
          <DemoQrPattern payload={shop.qrPayload} label={shop.name} />
        </div>
        <p className="text-center font-ui text-sm font-bold text-km0-blue-800">
          {t('demo.qr.sheet_hint', lang)}
        </p>
      </div>
    )}
  </BubbleSheet>
)

export default DemoQrCodeSheet
