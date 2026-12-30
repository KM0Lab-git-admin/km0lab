import {
  DEMO_CONTACT_WHO,
  DEMO_LIKED,
  DEMO_WHO,
  DEMO_WOULD,
  postDemoSurvey,
  t,
  type TKey,
} from '@km0lab/app'
import { Button } from '@km0lab/ui'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import ScreenHeader from '@/components/ScreenHeader'
import { useLang } from '@/contexts/LangContext'

const fieldCls =
  'w-full rounded-xl border-2 border-km0-blue-700/20 bg-background px-3 font-body text-base text-foreground placeholder:text-muted-foreground focus:border-km0-blue-700 focus:outline-none'
const inputCls = `h-11 ${fieldCls}`

const WHO_LABEL: Record<(typeof DEMO_WHO)[number], TKey> = {
  'Un veí o veïna': 'demo.who.neighbour',
  'Tinc un comerç': 'demo.who.shop',
  'Treballo a un ajuntament': 'demo.who.council',
  "Soc d'una associació de comerciants": 'demo.who.association',
  'Una altra cosa': 'demo.who.other',
}

const LIKED_LABEL: Record<(typeof DEMO_LIKED)[number], TKey> = {
  "L'agenda i les notícies del poble": 'demo.liked.agenda',
  'Els comerços i les seves ofertes': 'demo.liked.shops',
  'Sumar punts escanejant': 'demo.liked.points',
  'Els premis': 'demo.liked.prizes',
  'Res en especial': 'demo.liked.nothing',
}

const WOULD_LABEL: Record<(typeof DEMO_WOULD)[number], TKey> = {
  Sí: 'demo.would.yes',
  Potser: 'demo.would.maybe',
  No: 'demo.would.no',
}

const DemoSurvey = () => {
  const navigate = useNavigate()
  const { lang } = useLang()
  const [who, setWho] = useState('')
  const [municipality, setMunicipality] = useState('')
  const [rating, setRating] = useState(0)
  const [liked, setLiked] = useState<string[]>([])
  const [would, setWould] = useState('')
  const [comment, setComment] = useState('')
  const [contact, setContact] = useState(false)
  const [phone, setPhone] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState(false)
  const [sent, setSent] = useState(false)
  const canContact = DEMO_CONTACT_WHO.has(who)

  const toggleLiked = (value: string) =>
    setLiked((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value]
    )

  const submit = async () => {
    if (!who || !municipality.trim() || !rating || liked.length === 0 || !would)
      return
    if (canContact && contact && !phone.trim()) return
    setSending(true)
    setError(false)
    try {
      const answers: Record<string, unknown> = {
        who,
        municipality: municipality.trim(),
        rating,
        liked,
        would_use: would,
        comment: comment.trim(),
      }
      if (canContact && contact && phone.trim()) answers.phone = phone.trim()
      await postDemoSurvey(answers, canContact && contact)
      setSent(true)
    } catch {
      setError(true)
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="flex h-full flex-col bg-km0-beige-50">
      <ScreenHeader
        title={t('demo.survey.title', lang)}
        onBack={() => navigate('/demo-qr')}
        backAriaLabel={t('demo.back', lang)}
      />
      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-8">
        {sent ? (
          <>
            <p className="font-body text-sm text-km0-blue-800">
              {t('demo.survey.thanks', lang)}
            </p>
            <Button
              type="button"
              variant="bubblePrimary"
              onClick={() => navigate('/demo-qr')}
            >
              {t('demo.back', lang)}
            </Button>
          </>
        ) : (
          <>
            <p className="font-body text-xs leading-relaxed text-muted-foreground">
              {t('demo.survey.legal', lang)}{' '}
              <Link to="/privacitat" className="underline">
                {t('legal.privacy.title', lang)}
              </Link>
            </p>
            <fieldset className="flex flex-col gap-2">
              <legend className="font-ui text-sm font-extrabold text-km0-blue-800">
                {t('demo.survey.who', lang)}
              </legend>
              {DEMO_WHO.map((value) => (
                <label
                  key={value}
                  className="flex items-center gap-2 font-body text-sm text-foreground"
                >
                  <input
                    type="radio"
                    name="who"
                    checked={who === value}
                    onChange={() => {
                      setWho(value)
                      if (!DEMO_CONTACT_WHO.has(value)) setContact(false)
                    }}
                  />
                  {t(WHO_LABEL[value], lang)}
                </label>
              ))}
            </fieldset>
            <label className="flex flex-col gap-1 font-ui text-sm font-extrabold text-km0-blue-800">
              {t('demo.survey.town', lang)}
              <input
                className={inputCls}
                value={municipality}
                maxLength={80}
                onChange={(event) => setMunicipality(event.target.value)}
              />
            </label>
            <fieldset className="flex flex-col gap-2">
              <legend className="font-ui text-sm font-extrabold text-km0-blue-800">
                {t('demo.survey.rating', lang)}
              </legend>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((value) => (
                  <Button
                    key={value}
                    type="button"
                    variant={
                      rating === value ? 'bubblePrimary' : 'bubbleSecondary'
                    }
                    onClick={() => setRating(value)}
                    className="min-h-11 flex-1"
                  >
                    {value}
                  </Button>
                ))}
              </div>
            </fieldset>
            <fieldset className="flex flex-col gap-2">
              <legend className="font-ui text-sm font-extrabold text-km0-blue-800">
                {t('demo.survey.liked', lang)}
              </legend>
              {DEMO_LIKED.map((value) => (
                <label
                  key={value}
                  className="flex items-center gap-2 font-body text-sm text-foreground"
                >
                  <input
                    type="checkbox"
                    checked={liked.includes(value)}
                    onChange={() => toggleLiked(value)}
                  />
                  {t(LIKED_LABEL[value], lang)}
                </label>
              ))}
            </fieldset>
            <fieldset className="flex flex-col gap-2">
              <legend className="font-ui text-sm font-extrabold text-km0-blue-800">
                {t('demo.survey.would', lang)}
              </legend>
              {DEMO_WOULD.map((value) => (
                <label
                  key={value}
                  className="flex items-center gap-2 font-body text-sm text-foreground"
                >
                  <input
                    type="radio"
                    name="would"
                    checked={would === value}
                    onChange={() => setWould(value)}
                  />
                  {t(WOULD_LABEL[value], lang)}
                </label>
              ))}
            </fieldset>
            <label className="flex flex-col gap-1 font-ui text-sm font-extrabold text-km0-blue-800">
              {t('demo.survey.comment', lang)}
              <textarea
                className={fieldCls}
                value={comment}
                maxLength={500}
                rows={3}
                onChange={(event) => setComment(event.target.value)}
              />
            </label>
            {canContact && (
              <label className="flex items-start gap-2 font-body text-sm text-foreground">
                <input
                  type="checkbox"
                  checked={contact}
                  onChange={(event) => setContact(event.target.checked)}
                />
                {t('demo.survey.contact', lang)}
              </label>
            )}
            {canContact && contact && (
              <label className="flex flex-col gap-1 font-ui text-sm font-extrabold text-km0-blue-800">
                {t('demo.survey.phone', lang)}
                <input
                  className={inputCls}
                  value={phone}
                  maxLength={80}
                  onChange={(event) => setPhone(event.target.value)}
                />
              </label>
            )}
            {error && (
              <p className="font-body text-sm text-destructive">
                {t('demo.survey.error', lang)}
              </p>
            )}
            <Button
              type="button"
              variant="bubblePrimary"
              disabled={sending}
              onClick={submit}
            >
              {t('demo.survey.send', lang)}
            </Button>
          </>
        )}
      </div>
    </div>
  )
}

export default DemoSurvey
