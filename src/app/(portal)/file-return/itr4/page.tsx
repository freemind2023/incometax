import Link from 'next/link'
import { FileText, ArrowLeft } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export default function ITR4Page() {
  return (
    <div className="max-w-2xl">
      <Link href="/file-return" className={cn(buttonVariants({ variant: 'outline' }), 'mb-4 inline-flex')}>
        <ArrowLeft className="w-4 h-4 mr-2" />Back to Form Selection
      </Link>
      <div className="bg-white rounded-xl border border-gray-200 p-8 text-center space-y-4">
        <div className="bg-orange-50 w-16 h-16 rounded-xl flex items-center justify-center mx-auto">
          <FileText className="w-8 h-8 text-[#F7941D]" />
        </div>
        <h1 className="text-xl font-bold text-gray-800">ITR-4 Sugam — Coming Soon</h1>
        <p className="text-sm text-gray-500 max-w-sm mx-auto">
          ITR-4 for presumptive income under sections 44AD, 44ADA, 44AE
          is under development in this simulation.
        </p>
        <Link href="/file-return/itr1" className={cn(buttonVariants(), 'bg-[#003580] hover:bg-[#0052A5] text-white')}>
          Try ITR-1 Sahaj
        </Link>
      </div>
    </div>
  )
}
