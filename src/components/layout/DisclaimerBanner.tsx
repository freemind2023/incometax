export default function DisclaimerBanner() {
  return (
    <div className="bg-yellow-400 text-yellow-900 text-center text-xs font-semibold py-2 px-4 z-50 sticky top-0">
      ⚠️ EDUCATIONAL SIMULATION by{' '}
      <a href="https://www.practicaleduskills.com" target="_blank" rel="noopener noreferrer" className="underline font-bold">
        Practical Eduskills
      </a>
      {' '}— NOT affiliated with Govt. of India. For real tax filing visit{' '}
      <a href="https://www.incometax.gov.in" target="_blank" rel="noopener noreferrer" className="underline font-bold">
        incometax.gov.in
      </a>
    </div>
  )
}
