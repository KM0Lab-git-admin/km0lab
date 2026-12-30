import { t } from '@km0lab/app'
import { Button } from '@km0lab/ui'
import { ChevronDown } from 'lucide-react'

import Km0Logo from '@/components/Km0Logo'
import NotificationBell from '@/components/NotificationBell'
import TownArt from '@/components/TownArt'
import UserGreeting from '@/components/UserGreeting'
import { useLang } from '@/contexts/LangContext'

export interface HomeHeroProps {
  cityName: string
  hasAlerts: boolean
  onToggleAlerts: () => void
  showGreeting?: boolean
  townArtSrc?: string | null
  /** Grouped scopes: the town name is the dropdown. */
  onChangeTown?: () => void
  /** Showcase mark above the town name when the territory comes from the demo list. */
  showcaseBadge?: boolean
}

const HomeHero = ({
  cityName,
  hasAlerts,
  onToggleAlerts,
  showGreeting = true,
  townArtSrc,
  onChangeTown,
  showcaseBadge = false,
}: HomeHeroProps) => {
  const { lang } = useLang()
  const townTitle = onChangeTown ? (
    <h1 className="min-w-0 max-w-full">
      <Button
        variant="bubbleSurface"
        type="button"
        onClick={onChangeTown}
        aria-haspopup="dialog"
        className="h-auto min-h-0 max-w-full gap-1 whitespace-normal p-0 text-left font-brand text-[21px] font-black leading-tight text-km0-blue-800"
      >
        {cityName}
        <ChevronDown
          aria-hidden
          className="!h-4 !w-4 shrink-0"
          strokeWidth={3}
        />
      </Button>
    </h1>
  ) : (
    <h1 className="min-w-0 font-brand text-[21px] font-black leading-tight text-km0-blue-800">
      {cityName}
    </h1>
  )
  return (
    <header className="relative z-20 shrink-0 overflow-hidden bg-km0-yellow-500 shadow-[var(--shadow-bubble)]">
      <div className="home-hero-band">
        <div className="home-hero-copy">
          {showcaseBadge && (
            <span className="pointer-events-none shrink-0 rounded-full bg-muted/90 px-2 py-0.5 font-ui text-[10px] font-semibold leading-none text-muted-foreground">
              {t('demo.badge', lang)}
            </span>
          )}
          {townTitle}
          <Km0Logo className="h-home-logo w-auto max-w-full" />
        </div>
        <div className="home-hero-art-slot">
          <TownArt src={townArtSrc} className="home-hero-art" />
          <div className="home-hero-bell">
            <NotificationBell
              hasAlerts={hasAlerts}
              onClick={onToggleAlerts}
              ariaLabel={t(
                hasAlerts ? 'notifications.unread' : 'notifications.none',
                lang
              )}
              className="bg-card/50"
            />
          </div>
        </div>
      </div>
      {showGreeting && (
        <div>
          <UserGreeting name="Albert" points={1259} nextLevel={3000} />
        </div>
      )}
    </header>
  )
}
export default HomeHero
