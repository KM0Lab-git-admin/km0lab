import { t, usePublicRewards } from '@km0lab/app'
import { Button } from '@km0lab/ui'
import { useNavigate } from 'react-router-dom'

import { useLang } from '@/contexts/LangContext'

const DemoDone = () => {
  const navigate = useNavigate()
  const { lang } = useLang()
  const { rewards } = usePublicRewards()
  const shirt = rewards.find((reward) => reward.demoOnly)
  const soldOut = shirt?.status === 'sold_out' || shirt?.stock === 0

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 bg-km0-beige-50 px-6 text-center">
      <h1 className="font-brand text-2xl font-black text-km0-blue-800">
        {t('demo.done.title', lang)}
      </h1>
      <p className="font-body text-sm text-muted-foreground">
        {soldOut ? t('demo.done.sold_out', lang) : t('demo.done.body', lang)}
      </p>
      {!soldOut && (
        <Button
          type="button"
          variant="bubblePrimary"
          onClick={() => navigate('/rewards')}
        >
          {t('demo.done.go', lang)}
        </Button>
      )}
      <Button
        type="button"
        variant="bubbleLink"
        onClick={() => navigate('/demo-qr')}
      >
        {t('demo.back', lang)}
      </Button>
    </div>
  )
}

export default DemoDone
