import { t, type Lang, type TKey } from '@km0lab/app'
import { Button, Skeleton } from '@km0lab/ui'
import { Check } from 'lucide-react'
import type { PickupShopOption } from '@km0lab/app'

import { cn } from '@/lib/utils'

interface ShopPickupListProps {
  scannedShops: PickupShopOption[]
  otherShops: PickupShopOption[]
  loading: boolean
  error: string | null
  selectedId: string | null
  onSelect: (shop: PickupShopOption) => void
  onRetry: () => void
  onBack: () => void
  lang: Lang
}

/** Prop-driven single-choice shop list, visually aligned with TownChoiceList. */
const ShopPickupList = ({
  scannedShops,
  otherShops,
  loading,
  error,
  selectedId,
  onSelect,
  onRetry,
  onBack,
  lang,
}: ShopPickupListProps) => {
  if (loading) {
    return (
      <div aria-busy="true" className="flex min-h-64 flex-col gap-2">
        {[0, 1, 2, 3].map((index) => (
          <Skeleton
            key={index}
            data-testid="shop-pickup-skeleton"
            className="min-h-16 w-full rounded-2xl border border-border bg-card motion-reduce:animate-none"
          />
        ))}
        <p
          aria-live="polite"
          className="pt-1 text-center font-body text-xs text-muted-foreground"
        >
          {t('redeem_merch.pickup_loading', lang)}
        </p>
      </div>
    )
  }
  if (error) {
    return (
      <div
        role="alert"
        className="flex min-h-64 flex-col items-center justify-center gap-3 py-4 text-center"
      >
        <p className="font-body text-sm text-destructive">
          {t('redeem_merch.pickup_error', lang)}
        </p>
        <Button
          type="button"
          variant="bubbleSurface"
          onClick={onRetry}
          className="rounded-2xl bg-card text-km0-blue-800"
        >
          {t('demo.retry', lang)}
        </Button>
      </div>
    )
  }
  if (scannedShops.length + otherShops.length === 0) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center gap-3 py-4 text-center">
        <p className="font-body text-sm text-muted-foreground">
          {t('redeem_merch.pickup_empty', lang)}
        </p>
        <Button
          type="button"
          variant="bubbleSurface"
          onClick={onBack}
          className="rounded-2xl bg-card text-km0-blue-800"
        >
          {t('demo.back', lang)}
        </Button>
      </div>
    )
  }

  const sections: { key: TKey; shops: PickupShopOption[] }[] = [
    { key: 'redeem_merch.pickup_scanned', shops: scannedShops },
    { key: 'redeem_merch.pickup_others', shops: otherShops },
  ]
  return (
    <div
      role="radiogroup"
      aria-label={t('redeem_merch.title_pickup', lang)}
      className="flex min-h-64 flex-col gap-4 pb-2"
    >
      {sections
        .filter((section) => section.shops.length > 0)
        .map((section) => (
          <section
            key={section.key}
            aria-label={t(section.key, lang)}
            className="flex flex-col gap-2"
          >
            <h3 className="px-1 font-ui text-xs font-bold text-km0-blue-800">
              {t(section.key, lang)}
            </h3>
            {section.shops.map((shop) => {
              const checked = shop.id === selectedId
              return (
                <Button
                  key={shop.id}
                  type="button"
                  role="radio"
                  aria-checked={checked}
                  variant="bubbleSurface"
                  onClick={() => onSelect(shop)}
                  className={cn(
                    'h-auto min-h-16 justify-start gap-3 rounded-2xl bg-card px-3 py-2 text-left font-ui text-base text-km0-blue-800',
                    checked && 'ring-2 ring-km0-blue-700'
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      'flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-km0-blue-100',
                      shop.imageBackground ?? 'bg-km0-beige-100'
                    )}
                  >
                    {shop.imageUrl ? (
                      <img
                        src={shop.imageUrl}
                        alt=""
                        className="h-full w-full object-contain p-1"
                      />
                    ) : (
                      <span className="font-brand text-lg font-black text-km0-blue-800">
                        {shop.name.trim().charAt(0).toUpperCase()}
                      </span>
                    )}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="break-words leading-tight">
                      {shop.name}
                    </span>
                    <span className="mt-1 whitespace-normal font-body text-xs font-normal text-muted-foreground">
                      {shop.address}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className={cn(
                      'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-km0-blue-700',
                      checked && 'bg-km0-blue-700 text-primary-foreground'
                    )}
                  >
                    {checked && <Check className="!h-3 !w-3" strokeWidth={3} />}
                  </span>
                </Button>
              )
            })}
          </section>
        ))}
    </div>
  )
}

export default ShopPickupList
