import { describe, expect, it } from 'vitest'

import { scannedShopIds, splitPickupShops } from '../hooks/use-pickup-shops'
import { toPickupShop, toPickupStatus } from '../utils/redemptionMapper'

describe('comercios de recogida', () => {
  it('solo cuenta un escaneo cuando el historial trae el id del comercio', () => {
    const ids = scannedShopIds([
      { type: 'scan', shop_id: 'forn' },
      { type: 'first_scan', shop_id: 'cafe' },
      { type: 'scan', shop_id: '  ' },
      { type: 'scan', shop_id: null },
      { type: 'welcome', shop_id: 'ajuntament' },
      { type: 'redemption', shop_id: 'forn' },
    ])
    expect([...ids]).toEqual(['forn', 'cafe'])
  })

  it('separa por id, aunque dos comercios se llamen igual', () => {
    const shops = [
      { id: 'a', name: 'Cal Sastre', address: 'Major 1', logo_url: null },
      { id: 'b', name: 'Cal Sastre', address: 'Major 2', logo_url: 'logo.png' },
    ]
    const { scannedShops, otherShops } = splitPickupShops(shops, new Set(['b']))
    expect(scannedShops.map((shop) => shop.id)).toEqual(['b'])
    expect(scannedShops[0]?.hasScanned).toBe(true)
    expect(scannedShops[0]?.imageUrl).toBe('logo.png')
    expect(otherShops.map((shop) => shop.id)).toEqual(['a'])
    expect(otherShops[0]?.hasScanned).toBe(false)
  })
})

describe('estado de la recogida', () => {
  it.each([
    ['requested', 'en_route'],
    ['pending_preparation', 'en_route'],
    ['prepared', 'en_route'],
    ['pending_pickup', 'ready_for_pickup'],
    ['delivered', 'picked_up'],
  ])('%s → %s', (api, pickup) => {
    expect(toPickupStatus(api)).toBe(pickup)
  })

  it('un vale no tiene estado de recogida', () => {
    expect(toPickupStatus('pending_use')).toBeUndefined()
    expect(toPickupStatus('used')).toBeUndefined()
  })

  it('el comercio sale del canje, con nombre y dirección', () => {
    expect(
      toPickupShop({
        shop_id: 's1',
        shop_name: 'Cal Sastre',
        shop_address: 'Major 4',
      })
    ).toEqual({ id: 's1', name: 'Cal Sastre', address: 'Major 4' })
    expect(
      toPickupShop({ shop_id: null, shop_name: null, shop_address: null })
    ).toBeUndefined()
  })
})
