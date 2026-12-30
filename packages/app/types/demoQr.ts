/** Demo QR circuit: one of the ten businesses a showcase visitor can scan. */
export interface DemoQrShop {
  id: string
  order: number
  name: string
  kind: 'shop' | 'service'
  categorySlug: string
  /** Icon reused from the prototype categories. */
  categoryEmoji: string
  logoUrl?: string
  /** Payload encoded in the printable QR. */
  qrPayload: string
  scanned: boolean
}

export interface DemoQrList {
  shops: DemoQrShop[]
  scannedCount: number
  total: number
}

export interface DemoQrScanResult {
  comercId: string
  comercNom: string
  puntsGuanyats: number
  totalPunts: number
  nivell: number
}

/** Preview-only override read from `?demo=`. */
export type DemoQrPreviewMode =
  | 'default'
  | 'guest'
  | 'loading'
  | 'error'
  | 'all-scanned'
  | 'video-first'
