import { CheckCircle, Clock, AlertCircle, FileText } from 'lucide-react'

const ACTIVITIES = [
  { icon: FileText,     color: 'text-blue-500',   label: 'ITR-1 draft saved',                     time: '2 hours ago' },
  { icon: CheckCircle,  color: 'text-green-500',  label: 'Form 26AS downloaded for AY 2024-25',   time: 'Yesterday' },
  { icon: AlertCircle,  color: 'text-orange-500', label: 'Notice 143(1) received',                time: '2 days ago' },
  { icon: Clock,        color: 'text-purple-500', label: 'Advance Tax payment recorded',          time: '1 week ago' },
  { icon: CheckCircle,  color: 'text-green-500',  label: 'AIS data verified for FY 2024-25',      time: '1 week ago' },
]

export default function RecentActivity() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <h3 className="font-semibold text-gray-800 mb-4 text-sm">Recent Activity</h3>
      <div className="space-y-3">
        {ACTIVITIES.map(({ icon: Icon, color, label, time }, i) => (
          <div key={i} className="flex items-start gap-3">
            <Icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${color}`} />
            <div className="flex-1 min-w-0">
              <div className="text-sm text-gray-700">{label}</div>
              <div className="text-xs text-gray-400">{time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
