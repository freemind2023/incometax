const STATS = [
  { value: '7.28 Cr', label: 'Returns Filed', color: 'bg-[#003580]' },
  { value: '3.2 Cr',  label: 'Returns Verified', color: 'bg-[#2E7D32]' },
  { value: '₹1.65L Cr', label: 'Refunds Issued', color: 'bg-[#F7941D]' },
  { value: '9.1 Cr', label: 'Registered Users', color: 'bg-[#6B2FC1]' },
]

export default function StatCards() {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-xl font-bold text-[#003580] mb-6 text-center">Statistics at a Glance</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map(({ value, label, color }) => (
            <div key={label} className={`${color} text-white rounded-xl p-6 text-center`}>
              <div className="text-3xl font-black mb-1">{value}</div>
              <div className="text-xs font-medium opacity-90">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
