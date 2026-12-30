import { usePickupShops, t, tf, type ShippingDetails } from '@km0lab/app'
import { Button } from '@km0lab/ui'
import { AnimatePresence, motion } from 'framer-motion'
import { Coins, PackageCheck, Store } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'

import type {
  PickupShop,
  PickupShopOption,
  Redemption,
  Reward,
} from '@km0lab/app'

import BubbleSheet from '@/components/BubbleSheet'
import RewardArtwork from '@/components/RewardArtwork'
import ShopPickupList from '@/components/ShopPickupList'
import { useLang } from '@/contexts/LangContext'

/** Three-step local redemption: summary, pickup shop and delivery pending. */
export interface RedeemMerchandiseOverlayProps {
  container?: HTMLElement | null
  reward: Reward
  currentPoints: number
  onClose: () => void
  onConfirmed: (opts: {
    pickupShop?: PickupShop | null
    shipping?: ShippingDetails
  }) => Promise<Redemption>
}

const fmt = (n: number) => n.toLocaleString('es-ES')
type RedemptionStep = 'confirm' | 'pickup' | 'ship' | 'pending'

const SIZES = ['XS', 'S', 'M', 'L', 'XL'] as const
const fieldCls =
  'w-full rounded-xl border-2 border-km0-blue-700/20 bg-background px-3 font-body text-base text-foreground placeholder:text-muted-foreground focus:border-km0-blue-700 focus:outline-none'
const inputCls = `h-11 ${fieldCls}`

const RedeemMerchandiseOverlay = ({
  reward,
  container,
  currentPoints,
  onClose,
  onConfirmed,
}: RedeemMerchandiseOverlayProps) => {
  const { lang } = useLang()
  const pickup = usePickupShops()
  const [submitting, setSubmitting] = useState(false)
  const [step, setStep] = useState<RedemptionStep>('confirm')
  const [selectedShop, setSelectedShop] = useState<PickupShopOption | null>(
    null
  )
  const [shipName, setShipName] = useState('')
  const [shipAddress, setShipAddress] = useState('')
  const [shipSize, setShipSize] = useState('')
  const [shipPhone, setShipPhone] = useState('')
  const shipsHome = Boolean(reward.demoOnly)

  const balanceAfter = useMemo(
    () => Math.max(0, currentPoints - reward.costPoints),
    [currentPoints, reward.costPoints]
  )

  const handleRequest = async () => {
    if (submitting) return
    if (shipsHome) {
      if (!shipName.trim() || !shipAddress.trim() || !shipSize) return
    } else if (!selectedShop) return
    setSubmitting(true)
    try {
      await onConfirmed(
        shipsHome
          ? {
              shipping: {
                name: shipName.trim(),
                address: shipAddress.trim(),
                size: shipSize,
                phone: shipPhone.trim() || undefined,
              },
            }
          : { pickupShop: selectedShop }
      )
      setStep('pending')
    } catch {
      toast.error(t('account.error', lang))
    } finally {
      setSubmitting(false)
    }
  }

  const title =
    step === 'confirm'
      ? t('redeem_merch.title_confirm', lang)
      : step === 'pickup'
        ? t('redeem_merch.title_pickup', lang)
        : step === 'ship'
          ? t('redeem_ship.send', lang)
          : t('redeem_merch.title_pending', lang)

  const noPickupShops =
    !pickup.loading &&
    !pickup.error &&
    pickup.scannedShops.length + pickup.otherShops.length === 0

  const pickupFooter = (
    <div className="flex flex-col gap-2">
      <Button
        variant="bubbleSurface"
        type="button"
        disabled={!selectedShop || submitting}
        onClick={handleRequest}
        className="w-full rounded-full bg-km0-yellow-400 py-3.5 font-ui text-sm font-black text-km0-blue-900 transition-transform hover:bg-km0-yellow-500 active:scale-[0.98]"
      >
        {t('redeem_merch.cta_confirm', lang)}
      </Button>
      <Button
        variant="bubbleSurface"
        type="button"
        disabled={submitting}
        onClick={() => setStep('confirm')}
        className="w-full rounded-full bg-transparent py-2 font-ui text-xs font-bold text-km0-blue-800/70"
      >
        {t('common.back', lang)}
      </Button>
    </div>
  )

  return (
    <BubbleSheet
      key={step}
      open
      onClose={onClose}
      title={title}
      lang={lang}
      container={container}
      footer={
        step === 'pickup' && !noPickupShops && !shipsHome
          ? pickupFooter
          : undefined
      }
    >
      <p className="mb-3 font-body text-[11px] text-muted-foreground">
        {t('account.demo', lang)}
      </p>
      <AnimatePresence mode="wait">
        {step === 'confirm' ? (
          <motion.div
            key="confirm"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col gap-4 px-4 pb-5"
          >
            <div className="flex items-center gap-3 rounded-2xl border border-km0-blue-100 bg-card p-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-km0-yellow-100 to-km0-yellow-300">
                <RewardArtwork
                  kind={reward.kind}
                  imageUrl={reward.imageUrl}
                  className="h-full rounded-xl"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="break-words font-brand text-base font-black leading-tight text-km0-blue-900">
                  {reward.title}
                </p>
                <p className="font-body text-xs text-km0-blue-800/70">
                  {reward.scope}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-km0-yellow-400 px-2.5 py-1 font-ui text-[11px] font-black tabular-nums text-km0-blue-900">
                {t('rewards.cost', lang).replace('{n}', fmt(reward.costPoints))}
              </span>
            </div>

            <div className="rounded-2xl border border-km0-blue-100 bg-card p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Coins size={16} className="text-km0-yellow-500" />
                  <span className="font-ui text-xs font-bold text-km0-blue-800/70">
                    {t('redeem.current_balance', lang)}
                  </span>
                </div>
                <span className="font-ui text-sm font-black tabular-nums text-km0-blue-900">
                  {t('rewards.cost', lang).replace('{n}', fmt(currentPoints))}
                </span>
              </div>
              <div className="my-3 h-px bg-km0-blue-100" />
              <div className="flex items-center justify-between">
                <span className="font-ui text-xs font-bold text-km0-blue-800/70">
                  {t('redeem.balance_after', lang)}
                </span>
                <span className="font-ui text-sm font-black tabular-nums text-km0-teal-700">
                  {t('rewards.cost', lang).replace('{n}', fmt(balanceAfter))}
                </span>
              </div>
            </div>

            {shipsHome ? (
              <p className="font-body text-xs leading-relaxed text-muted-foreground">
                {t('redeem_ship.legal', lang)}{' '}
                <Link to="/demo-qr" className="underline">
                  {t('demo.bases', lang)}
                </Link>
                {' · '}
                <Link to="/privacitat" className="underline">
                  {t('legal.privacy.title', lang)}
                </Link>
              </p>
            ) : (
              <ol className="space-y-3 rounded-2xl border border-km0-blue-100 bg-card p-4">
                {(
                  [
                    'redeem_merch.step1',
                    'redeem_merch.step2',
                    'redeem_merch.step3',
                  ] as const
                ).map((key, index) => (
                  <li key={key} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-km0-blue-800 font-ui text-[11px] font-black text-primary-foreground">
                      {index + 1}
                    </span>
                    <p className="font-body text-xs text-km0-blue-900">
                      {t(key, lang)}
                    </p>
                  </li>
                ))}
              </ol>
            )}

            <div className="flex flex-col gap-2 pt-1">
              <Button
                variant="bubbleSurface"
                type="button"
                onClick={() => setStep(shipsHome ? 'ship' : 'pickup')}
                className="w-full rounded-full bg-km0-yellow-400 py-3.5 font-ui text-sm font-black text-km0-blue-900 transition-transform hover:bg-km0-yellow-500 active:scale-[0.98]"
              >
                {t('redeem_merch.cta_continue', lang)}
              </Button>
              <Button
                variant="bubbleSurface"
                type="button"
                onClick={onClose}
                className="w-full rounded-full bg-transparent py-2 font-ui text-xs font-bold text-km0-blue-800/70"
              >
                {t('common.cancel', lang)}
              </Button>
            </div>
          </motion.div>
        ) : step === 'ship' ? (
          <motion.div
            key="ship"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col gap-3 px-4 pb-5"
          >
            <label className="flex flex-col gap-1 font-ui text-sm font-extrabold text-km0-blue-800">
              {t('redeem_ship.name', lang)}
              <input
                className={inputCls}
                value={shipName}
                maxLength={120}
                onChange={(event) => setShipName(event.target.value)}
              />
            </label>
            <label className="flex flex-col gap-1 font-ui text-sm font-extrabold text-km0-blue-800">
              {t('redeem_ship.address', lang)}
              <textarea
                className={fieldCls}
                value={shipAddress}
                maxLength={255}
                rows={3}
                onChange={(event) => setShipAddress(event.target.value)}
              />
            </label>
            <fieldset className="flex flex-col gap-2">
              <legend className="font-ui text-sm font-extrabold text-km0-blue-800">
                {t('redeem_ship.size', lang)}
              </legend>
              <div className="flex flex-wrap gap-2">
                {SIZES.map((size) => (
                  <Button
                    key={size}
                    type="button"
                    variant={
                      shipSize === size ? 'bubblePrimary' : 'bubbleSecondary'
                    }
                    onClick={() => setShipSize(size)}
                    className="min-h-11 flex-1"
                  >
                    {size}
                  </Button>
                ))}
              </div>
            </fieldset>
            <label className="flex flex-col gap-1 font-ui text-sm font-extrabold text-km0-blue-800">
              {t('redeem_ship.phone', lang)}
              <input
                className={inputCls}
                value={shipPhone}
                maxLength={40}
                onChange={(event) => setShipPhone(event.target.value)}
              />
            </label>
            <Button
              type="button"
              variant="bubblePrimary"
              disabled={
                submitting ||
                !shipName.trim() ||
                !shipAddress.trim() ||
                !shipSize
              }
              onClick={handleRequest}
            >
              {t('redeem_ship.send', lang)}
            </Button>
            <Button
              type="button"
              variant="bubbleLink"
              onClick={() => setStep('confirm')}
            >
              {t('common.back', lang)}
            </Button>
          </motion.div>
        ) : step === 'pickup' ? (
          <motion.div
            key="pickup"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <ShopPickupList
              scannedShops={pickup.scannedShops}
              otherShops={pickup.otherShops}
              loading={pickup.loading}
              error={pickup.error}
              selectedId={selectedShop?.id ?? null}
              onSelect={setSelectedShop}
              onRetry={pickup.reload}
              onBack={() => setStep('confirm')}
              lang={lang}
            />
          </motion.div>
        ) : (
          <motion.div
            key="pending"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col gap-4 px-4 pb-5"
          >
            <div className="rounded-2xl bg-gradient-to-br from-km0-blue-800 to-km0-blue-900 p-5 text-center">
              <p className="font-ui text-[11px] font-bold uppercase tracking-widest text-primary-foreground/60">
                {t('redeem_merch.status_pending', lang)}
              </p>
              <p className="mt-2 font-body text-sm text-primary-foreground">
                {shipsHome
                  ? t('redeem_ship.pending', lang)
                  : tf('redeem_merch.pending_hint', lang, {
                      shop: selectedShop?.name ?? '',
                    })}
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-km0-blue-100 bg-card p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-km0-yellow-100">
                <RewardArtwork
                  kind={reward.kind}
                  imageUrl={reward.imageUrl}
                  className="h-full rounded-xl"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="break-words font-brand text-sm font-black leading-tight text-km0-blue-900">
                  {reward.title}
                </p>
                <p className="font-body text-[11px] text-km0-blue-800/60">
                  {reward.scope}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-km0-coral-100 px-2.5 py-1 font-ui text-[10px] font-black uppercase tracking-wide text-km0-coral-500">
                {t('redeem_merch.status_pending', lang)}
              </span>
            </div>

            {!shipsHome && (
              <div className="space-y-3 rounded-2xl border border-km0-blue-100 bg-card p-4">
                <div className="flex items-start gap-3">
                  <Store
                    size={18}
                    className="mt-0.5 shrink-0 text-km0-blue-800"
                  />
                  <p className="font-body text-xs text-km0-blue-900">
                    {tf('redeem_merch.instructions_pickup', lang, {
                      shop: selectedShop?.name ?? '',
                    })}
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <PackageCheck
                    size={18}
                    className="mt-0.5 shrink-0 text-km0-teal-700"
                  />
                  <p className="font-body text-xs text-km0-blue-900">
                    {t('redeem_merch.instructions_confirm', lang)}
                  </p>
                </div>
              </div>
            )}

            <Button
              variant="bubbleSurface"
              type="button"
              onClick={onClose}
              className="w-full rounded-full bg-km0-blue-800 py-3.5 font-ui text-sm font-black text-primary-foreground transition-transform active:scale-[0.98]"
            >
              {t('redeem.cta_done', lang)}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </BubbleSheet>
  )
}

export default RedeemMerchandiseOverlay
