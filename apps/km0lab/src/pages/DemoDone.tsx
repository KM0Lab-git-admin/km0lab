import { t } from '@km0lab/app'
import { Button } from '@km0lab/ui'
import { useNavigate } from 'react-router-dom'

import { useLang } from '@/contexts/LangContext'

/** Arrival only. The shirt form is the next encargo. */
const DemoDone = () => {
  const navigate = useNavigate()
  const { lang } = useLang()
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 bg-km0-beige-50 px-6 text-center">
      <h1 className="font-brand text-2xl font-black text-km0-blue-800">
        {t('demo.done.title', lang)}
      </h1>
      <p className="font-body text-sm text-muted-foreground">
        {t('demo.done.body', lang)}
      </p>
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
