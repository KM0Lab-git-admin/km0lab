import { z } from 'zod'

import {
  toPickupShop,
  toPickupStatus,
  toRedemptionStatus,
} from '../utils/redemptionMapper'

import { notifyAccountChanged } from './accountEvents'
import {
  apiFetch,
  redemptionOutSchema,
  type RedemptionOut,
} from './km0labClient'

import type { PickupShop, Redemption } from '../types/redemption'
import type { Reward } from '../types/reward'

/**
 * Canjes del vecino con sesión. GET /redemptions (Bearer).
 */
export const listMyRedemptions = async (): Promise<RedemptionOut[]> => {
  return apiFetch('/redemptions', {
    auth: true,
    schema: z.array(redemptionOutSchema),
  })
}

/**
 * Canjea un premio: `POST /redemptions`. El servidor valida saldo, stock y
 * municipio, descuenta los puntos y, si el premio es un vale, emite el
 * código de recogida (`code`); en productos y experiencias no hay código.
 *
 * Costura con Lovable (`src/services/redemptions.ts`, simulado allí).
 */
const isDeliveryReward = (kind: Reward['kind']) =>
  kind === 'product' || kind === 'ticket'

export type ShippingDetails = {
  name: string
  address: string
  size: string
  phone?: string
}

export const redeemReward = async (
  reward: Pick<
    Reward,
    | 'id'
    | 'title'
    | 'description'
    | 'category'
    | 'kind'
    | 'valueLabel'
    | 'imageUrl'
  >,
  pickupShop?: Pick<PickupShop, 'id'> | null,
  shipping?: ShippingDetails | null
): Promise<Redemption> => {
  const shopId =
    !shipping && isDeliveryReward(reward.kind) && pickupShop?.id
      ? pickupShop.id
      : undefined
  const out = await apiFetch('/redemptions', {
    method: 'POST',
    auth: true,
    body: {
      reward_id: reward.id,
      ...(shopId ? { shop_id: shopId } : {}),
      ...(shipping
        ? {
            ship_name: shipping.name,
            ship_address: shipping.address,
            ship_size: shipping.size,
            ...(shipping.phone ? { ship_phone: shipping.phone } : {}),
          }
        : {}),
    },
    schema: redemptionOutSchema,
  })
  notifyAccountChanged()
  const shop = toPickupShop(out)
  return {
    id: out.id,
    rewardId: reward.id,
    rewardTitle: reward.title,
    rewardDescription: reward.description,
    rewardCategory: reward.category,
    rewardKind: reward.kind,
    costPoints: out.points_spent,
    valueLabel: out.amount?.trim() || reward.valueLabel,
    status: toRedemptionStatus(out.status),
    code: out.code?.trim() || null,
    shopName: shop?.name || undefined,
    pickupShop: shop,
    pickupStatus: toPickupStatus(out.status),
    redeemedAt: out.requested_at,
    imageUrl: reward.imageUrl ?? null,
    hasImage: Boolean(reward.imageUrl),
  }
}
