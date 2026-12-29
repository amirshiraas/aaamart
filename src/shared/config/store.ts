/**
 * Public shop settings. Everything here is visible to customers,
 * so never put passwords or supplier costs in this file.
 */
export type SocialPlatform = 'Facebook' | 'Instagram' | 'TikTok'

export interface StoreConfig {
  name: string
  tagline: string
  /** International format without "+", e.g. "94771234567". Empty hides the WhatsApp links. */
  whatsapp: string
  /** Flat island-wide delivery fee in rupees. null = "confirmed when we call you". */
  deliveryFee: number | null
  /** Full profile links. The follow discount switches on once at least one is filled in. */
  socials: Record<SocialPlatform, string>
  offers: {
    /** Percent off a new customer's first order */
    newCustomerPercent: number
    /** Extra percent off that same order for following every social page */
    followPercent: number
  }
}

export const store: StoreConfig = {
  name: 'AAA Mart',
  tagline: 'Quality you can trust · Island-wide delivery',
  whatsapp: '',
  deliveryFee: null,
  socials: {
    Facebook: '',
    Instagram: '',
    TikTok: '',
  },
  offers: {
    newCustomerPercent: 15,
    followPercent: 15,
  },
}

export const activeSocials = (config: StoreConfig = store) =>
  (Object.entries(config.socials) as [SocialPlatform, string][]).filter(([, url]) => url !== '')

export const followOfferEnabled = (config: StoreConfig = store) => activeSocials(config).length > 0
