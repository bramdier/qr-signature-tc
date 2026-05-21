/** Default company shown in the QR payload and UI. */
export const DEFAULT_COMPANY = 'Trans Continent'

/**
 * Replace with real signers. Order controls dropdown order.
 * Keep at least one entry so the QR always has a value.
 */
export const SIGNER_NAMES = [
  'Abraham Dier Spiez',
  'Elvita',
  'Rafie Henandto',
  'Welem Bambulu',
] as const

/**
 * Replace with real titles. Order controls dropdown order.
 */
export const POSITIONS = [
  'Director',
  'Manager',
  'Marketing Supervisor',
] as const

export type SignerName = (typeof SIGNER_NAMES)[number]
export type Position = (typeof POSITIONS)[number]
