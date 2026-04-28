export const NEW_REGIME_SLABS = [
  { min: 0,       max: 300000,  rate: 0    },
  { min: 300001,  max: 600000,  rate: 0.05 },
  { min: 600001,  max: 900000,  rate: 0.10 },
  { min: 900001,  max: 1200000, rate: 0.15 },
  { min: 1200001, max: 1500000, rate: 0.20 },
  { min: 1500001, max: Infinity, rate: 0.30 },
]

export const OLD_REGIME_SLABS = [
  { min: 0,       max: 250000,  rate: 0    },
  { min: 250001,  max: 500000,  rate: 0.05 },
  { min: 500001,  max: 1000000, rate: 0.20 },
  { min: 1000001, max: Infinity, rate: 0.30 },
]

export const SURCHARGE_RATES = [
  { min: 5000000,  max: 10000000, rate: 0.10 },
  { min: 10000001, max: 20000000, rate: 0.15 },
  { min: 20000001, max: 50000000, rate: 0.25 },
  { min: 50000001, max: Infinity, rate: 0.37 },
]

export const STANDARD_DEDUCTION_NEW = 75000
export const STANDARD_DEDUCTION_OLD = 50000
export const MAX_80C = 150000
export const MAX_80CCD1B = 50000
export const MAX_80D_SELF = 25000
export const MAX_80D_PARENTS = 50000
export const MAX_80TTA = 10000
