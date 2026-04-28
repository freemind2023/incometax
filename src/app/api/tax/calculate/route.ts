import { NextRequest, NextResponse } from 'next/server'
import { calculateTax } from '@/lib/tax/calculator'

export async function POST(req: NextRequest) {
  try {
    const { income, deductions, regime } = await req.json()

    if (typeof income !== 'number' || typeof deductions !== 'number') {
      return NextResponse.json({ data: null, error: 'income and deductions must be numbers' }, { status: 400 })
    }
    if (regime !== 'new' && regime !== 'old') {
      return NextResponse.json({ data: null, error: 'regime must be "new" or "old"' }, { status: 400 })
    }

    const taxableIncome = Math.max(0, Number(income) - Number(deductions))
    const result = calculateTax(taxableIncome, regime)

    return NextResponse.json({ data: { taxableIncome, ...result }, error: null })
  } catch {
    return NextResponse.json({ data: null, error: 'Invalid request body' }, { status: 400 })
  }
}
