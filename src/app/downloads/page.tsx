import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Download } from 'lucide-react'

const ITR_FORMS = [
  { name: 'ITR-1 Sahaj', desc: 'For resident individuals with salary, one house property, and other sources (income ≤ ₹50L)', format: 'PDF', ay: '2024-25' },
  { name: 'ITR-2',       desc: 'For individuals/HUF not having income from business or profession', format: 'PDF', ay: '2024-25' },
  { name: 'ITR-3',       desc: 'For individuals/HUF having income from profits and gains of business/profession', format: 'PDF', ay: '2024-25' },
  { name: 'ITR-4 Sugam', desc: 'For presumptive income from business and profession (44AD, 44ADA, 44AE)', format: 'PDF', ay: '2024-25' },
  { name: 'ITR-5',       desc: 'For firms, LLPs, AOPs, BOIs, artificial juridical persons', format: 'PDF', ay: '2024-25' },
  { name: 'ITR-6',       desc: 'For companies other than those claiming exemption under section 11', format: 'PDF', ay: '2024-25' },
  { name: 'ITR-7',       desc: 'For persons required to furnish return under sections 139(4A)/4B/4C/4D', format: 'PDF', ay: '2024-25' },
]

const OTHER_FORMS = [
  { name: 'Form 15G', desc: 'Declaration by resident individual/HUF for no TDS on interest', format: 'PDF' },
  { name: 'Form 15H', desc: 'Declaration by senior citizen for no TDS on interest', format: 'PDF' },
  { name: 'Form 12BB', desc: 'Statement of particulars for claiming deductions', format: 'PDF' },
  { name: 'Form 10E',  desc: 'Form for relief under section 89 for salary arrears', format: 'PDF' },
  { name: 'Form 26AS', desc: 'Annual Tax Statement (Tax Credit Statement)', format: 'PDF' },
  { name: 'Form 16',   desc: 'Certificate of TDS on Salary (issued by employer)', format: 'PDF' },
]

const UTILITIES = [
  { name: 'ITR-1 Excel Utility', desc: 'Offline utility for preparing and validating ITR-1', format: 'Excel', ay: '2024-25' },
  { name: 'ITR-2 Excel Utility', desc: 'Offline utility for preparing and validating ITR-2', format: 'Excel', ay: '2024-25' },
  { name: 'ITR-3 Excel Utility', desc: 'Offline utility for preparing and validating ITR-3', format: 'Excel', ay: '2024-25' },
  { name: 'Prefill JSON Tool',   desc: 'Download pre-filled JSON from portal for offline filing', format: 'JSON', ay: '2024-25' },
]

type DownloadItem = { name: string; desc: string; format: string; ay?: string }
const DownloadTable = ({ items }: { items: DownloadItem[] }) => (
  <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
    <table className="w-full text-sm">
      <thead className="bg-gray-50 border-b border-gray-200">
        <tr>
          {['Name', 'Description', 'Format', 'Action'].map(h => (
            <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item.name} className="border-b border-gray-100 last:border-0 hover:bg-gray-50/50">
            <td className="px-4 py-3 font-semibold text-[#003580]">{item.name}</td>
            <td className="px-4 py-3 text-gray-600 max-w-sm">{item.desc}</td>
            <td className="px-4 py-3">
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded font-mono">{item.format}</span>
            </td>
            <td className="px-4 py-3">
              <button className="flex items-center gap-1 text-xs text-[#0052A5] hover:text-[#F7941D] font-semibold transition-colors duration-150">
                <Download className="w-3 h-3" />
                Download
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

export default function DownloadsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50">
        <div className="bg-[#003580] py-8">
          <div className="max-w-5xl mx-auto px-4">
            <h1 className="text-2xl font-bold text-white">Downloads</h1>
            <p className="text-blue-200 text-sm mt-1">ITR Forms, Utilities, and other documents</p>
          </div>
        </div>
        <div className="max-w-5xl mx-auto px-4 py-8">
          <Tabs defaultValue="itr">
            <TabsList className="mb-6">
              <TabsTrigger value="itr">ITR Forms</TabsTrigger>
              <TabsTrigger value="other">Other Forms</TabsTrigger>
              <TabsTrigger value="utilities">Utilities</TabsTrigger>
            </TabsList>
            <TabsContent value="itr"><DownloadTable items={ITR_FORMS} /></TabsContent>
            <TabsContent value="other"><DownloadTable items={OTHER_FORMS} /></TabsContent>
            <TabsContent value="utilities"><DownloadTable items={UTILITIES} /></TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </>
  )
}
