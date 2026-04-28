import ITRFormSelector from '@/components/itr/ITRFormSelector'

export default function FileReturnPage() {
  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-800">File Income Tax Return</h1>
        <p className="text-sm text-gray-500 mt-1">Assessment Year 2024-25 — Select appropriate ITR form</p>
      </div>
      <ITRFormSelector />
    </div>
  )
}
