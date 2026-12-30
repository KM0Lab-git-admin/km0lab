/**
 * @km0lab/app — hooks
 *
 * Re-exports de los hooks compartidos entre apps. Añadir aquí los hooks nuevos
 * importándolos desde su archivo y exportándolos.
 *
 * Convención: un archivo por hooks (kebab-case para ficheros de utils/data,
 * `useXxx.ts` para hooks).
 */
export * from './use-breakpoint'
export * from './use-mobile'
export * from './useAuth'
export * from './useNotifications'
export * from './useProfile'
export * from './use-sign-in-methods'
export * from './use-access-doors'
export * from './useFeaturedPromos'
export * from './useHomeActions'
export * from './usePointsActions'
export * from './useHomeRewards'
export * from './useShopPromotions'
export * from './useUserPoints'
export * from './usePointsHistory'
export * from './useMyRedemptions'
export * from './usePublicShops'
export * from './useMyShops'
export * from './usePublicTown'
export * from './useShopCategories'
export * from './usePublicRewards'
export * from './useShareLink'
export * from './useInviteSummary'
export * from './useInviteRewards'
export * from './use-drag-scroll'
export * from './use-notifications-panel'
export * from './use-account'
export * from './use-location-context'
export * from './use-preview-state'
export * from './use-points-config'
export * from './use-invite-link'
export * from './use-invitations'
export * from './use-shops'
export * from './use-shop'
export * from './use-update-required'
export * from './use-territory'
export * from './use-town-choices'
export * from './use-pickup-shops'
export * from './use-town-choice-access'
export * from './use-scope-content'
export * from './use-access-consent'
// La casilla avisa aquí para cargar las redes. El hook del porte no tiene
// candado: esta envoltura es la pública. OJO: no borres la línea
// `export * from './use-access-consent'` — sync-lovable.mjs la volvería a
// añadir (ensureBarrelExport) y el nombre quedaría duplicado.
export { useAccessConsent } from './use-access-networks'
export * from './use-legal-document'
export * from './use-demo-qr'
