import type { DemoQrList, DemoQrScanResult } from '../types/demoQr'

/** Production seam for the guided demo. The screens come from the prototype. */

export function useDemoQrShops(): {
  data: DemoQrList | null
  loading: boolean
  error: boolean
  reload: () => void
  forceGuest: boolean
  scan: (shopId: string) => Promise<DemoQrScanResult>
} {
  return {
    data: null,
    loading: false,
    error: false,
    reload() {},
    forceGuest: false,
    async scan(_shopId: string): Promise<DemoQrScanResult> {
      throw new Error('pending')
    },
  }
}

export function useDemoVideo(_enabled: boolean) {
  return {
    open: false,
    close() {},
    replay() {},
  }
}
