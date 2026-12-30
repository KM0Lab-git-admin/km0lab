import { t, type DemoQrShop, type Lang } from '@km0lab/app'
import { Button } from '@km0lab/ui'
import { Check } from 'lucide-react'

interface DemoQrShopRowProps {
  shop: DemoQrShop
  lang: Lang
  isAuthed: boolean
  scanning: boolean
  meta?: string
  onScan: () => void
  onShowQr: () => void
}

const DemoQrShopRow = ({
  shop,
  lang,
  isAuthed,
  scanning,
  meta,
  onScan,
  onShowQr,
}: DemoQrShopRowProps) => (
  <li
    data-testid={`demo-shop-${shop.id}`}
    className="rounded-3xl bg-card p-3 shadow-[var(--shadow-bubble)]"
  >
    <div className="flex items-center gap-3">
      {shop.logoUrl ? (
        <img
          src={shop.logoUrl}
          alt=""
          className="h-12 w-12 shrink-0 rounded-2xl object-cover"
        />
      ) : (
        <span
          aria-hidden
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-km0-beige-100 font-brand text-xl font-black text-km0-blue-800"
        >
          {shop.name.charAt(0)}
        </span>
      )}
      <div className="min-w-0 flex-1">
        <p className="break-words font-ui text-sm font-extrabold text-km0-blue-800">
          {shop.name}
        </p>
        <p className="font-body text-xs text-muted-foreground">
          {meta ?? (
            <>
              <span aria-hidden>{shop.categoryEmoji} </span>
              {t(
                `demo.qr.category.${shop.categorySlug}` as Parameters<
                  typeof t
                >[0],
                lang
              )}{' '}
              ·{' '}
              {t(
                shop.kind === 'shop'
                  ? 'demo.qr.kind.shop'
                  : 'demo.qr.kind.service',
                lang
              )}
            </>
          )}
        </p>
      </div>
      {shop.scanned && (
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-km0-yellow-500 text-km0-blue-900">
          <Check
            aria-label={t('demo.qr.scanned', lang)}
            className="!h-5 !w-5"
            strokeWidth={3}
          />
        </span>
      )}
    </div>
    <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
      {!shop.scanned && isAuthed && (
        <Button
          type="button"
          variant="bubblePrimary"
          disabled={scanning}
          onClick={onScan}
          className="min-h-11 flex-1 px-4 text-sm"
        >
          {t('demo.qr.scan', lang)}
        </Button>
      )}
      <Button
        type="button"
        variant="bubbleLink"
        onClick={onShowQr}
        className="px-3 text-sm"
      >
        {t('demo.qr.show', lang)}
      </Button>
    </div>
  </li>
)

export default DemoQrShopRow
