import { Link, useLocation } from 'react-router-dom'
import { theme } from '../theme'

const ThankYou = () => {
  const { state } = useLocation()
  console.log('[ThankYou] Order state:', state)

  return (
    <div className={`${theme.bg} min-h-[calc(100vh-140px)] flex items-center justify-center px-4 py-12`}>
      <div className={`${theme.cardBg} border ${theme.border} rounded-2xl p-8 max-w-md w-full text-center shadow-sm`}>
        <div className={`w-14 h-14 mx-auto rounded-full ${theme.softBg} flex items-center justify-center text-2xl ${theme.primaryText} mb-4`}>
          ✓
        </div>
        <p className={`text-[11px] font-semibold uppercase tracking-widest ${theme.accentText}`}>
          Order Confirmed
        </p>
        <h1 className={`text-2xl font-bold font-serif ${theme.primaryText} mt-1`}>
          Thank You for Your Order!
        </h1>
        <p className={`text-xs ${theme.mutedText} mt-2 leading-relaxed`}>
          We have received your order and will prepare it shortly.
        </p>

        {state?.total !== undefined && (
          <div className={`${theme.softBg} rounded-lg py-2.5 px-4 mt-5 text-xs flex justify-between font-semibold ${theme.primaryText}`}>
            <span>Total Paid</span>
            <span>INR {Number(state.total).toLocaleString('en-IN')}</span>
          </div>
        )}

        <div className="flex flex-wrap justify-center gap-3 mt-6">
          <Link
            to="/listing"
            className={`${theme.primaryBg} ${theme.primaryHover} text-white text-xs font-semibold px-5 py-2.5 rounded-lg transition`}
          >
            Continue Shopping
          </Link>
          <Link
            to="/profile"
            className={`border ${theme.primaryBorder} ${theme.primaryText} text-xs font-semibold px-5 py-2.5 rounded-lg transition`}
          >
            View Profile
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ThankYou