import { useState, useEffect } from 'react'
import GlassCard from '../ui/GlassCard.jsx'
import { motion } from 'framer-motion'
import { Mail, Lock, User, Phone, MapPin, Eye, EyeOff, LogOut, Cloud } from 'lucide-react'
import api from '../utils/api'
import { useNavigate } from 'react-router-dom'
import { authEvents } from '../utils/authEvents'

function Auth() {
  const [isLogin, setIsLogin] = useState(false)
  const [isPartner, setIsPartner] = useState(false)
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [user, setUser] = useState(null)
  const [userType, setUserType] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const userData = localStorage.getItem('user')
    const userTypeData = localStorage.getItem('userType')
    if (userData && userTypeData) {
      setUser(JSON.parse(userData))
      setUserType(userTypeData)
    }
  }, [])

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    const formData = new FormData(e.target)
    const data = Object.fromEntries(formData)

    try {
      const endpoint = isPartner ? "foodPartner/login" : "user/login"
      const response = await api.post(`/${endpoint}`, {
        email: data.email,
        password: data.password
      })

      setSuccess('Signed in successfully.')

      const userData = response.data.user || response.data.foodPartner
      if (userData) {
        localStorage.setItem('user', JSON.stringify(userData))
        localStorage.setItem('userType', isPartner ? 'partner' : 'user')
        localStorage.setItem('token', response.data.token || 'logged-in')
        setUser(userData)
        setUserType(isPartner ? 'partner' : 'user')

        authEvents.emit({ user: userData, userType: isPartner ? 'partner' : 'user' })
      }

      setTimeout(() => navigate('/'), 800)
    } catch (err) {
      console.error('Login failed:', err.response?.data || err.message)
      setError(err.response?.data?.message || err.message || 'Sign in failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    const formData = new FormData(e.target)
    const data = Object.fromEntries(formData)

    try {
      const endpoint = isPartner ? "foodPartner/register" : "user/register"
      const response = await api.post(`/${endpoint}`, {
        name: data.name,
        email: data.email,
        password: data.password,
        ...(isPartner && {
          contactName: data.contactName,
          phone: data.phone,
          address: data.address
        })
      })

      setSuccess('Account created. Please sign in.')
      setIsLogin(true)
    } catch (err) {
      console.error('Registration failed:', err.response?.data || err.message)
      setError(err.response?.data?.message || err.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('userType')
    localStorage.removeItem('token')
    setUser(null)
    setUserType(null)
    setError('')
    setSuccess('')
    authEvents.emit({ user: null, userType: null })
  }

  if (user && userType) {
    return (
      <div className="max-w-2xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6"
        >
          <h1 className="text-2xl font-bold text-slate-200 mb-2">Welcome back</h1>
          <p className="text-slate-500">You're signed in</p>
        </motion.div>

        <GlassCard className="p-8">
          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-slate-800 border-2 border-slate-700 mx-auto mb-4 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>

            <h2 className="text-xl font-bold text-slate-200 mb-1">{user.name}</h2>
            <p className="text-slate-500 mb-4">{user.email}</p>

            <div className="flex items-center justify-center gap-2 mb-6">
              <span className={`px-3 py-1 rounded-lg text-sm ${
                userType === 'partner'
                  ? 'bg-purple-500/20 text-purple-400'
                  : 'bg-blue-500/20 text-blue-400'
              }`}>
                {userType === 'partner' ? 'Provider' : 'User'}
              </span>
            </div>

            {userType === 'partner' && user.partnerToken && (
              <div className="mb-6 p-4 rounded-lg bg-slate-800/50 border border-slate-700">
                <p className="text-slate-500 text-sm mb-2">Partner Token:</p>
                <p className="text-slate-300 font-mono text-sm break-all">{user.partnerToken}</p>
              </div>
            )}

            <div className="flex gap-3 justify-center flex-wrap">
              <button
                onClick={() => navigate('/profile')}
                className="px-5 py-2.5 rounded-lg bg-slate-700/50 border border-slate-600 hover:bg-slate-600/50 text-slate-200 font-medium"
              >
                Account
              </button>

              {userType === 'partner' && (
                <button
                  onClick={() => navigate('/partner-dashboard')}
                  className="px-5 py-2.5 rounded-lg bg-purple-500/20 border border-purple-500/30 hover:bg-purple-500/30 text-purple-400 font-medium"
                >
                  Dashboard
                </button>
              )}

              <button
                onClick={handleLogout}
                className="px-5 py-2.5 rounded-lg bg-red-500/20 border border-red-500/30 hover:bg-red-500/30 text-red-400 font-medium flex items-center gap-2"
              >
                <LogOut size={16} />
                Sign out
              </button>
            </div>
          </div>
        </GlassCard>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-6"
      >
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mx-auto mb-4">
          <Cloud size={28} className="text-white" />
        </div>
        <h1 className="text-2xl font-bold text-slate-200 mb-2">CloudDrive</h1>
        <p className="text-slate-500">Sign in or create an account</p>
      </motion.div>

      <div className="flex justify-center mb-6">
        <GlassCard className="p-1.5">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPartner(false)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all ${
                !isPartner ? 'bg-blue-500/20 text-blue-400' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <User size={16} />
              User
            </button>
            <button
              onClick={() => setIsPartner(true)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all ${
                isPartner ? 'bg-blue-500/20 text-blue-400' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <User size={16} />
              Provider
            </button>
          </div>
        </GlassCard>
      </div>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-center text-sm"
        >
          {error}
        </motion.div>
      )}

      {success && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-center text-sm"
        >
          {success}
        </motion.div>
      )}

      <div className="grid lg:grid-cols-2 gap-6">
        <GlassCard className="p-6">
          <div className="text-center mb-5">
            <h2 className="text-lg font-semibold text-slate-200 mb-1">
              {isPartner ? 'Provider Sign In' : 'Sign In'}
            </h2>
            <p className="text-slate-500 text-sm">Welcome back</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-sm text-slate-500">Email</label>
              <div className="relative mt-1">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-slate-800/50 border border-slate-700 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500/50"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div>
              <label className="text-sm text-slate-500">Password</label>
              <div className="relative mt-1">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  required
                  className="w-full pl-9 pr-10 py-2.5 rounded-lg bg-slate-800/50 border border-slate-700 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500/50"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-400"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-lg bg-blue-500 hover:bg-blue-600 disabled:opacity-50 text-white font-medium text-sm transition-colors"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="text-center mb-5">
            <h2 className="text-lg font-semibold text-slate-200 mb-1">
              {isPartner ? 'Provider Registration' : 'Create Account'}
            </h2>
            <p className="text-slate-500 text-sm">
              {isPartner ? 'Become a provider' : 'New to CloudDrive'}
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="text-sm text-slate-500">
                {isPartner ? 'Organization' : 'Name'}
              </label>
              <div className="relative mt-1">
                <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-slate-800/50 border border-slate-700 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500/50"
                  placeholder={isPartner ? "Organization name" : "Your name"}
                />
              </div>
            </div>

            {isPartner && (
              <>
                <div>
                  <label className="text-sm text-slate-500">Contact</label>
                  <div className="relative mt-1">
                    <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                      type="text"
                      name="contactName"
                      required
                      className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-slate-800/50 border border-slate-700 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500/50"
                      placeholder="Contact person"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm text-slate-500">Phone</label>
                  <div className="relative mt-1">
                    <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                      type="tel"
                      name="phone"
                      required
                      className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-slate-800/50 border border-slate-700 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500/50"
                      placeholder="Phone"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm text-slate-500">Address</label>
                  <div className="relative mt-1">
                    <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                      type="text"
                      name="address"
                      required
                      className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-slate-800/50 border border-slate-700 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500/50"
                      placeholder="Address"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="text-sm text-slate-500">Email</label>
              <div className="relative mt-1">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-slate-800/50 border border-slate-700 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500/50"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div>
              <label className="text-sm text-slate-500">Password</label>
              <div className="relative mt-1">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  required
                  className="w-full pl-9 pr-10 py-2.5 rounded-lg bg-slate-800/50 border border-slate-700 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500/50"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-400"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-lg bg-slate-700/50 border border-slate-600 hover:bg-slate-600/50 disabled:opacity-50 text-slate-200 font-medium text-sm transition-colors"
            >
              {loading ? 'Creating...' : (isPartner ? 'Register' : 'Create Account')}
            </button>
          </form>
        </GlassCard>
      </div>
    </div>
  )
}

export default Auth
