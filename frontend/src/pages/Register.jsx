import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../api/axiosInstance'
import { ENDPOINTS, TOKEN_KEY, USER_KEY } from '../api/endpoints'
import { theme } from '../theme'

const Register = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleRegister = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      console.log('[Register] Submitting:', { name, email })
      const { data } = await api.post(ENDPOINTS.REGISTER, { name, email, password })
      localStorage.setItem(TOKEN_KEY, data.token)
      localStorage.setItem(USER_KEY, JSON.stringify(data.user))
      toast.success('Account created successfully!')
      navigate('/')
    } catch (err) {
      console.log('[Register] Error:', err)
      toast.error(err?.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={`${theme.bg} min-h-[calc(100vh-140px)] flex items-center justify-center px-4 py-10`}>
      <div className={`${theme.cardBg} border ${theme.border} rounded-2xl p-6 w-full max-w-sm shadow-sm`}>
        <h1 className={`text-2xl font-bold font-serif ${theme.primaryText} mb-1`}>Create Account</h1>
        <p className={`text-xs ${theme.mutedText} mb-5`}>Join NOVA Store today</p>

        <form onSubmit={handleRegister} className="space-y-3">
          <input
            type="text"
            required
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={`w-full border ${theme.border} rounded-lg px-3 py-2 text-xs outline-none focus:${theme.primaryBorder}`}
          />
          <input
            type="email"
            required
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`w-full border ${theme.border} rounded-lg px-3 py-2 text-xs outline-none focus:${theme.primaryBorder}`}
          />
          <input
            type="password"
            required
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`w-full border ${theme.border} rounded-lg px-3 py-2 text-xs outline-none focus:${theme.primaryBorder}`}
          />
          <button
            type="submit"
            disabled={loading}
            className={`w-full ${theme.primaryBg} ${theme.primaryHover} disabled:opacity-60 text-white text-xs font-semibold py-2.5 rounded-lg transition cursor-pointer`}
          >
            {loading ? 'Creating...' : 'Register'}
          </button>
        </form>

        <p className={`text-xs ${theme.mutedText} text-center mt-4`}>
          Already have an account?{' '}
          <Link to="/login" className={`${theme.accentText} font-semibold hover:underline`}>
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Register