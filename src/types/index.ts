export interface Profile {
  id: string
  pan: string | null
  full_name: string | null
  date_of_birth: string | null
  mobile: string | null
  email: string | null
  aadhaar_last4: string | null
  taxpayer_type: 'individual' | 'huf' | 'company' | 'firm'
  created_at: string
  updated_at: string
}

export interface ITRFiling {
  id: string
  user_id: string
  assessment_year: string
  itr_form: string
  filing_status: 'draft' | 'submitted' | 'processed' | 'verified'
  gross_income: number
  total_deductions: number
  taxable_income: number
  tax_payable: number
  tds_credit: number
  refund_amount: number
  acknowledgement_no: string | null
  filed_at: string | null
  created_at: string
  updated_at: string
}

export interface IncomeDetail {
  id: string
  filing_id: string
  income_source: string
  employer_name: string | null
  gross_amount: number
  exempt_amount: number
  taxable_amount: number
  created_at: string
}

export interface Deduction {
  id: string
  filing_id: string
  section: string
  description: string | null
  amount: number
  created_at: string
}

export interface TaxPayment {
  id: string
  user_id: string
  challan_no: string | null
  payment_type: string
  assessment_year: string
  amount: number
  bank_name: string | null
  payment_date: string | null
  bsr_code: string | null
  status: string
  created_at: string
}

export interface Notice {
  id: string
  user_id: string
  notice_type: string
  section: string | null
  description: string | null
  issued_date: string | null
  response_due: string | null
  status: 'pending' | 'responded' | 'resolved'
  created_at: string
}

export interface AISData {
  id: string
  user_id: string
  financial_year: string
  transaction_type: string
  deductor_name: string | null
  amount: number
  tds_amount: number
  created_at: string
}

export interface TaxCalculationResult {
  basicTax: number
  surcharge: number
  cess: number
  totalTax: number
}

export interface TaxCalculationInput {
  income: number
  deductions: number
  regime: 'new' | 'old'
}
