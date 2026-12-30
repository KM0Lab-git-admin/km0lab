import { t, tf, useDemoQrShops } from '@km0lab/app'
import { Button } from '@km0lab/ui'
import { useState } from 'react'

import DemoQrCodeSheet from '@/components/DemoQrCodeSheet'
import DemoQrPattern from '@/components/DemoQrPattern'
import ScreenHeader from '@/components/ScreenHeader'
import ScreenStatus from '@/components/ScreenStatus'
import { useLang } from '@/contexts/LangContext'

const DemoQrs = () => {
  const { lang } = useLang()
  const demo = useDemoQrShops()
  const [container, setContainer] = useState<HTMLElement | null>(null)
  const [openId, setOpenId] = useState<string | null>(null)
  const shop = demo.data?.shops.find((item) => item.id === openId) ?? null

  return (
    <div ref={setContainer} className="flex h-full flex-col bg-km0-beige-50">
      <ScreenHeader
        title={t('demo.qrs.title', lang)}
        onBack={() => window.history.back()}
        backAriaLabel={t('common.back', lang)}
      />
      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-8">
        <p className="text-center font-body text-sm text-muted-foreground">
          {t('demo.qrs.hint', lang)}
        </p>
        <ScreenStatus
          state={demo.loading ? 'loading' : demo.error ? 'error' : 'ready'}
          emptyKey="demo.qr.error"
          onRetry={demo.reload}
        />
        {demo.data?.shops.map((item) => (
          <Button
            key={item.id}
            type="button"
            variant="bubbleSurface"
            onClick={() => setOpenId(item.id)}
            className="flex h-auto flex-col items-center gap-3 rounded-3xl bg-card p-4"
          >
            <span className="font-ui text-sm font-extrabold text-km0-blue-800">
              {tf('demo.scan.count', lang, { n: item.order, total: 3 })} ·{' '}
              {item.name}
            </span>
            <span className="aspect-square w-full">
              <DemoQrPattern payload={item.qrPayload} label={item.name} />
            </span>
          </Button>
        ))}
      </div>
      <DemoQrCodeSheet
        shop={shop}
        lang={lang}
        container={container}
        onClose={() => setOpenId(null)}
      />
    </div>
  )
}

export default DemoQrs
