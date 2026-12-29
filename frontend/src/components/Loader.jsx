import { theme } from '../theme'

const Loader = ({ text = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-14 gap-3">
      <div className="w-8 h-8 border-4 border-stone-200 border-t-[#1a362d] rounded-full animate-spin" />
      <p className={`text-xs font-medium ${theme.mutedText}`}>{text}</p>
    </div>
  )
}

export default Loader