import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Search, BookOpen, CreditCard, ShieldCheck, HelpCircle, Download, User, FileText, Info } from 'lucide-react'

const FAQ_DATA = [
  {
    category: 'How to File Returns',
    icon: FileText,
    color: 'bg-blue-50 text-blue-600',
    faqs: [
      { q: 'What is ITR and who should file it?', a: 'ITR (Income Tax Return) is a form filed with the IT Department reporting income, deductions, and taxes paid. Anyone with gross income exceeding basic exemption limit must file.' },
      { q: 'What is the due date for filing ITR?', a: 'For AY 2024-25, the due date for individuals (non-audit cases) is 31 July 2025. For audit cases, it is 31 October 2025.' },
      { q: 'Which ITR form should I use?', a: 'ITR-1 (Sahaj) for salaried individuals with income up to ₹50L. ITR-2 for those with capital gains. ITR-3 for business income. ITR-4 for presumptive taxation.' },
      { q: 'What documents do I need to file ITR?', a: 'Form 16 from employer, bank statements, investment proofs for 80C/80D, home loan certificate (24b), AIS/Form 26AS.' },
      { q: 'Can I file a revised return?', a: 'Yes, you can file a revised return within 3 months before the end of the relevant assessment year or before completion of assessment, whichever is earlier.' },
    ],
  },
  {
    category: 'Tax Slabs 2024-25',
    icon: Info,
    color: 'bg-orange-50 text-orange-600',
    faqs: [
      { q: 'What are the New Tax Regime slabs for FY 2024-25?', a: 'Up to ₹3L: Nil | ₹3-6L: 5% | ₹6-9L: 10% | ₹9-12L: 15% | ₹12-15L: 20% | Above ₹15L: 30%. Standard deduction: ₹75,000.' },
      { q: 'What are the Old Tax Regime slabs?', a: 'Up to ₹2.5L: Nil | ₹2.5-5L: 5% | ₹5-10L: 20% | Above ₹10L: 30%. Standard deduction: ₹50,000.' },
      { q: 'What is Rebate u/s 87A?', a: 'Under New Regime: Tax rebate of up to ₹25,000 for income up to ₹7L (effectively nil tax). Under Old Regime: Rebate up to ₹12,500 for income up to ₹5L.' },
      { q: 'Is surcharge applicable?', a: 'Surcharge applies on income above ₹50 lakh: 10% on ₹50L-1Cr, 15% on ₹1-2Cr, 25% on ₹2-5Cr, 37% above ₹5Cr. Plus 4% health & education cess on total tax.' },
    ],
  },
  {
    category: 'Deductions',
    icon: BookOpen,
    color: 'bg-green-50 text-green-600',
    faqs: [
      { q: 'What deductions are available under Section 80C?', a: 'LIC premium, PPF, EPF, ELSS, NSC, tuition fees, home loan principal, Sukanya Samriddhi. Maximum deduction: ₹1,50,000.' },
      { q: 'What is Section 80D?', a: 'Deduction for health insurance premiums: Up to ₹25,000 for self/family; extra ₹25,000 for parents (₹50,000 if senior citizen).' },
      { q: 'Can I claim HRA exemption?', a: 'HRA exemption (Section 10(13A)) is available under Old Regime only. It is the minimum of: actual HRA, 50%/40% of salary, or actual rent minus 10% of salary.' },
      { q: 'What is Section 80CCD(1B)?', a: 'Additional deduction of up to ₹50,000 for NPS contributions over and above Section 80C limit. Available under Old Regime.' },
    ],
  },
  {
    category: 'e-Verification',
    icon: ShieldCheck,
    color: 'bg-purple-50 text-purple-600',
    faqs: [
      { q: 'How do I e-verify my return?', a: 'You can e-verify via Aadhaar OTP, Net banking, Demat account, Bank account EVC, or by sending signed ITR-V to CPC Bengaluru.' },
      { q: 'What is the deadline for e-verification?', a: 'ITR must be e-verified within 30 days of filing. Unverified returns are treated as not filed.' },
      { q: 'What is ITR-V?', a: 'ITR-V (Verification Form) is a one-page document generated after filing. Must be signed in blue ink and sent to CPC, Bengaluru by ordinary/speed post if not e-verified.' },
    ],
  },
  {
    category: 'Challan Payments',
    icon: CreditCard,
    color: 'bg-teal-50 text-teal-600',
    faqs: [
      { q: 'What is Challan 280?', a: 'Challan 280 is used for paying Income Tax — Advance Tax, Self Assessment Tax, Tax on Distributed Income, and Surtax.' },
      { q: 'What is advance tax?', a: 'Advance tax is payable if tax liability exceeds ₹10,000. Instalments: 15% by June 15, 45% by Sep 15, 75% by Dec 15, 100% by March 15.' },
      { q: 'How do I check challan status?', a: 'Log in to the portal → Challan Status. Or verify through OLTAS on TIN-NSDL website using BSR code and challan serial number.' },
    ],
  },
  {
    category: 'Login Issues',
    icon: User,
    color: 'bg-red-50 text-red-600',
    faqs: [
      { q: 'I forgot my password. How to reset?', a: 'Click "Forgot Password" on the login page. Enter your registered email and a reset link will be sent (simulation).' },
      { q: 'How do I register as a new user?', a: 'Click "Register" → Select taxpayer type → Enter PAN/basic details → Set password → Verify mobile OTP.' },
      { q: 'My PAN shows as already registered?', a: 'Each PAN can only have one account. Use the "Forgot Password" option to recover your account, or contact the helpline.' },
    ],
  },
]

const GLOSSARY = [
  ['PAN', 'Permanent Account Number — 10-digit alphanumeric identifier issued by IT Department'],
  ['TAN', 'Tax Deduction and Collection Account Number — 10-digit number for TDS/TCS deductors'],
  ['AY', 'Assessment Year — The year in which income earned in the previous financial year is assessed'],
  ['FY', 'Financial Year — April 1 to March 31'],
  ['TDS', 'Tax Deducted at Source — Tax deducted by the payer before making payments'],
  ['AIS', 'Annual Information Summary — Comprehensive statement of taxpayer financial transactions'],
  ['ITR', 'Income Tax Return — Form for declaring income and taxes to the IT Department'],
  ['HRA', 'House Rent Allowance — Allowance given by employer for rental expenses'],
  ['PPF', 'Public Provident Fund — Government-backed long-term savings scheme'],
  ['ELSS', 'Equity-Linked Savings Scheme — Tax-saving mutual fund under Section 80C'],
  ['CPC', 'Centralized Processing Centre — IT Department centre in Bengaluru for ITR processing'],
  ['BSR', 'Basic Statistical Return — Code used for identifying bank branches in tax payments'],
]

export default function HelpPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50">
        {/* Search */}
        <div className="bg-[#003580] py-12">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h1 className="text-3xl font-bold text-white mb-6">Help Centre</h1>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input className="w-full pl-12 pr-4 py-3 rounded-xl text-gray-800 text-sm shadow-lg" placeholder="Search for help topics…" />
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 py-10">
          {/* FAQ Categories */}
          <h2 className="text-xl font-bold text-gray-800 mb-6">Frequently Asked Questions</h2>
          <div className="grid md:grid-cols-2 gap-6 mb-10">
            {FAQ_DATA.map(({ category, icon: Icon, color, faqs }) => (
              <div key={category} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <div className={`flex items-center gap-3 px-4 py-3 border-b border-gray-100`}>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-semibold text-gray-800 text-sm">{category}</h3>
                </div>
                <Accordion multiple={false} className="px-2">
                  {faqs.map((faq, i) => (
                    <AccordionItem key={i} value={`${category}-${i}`}>
                      <AccordionTrigger className="text-sm text-left hover:no-underline px-2">{faq.q}</AccordionTrigger>
                      <AccordionContent className="text-sm text-gray-600 px-2">{faq.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>

          {/* Glossary */}
          <h2 className="text-xl font-bold text-gray-800 mb-4">Tax Glossary</h2>
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full text-sm">
              <tbody>
                {GLOSSARY.map(([term, def]) => (
                  <tr key={term} className="border-b border-gray-100 last:border-0 hover:bg-gray-50/50">
                    <td className="px-4 py-3 font-bold text-[#003580] w-24">{term}</td>
                    <td className="px-4 py-3 text-gray-700">{def}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
