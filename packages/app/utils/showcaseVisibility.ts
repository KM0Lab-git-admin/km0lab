const entryPaths = new Set([
  '/',
  '/onboarding',
  '/how-it-works',
  '/postal-code',
  '/login',
  '/check-email',
])

/** Routes whose own header paints the mark (HomeHero), so the frame must not duplicate it. */
const headerOwnedBadgePaths = new Set(['/home', '/home-registered'])

/** Visibility only: the remembered territory and showcase state are unchanged. */
export function shouldShowShowcaseBadge(
  isShowcase: boolean,
  pathname: string
): boolean {
  return isShowcase && !entryPaths.has(pathname)
}

/** True when the screen's header already renders the mark for this route. */
export function rendersShowcaseBadgeInHeader(pathname: string): boolean {
  return headerOwnedBadgePaths.has(pathname)
}
