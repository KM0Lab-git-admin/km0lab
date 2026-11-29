import { t, useDemoVideo, env } from '@km0lab/app'
import { Button } from '@km0lab/ui'
import { useState } from 'react'
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom'

import { useLang } from '@/contexts/LangContext'

const LINES = [
  'demo.video.step1',
  'demo.video.step2',
  'demo.video.step3',
  'demo.video.step4',
  'demo.video.step5',
] as const

const DemoVideo = () => {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const { lang } = useLang()
  const video = useDemoVideo(true)
  const replay = params.get('replay') === '1'
  const [missing, setMissing] = useState(false)

  const finish = () => {
    video.close()
    navigate('/demo-qr', { replace: true })
  }

  if (!replay && !video.open) return <Navigate to="/demo-qr" replace />

  return (
    <div className="flex h-full flex-col bg-km0-blue-900 text-card">
      <h1 className="px-4 pt-4 text-center font-brand text-xl font-black">
        {t('demo.video.title', lang)}
      </h1>
      <div className="flex min-h-0 flex-1 items-center justify-center px-4 py-3">
        {missing ? (
          <ol className="flex flex-col gap-2 font-body text-sm">
            {LINES.map((key) => (
              <li key={key}>{t(key, lang)}</li>
            ))}
          </ol>
        ) : (
          <video
            className="h-full w-full object-contain"
            src={env.demoVideoUrl}
            controls
            playsInline
            onEnded={finish}
            onError={() => setMissing(true)}
          />
        )}
      </div>
      <div className="flex flex-col gap-2 px-4 pb-4">
        <Button type="button" variant="bubblePrimary" onClick={finish}>
          {t('demo.video.start', lang)}
        </Button>
        <Button type="button" variant="bubbleLink" onClick={finish}>
          {t('demo.video.skip', lang)}
        </Button>
      </div>
    </div>
  )
}

export default DemoVideo
