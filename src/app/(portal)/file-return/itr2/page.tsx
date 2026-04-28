import Link from 'next/link'
import { FileText, ArrowLeft } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export default function ITR2Page() {
  return (
    <div className="max-w-2xl">
      <Link href="/file-return" className={cn(buttonVariants({ variant: 'outline' }), 'mb-4 inline-flex')}>
        <ArrowLeft className="w-4 h-4 mr-2" />Back to Form Selection
      </Link>
      <div className="bg-white rounded-xl border border-gray-200 p-8 text-center space-y-4">
        <div className="bg-blue-50 w-16 h-16 rounded-xl flex items-center justify-center mx-auto">
          <FileText className="w-8 h-8 text-[#003580]" />
        </div>
        <h1 className="text-xl font-bold text-gray-800">ITR-2 — Coming Soon</h1>
        <p className="text-sm text-gray-500 max-w-sm mx-auto">
          ITR-2 for individuals and HUF not having income from business/profession
          is under development in this simulation. Use ITR-1 for the full experience.
        </p>
        <Link href="/file-return/itr1" className={cn(buttonVariants(), 'bg-[#003580] hover:bg-[#0052A5] text-white')}>
          Try ITR-1 Sahaj
        </Link>
      </div>
    </div>
  )
}
