import {
  getCanonicalWebLink,
  guestDemoSteps,
  nextDemoStep,
  postDemoShare,
  t,
  tf,
  useAppStore,
  useAuth,
  useDemoQrShops,
  useInviteLink,
  type TKey,
} from '@km0lab/app'
import { Button } from '@km0lab/ui'
import { Check } from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'

import AccountAccessFlow from '@/components/AccountAccessFlow'
import BubbleSheet from '@/components/BubbleSheet'
import DemoQrCodeSheet from '@/components/DemoQrCodeSheet'
import DemoQrShopRow from '@/components/DemoQrShopRow'
import ScreenHeader from '@/components/ScreenHeader'
import ScreenStatus from '@/components/ScreenStatus'
import { useLang } from '@/contexts/LangContext'

const STEP_LABEL: Record<string, TKey> = {
  register: 'demo.step.register',
  scan: 'demo.step.scan',
  share_friend: 'demo.step.friend',
  share_shop: 'demo.step.shop',
  survey: 'demo.step.survey',
}

const DemoQr = () => {
  const navigate = useNavigate()
  const { lang } = useLang()
  const isShowcase = useAppStore((state) => state.isShowcase)
  const { user } = useAuth()
  const isAuthed = !!user
  const demo = useDemoQrShops()
  const invite = useInviteLink()
  const [container, setContainer] = useState<HTMLElement | null>(null)
  const [qrId, setQrId] = useState<string | null>(null)
  const [bases, setBases] = useState(false)
  const [sharing, setSharing] = useState(false)
  const shop = demo.data?.shops.find((item) => item.id === qrId) ?? null
  const steps = demo.progress?.steps ?? guestDemoSteps()
  const next = nextDemoStep(steps)

  if (!isShowcase) return <Navigate to="/home" replace />
  if (demo.progress?.completed) return <Navigate to="/demo-done" replace />

  const share = async (kind: 'friend' | 'shop') => {
    const link =
      kind === 'friend'
        ? invite.link
        : getCanonicalWebLink('/business-signup', { lang })
    if (!link) return
    setSharing(true)
    try {
      if (navigator.share) {
        await navigator.share({ url: link })
      } else {
        await navigator.clipboard.writeText(link)
      }
      await postDemoShare(kind)
      demo.reload()
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return
    } finally {
      setSharing(false)
    }
  }

  return (
    <AccountAccessFlow isAuthed={isAuthed} container={container}>
      {(access) => (
        <div
          ref={setContainer}
          className="flex h-full flex-col bg-km0-beige-50"
        >
          <ScreenHeader
            title={t('demo.qr.title', lang)}
            subtitle={tf('demo.qr.progress', lang, {
              count: demo.data?.scannedCount ?? 0,
              total: 5,
            })}
            onBack={() => navigate('/home')}
            backAriaLabel={t('common.back', lang)}
          />
          <div className="flex flex-1 flex-col gap-3 overflow-y-auto px-4 pb-8">
            <Button
              type="button"
              variant="bubbleLink"
              onClick={() => setBases(true)}
              className="self-start px-0"
            >
              {t('demo.bases', lang)}
            </Button>
            <ScreenStatus
              state={demo.loading ? 'loading' : demo.error ? 'error' : 'ready'}
              emptyKey="demo.qr.error"
              onRetry={demo.reload}
            />
            {!demo.loading && !demo.error && (
              <>
                <p className="font-body text-xs leading-relaxed text-muted-foreground">
                  {t('demo.scan.explain', lang)}
                </p>
                <ol className="flex flex-col gap-3">
                  {steps.map((step) => {
                    const current = step.id === next
                    const locked = !isAuthed && step.id !== 'register'
                    return (
                      <li key={step.id} className="rounded-3xl bg-card p-3">
                        <div className="flex items-center gap-2">
                          {step.done && (
                            <Check
                              aria-hidden
                              className="!h-4 !w-4 text-km0-blue-800"
                            />
                          )}
                          <p className="font-ui text-sm font-extrabold text-km0-blue-800">
                            {current
                              ? tf('demo.complete.now', lang, {
                                  step: t(STEP_LABEL[step.id], lang),
                                })
                              : t(STEP_LABEL[step.id], lang)}
                          </p>
                        </div>
                        {locked && (
                          <p className="mt-1 font-body text-xs text-muted-foreground">
                            {t('demo.guest_first', lang)}
                          </p>
                        )}
                        {!step.done && step.id === 'register' && !isAuthed && (
                          <Button
                            type="button"
                            variant={
                              current ? 'bubblePrimary' : 'bubbleSecondary'
                            }
                            className="mt-2 min-h-11 w-full"
                            onClick={() => access.open()}
                          >
                            {t('demo.step.register_go', lang)}
                          </Button>
                        )}
                        {!step.done &&
                          !locked &&
                          step.id === 'share_friend' && (
                            <Button
                              type="button"
                              variant={
                                current ? 'bubblePrimary' : 'bubbleSecondary'
                              }
                              className="mt-2 min-h-11 w-full"
                              disabled={sharing || !invite.link}
                              onClick={() => share('friend')}
                            >
                              {t('demo.step.share', lang)}
                            </Button>
                          )}
                        {!step.done && !locked && step.id === 'share_shop' && (
                          <Button
                            type="button"
                            variant={
                              current ? 'bubblePrimary' : 'bubbleSecondary'
                            }
                            className="mt-2 min-h-11 w-full"
                            disabled={sharing}
                            onClick={() => share('shop')}
                          >
                            {t('demo.step.share', lang)}
                          </Button>
                        )}
                        {!step.done && !locked && step.id === 'survey' && (
                          <Button
                            type="button"
                            variant={
                              current ? 'bubblePrimary' : 'bubbleSecondary'
                            }
                            className="mt-2 min-h-11 w-full"
                            onClick={() => navigate('/demo-survey')}
                          >
                            {t('demo.step.answer', lang)}
                          </Button>
                        )}
                      </li>
                    )
                  })}
                </ol>
                <ul className="flex flex-col gap-3">
                  {demo.data?.shops.map((item) => (
                    <DemoQrShopRow
                      key={item.id}
                      shop={item}
                      lang={lang}
                      isAuthed={isAuthed}
                      scanning={false}
                      meta={tf('demo.scan.count', lang, {
                        n: item.order,
                        total: 3,
                      })}
                      onScan={() => {
                        const path = demo.scanPath(item.id)
                        if (path) navigate(path)
                      }}
                      onShowQr={() => setQrId(item.id)}
                    />
                  ))}
                </ul>
                <Button
                  type="button"
                  variant="bubbleLink"
                  onClick={() => navigate('/demo/qrs')}
                >
                  {t('demo.qrs.link', lang)}
                </Button>
                <Button
                  type="button"
                  variant="bubbleLink"
                  onClick={() => navigate('/demo-video?replay=1')}
                >
                  {t('demo.video.replay', lang)}
                </Button>
              </>
            )}
          </div>
          <DemoQrCodeSheet
            shop={shop}
            lang={lang}
            container={container}
            onClose={() => setQrId(null)}
          />
          <BubbleSheet
            open={bases}
            onClose={() => setBases(false)}
            title={t('demo.bases.title', lang)}
            lang={lang}
            container={container}
          >
            <p className="whitespace-pre-line font-body text-sm leading-relaxed text-foreground">
              {t('demo.bases.body', lang)}
            </p>
            <Link
              to="/privacitat"
              className="mt-3 inline-block font-ui text-sm font-bold text-km0-blue-800 underline"
            >
              {t('legal.privacy.title', lang)}
            </Link>
          </BubbleSheet>
        </div>
      )}
    </AccountAccessFlow>
  )
}

export default DemoQr
