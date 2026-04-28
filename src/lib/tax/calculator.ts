import { NEW_REGIME_SLABS, OLD_REGIME_SLABS, SURCHARGE_RATES } from './slabs'
import type { TaxCalculationResult } from '@/types'

export function calculateTax(income: number, regime: 'new' | 'old'): TaxCalculationResult {
  const slabs = regime === 'new' ? NEW_REGIME_SLABS : OLD_REGIME_SLABS
  let tax = 0

  for (const slab of slabs) {
    if (income <= slab.min) break
    const taxable = Math.min(income, slab.max) - slab.min
    tax += taxable * slab.rate
  }

  // Rebate u/s 87A
  if (regime === 'new' && income <= 700000) tax = 0
  if (regime === 'old' && income <= 500000) tax = 0

  // Surcharge
  let surcharge = 0
  for (const s of SURCHARGE_RATES) {
    if (income > s.min && income <= s.max) {
      surcharge = tax * s.rate
      break
    }
  }

  const cess = (tax + surcharge) * 0.04

  return {
    basicTax: Math.round(tax),
    surcharge: Math.round(surcharge),
    cess: Math.round(cess),
    totalTax: Math.round(tax + surcharge + cess),
  }
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function generateAcknowledgementNo(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  return Array.from({ length: 17 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
}

export function generateChallanNo(): string {
  return `CHL${Date.now().toString().slice(-10)}`
}

export function generateBSRCode(): string {
  return Math.floor(1000000 + Math.random() * 9000000).toString()
}
