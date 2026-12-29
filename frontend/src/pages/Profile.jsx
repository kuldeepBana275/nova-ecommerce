import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../api/axiosInstance'
import { ENDPOINTS, TOKEN_KEY, USER_KEY } from '../api/endpoints'
import { theme } from '../theme'
import Loader from '../components/Loader'

const Profile = () => {
  const [user, setUser] = useState(null)
  const [orders, setOrders] = useState([])
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    if (!localStorage.getItem(TOKEN_KEY)) {
      navigate('/login')
      return
    }

    const fetchData = async () => {
      try {
        console.log('[Profile] Fetching profile and orders...')
        const [profileRes, ordersRes] = await Promise.all([
          api.get(ENDPOINTS.PROFILE),
          api.get(`${ENDPOINTS.ORDERS}/my-orders`),
        ])
        setUser(profileRes.data)
        setName(profileRes.data.name || '')
        setPhone(profileRes.data.phone || '')
        setAddress(profileRes.data.address || '')
        setOrders(ordersRes.data || [])
        localStorage.setItem(USER_KEY, JSON.stringify(profileRes.data))
        console.log('[Profile] Loaded orders:', ordersRes.data?.length || 0)
      } catch (err) {
        console.log('[Profile] Error:', err)
        toast.error('Session expired, please login again')
        navigate('/login')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [navigate])

  const handleUpdateProfile = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      console.log('[Profile] Updating profile:', { name, phone, address })
      const { data } = await api.put(ENDPOINTS.PROFILE, { name, phone, address })
      setUser(data)
      localStorage.setItem(USER_KEY, JSON.stringify(data))
      toast.success('Profile updated!')
    } catch (err) {
      console.log('[Profile] Update error:', err)
      toast.error('Failed to update profile')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <Loader text="Loading your profile..." />

  return (
    <div className={`${theme.bg} min-h-[calc(100vh-140px)] py-8 px-4`}>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className={`${theme.cardBg} border ${theme.border} rounded-2xl p-6 shadow-sm`}>
          <h1 className={`text-2xl font-bold font-serif ${theme.primaryText}`}>
            Hi, {user?.name}
          </h1>
          <p className={`text-xs ${theme.mutedText} mt-1`}>{user?.email}</p>

          <form onSubmit={handleUpdateProfile} className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`border ${theme.border} rounded-lg px-3 py-2 outline-none focus:${theme.primaryBorder}`}
            />
            <input
              type="text"
              placeholder="Mobile Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={`border ${theme.border} rounded-lg px-3 py-2 outline-none focus:${theme.primaryBorder}`}
            />
            <input
              type="text"
              placeholder="Delivery Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className={`sm:col-span-2 border ${theme.border} rounded-lg px-3 py-2 outline-none focus:${theme.primaryBorder}`}
            />
            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={saving}
                className={`${theme.primaryBg} ${theme.primaryHover} text-white text-xs font-semibold px-5 py-2 rounded-lg transition cursor-pointer`}
              >
                {saving ? 'Saving...' : 'Update Profile'}
              </button>
            </div>
          </form>
        </div>

        <div className={`${theme.cardBg} border ${theme.border} rounded-2xl p-6 shadow-sm`}>
          <h2 className={`text-lg font-bold font-serif ${theme.primaryText} mb-4`}>
            My Orders ({orders.length})
          </h2>
          {orders.length === 0 ? (
            <p className={`text-xs ${theme.mutedText}`}>No orders placed yet.</p>
          ) : (
            <div className="space-y-3">
              {orders.map((order) => (
                <div
                  key={order._id}
                  className={`${theme.softBg} border ${theme.border} rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs`}
                >
                  <div>
                    <p className={`font-semibold ${theme.primaryText}`}>
                      Order #{order._id.slice(-6).toUpperCase()}
                    </p>
                    <p className={theme.mutedText}>
                      {order.items?.length} item(s) • {order.status}
                    </p>
                  </div>
                  <p className={`font-bold ${theme.accentText}`}>
                    INR {Number(order.totalAmount).toLocaleString('en-IN')}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Profile