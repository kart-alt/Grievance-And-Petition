import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../api'
import { Eye, EyeOff, Lock, Mail } from 'lucide-react'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [emailError, setEmailError] = useState('')
  const navigate = useNavigate()

  const testCredentials = [
    { email: 'admin@gpms.local', password: 'password123', label: '👨‍💼 Admin User' },
    { email: 'officer1@gpms.local', password: 'password123', label: '👮 Officer' },
    { email: 'citizen1@example.com', password: 'password123', label: '👤 Citizen' }
  ]

  // Load remembered email on mount
  useEffect(() => {
    const saved = localStorage.getItem('rememberedEmail')
    if (saved) {
      setEmail(saved)
      setRememberMe(true)
    }
  }, [])

  // Validate email format
  const validateEmail = (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!value) {
      setEmailError('')
    } else if (!emailRegex.test(value)) {
      setEmailError('Please enter a valid email address')
    } else {
      setEmailError('')
    }
  }

  const handleEmailChange = (e) => {
    const value = e.target.value
    setEmail(value)
    validateEmail(value)
  }

  // Password field handler
  const handlePasswordChange = (e) => {
    setPassword(e.target.value)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (emailError || !email || !password) {
      setError('Please check your inputs')
      return
    }

    setError('')
    setLoading(true)

    try {
      const result = await login(email, password)
      localStorage.setItem('token', result.token)
      localStorage.setItem('user', JSON.stringify(result.user))
      
      // Save email if remember me is checked
      if (rememberMe) {
        localStorage.setItem('rememberedEmail', email)
      } else {
        localStorage.removeItem('rememberedEmail')
      }
      
      // Trigger state update in App component
      window.dispatchEvent(new CustomEvent('customStorageUpdate', { detail: 'userUpdated' }))
      
      // Route based on user role
      if (result.user.role === 'admin' || result.user.role === 'officer') {
        navigate('/dashboard')
      } else {
        navigate('/citizen-dashboard')
      }
    } catch (err) {
      // Better error messages
      if (err.message.includes('401') || err.message.includes('Unauthorized')) {
        setError('Invalid email or password. Please try again.')
      } else if (err.message.includes('404')) {
        setError('User not found. Please check your email.')
      } else {
        setError(err.message || 'Login failed. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleQuickLogin = async (cred) => {
    setEmail(cred.email)
    setPassword(cred.password)
    setError('')
    setLoading(true)

    try {
      const result = await login(cred.email, cred.password)
      localStorage.setItem('token', result.token)
      localStorage.setItem('user', JSON.stringify(result.user))
      localStorage.removeItem('rememberedEmail')
      
      // Trigger state update in App component
      window.dispatchEvent(new CustomEvent('customStorageUpdate', { detail: 'userUpdated' }))
      
      // Route based on user role
      if (result.user.role === 'admin' || result.user.role === 'officer') {
        navigate('/dashboard')
      } else {
        navigate('/citizen-dashboard')
      }
    } catch (err) {
      setError(err.message || 'Login failed')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0D1117] via-[#161B22] to-[#0D1117] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-[#F59E0B]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 left-10 w-96 h-96 bg-[#3B82F6]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Card */}
        <div className="bg-[#161B22] border border-[#2A3444] rounded-2xl p-8 backdrop-blur-sm">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="bg-gradient-to-br from-[#F59E0B] to-[#3B82F6] h-14 w-14 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-2xl">GA</span>
              </div>
            </div>
            <h1 className="text-3xl font-bold text-[#E6EDF3] mb-2">GrievanceAI</h1>
            <p className="text-[#7D8590]">Intelligent Complaint Management System</p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5 mb-6">
            {/* Email Field */}
            <div>
              <label className="block text-sm font-semibold text-[#E6EDF3] mb-2">Email Address</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-3 text-[#7D8590]" />
                <input
                  type="email"
                  className={`w-full bg-[#0D1117] border rounded-lg pl-10 pr-4 py-2.5 text-[#E6EDF3] placeholder-[#7D8590] transition-all ${
                    emailError 
                      ? 'border-red-500/50 focus:border-red-500 focus:ring-2 focus:ring-red-400/20' 
                      : 'border-[#2A3444] focus:border-[#F59E0B] focus:ring-2 focus:ring-[#F59E0B]/10'
                  }`}
                  placeholder="Enter your email"
                  value={email}
                  onChange={handleEmailChange}
                  required
                  disabled={loading}
                  autoFocus
                />
              </div>
              {emailError && <p className="text-xs text-red-400 mt-1.5">{emailError}</p>}
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-semibold text-[#E6EDF3] mb-2">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-3 text-[#7D8590]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="w-full bg-[#0D1117] border border-[#2A3444] rounded-lg pl-10 pr-10 py-2.5 text-[#E6EDF3] placeholder-[#7D8590] transition-all focus:border-[#F59E0B] focus:ring-2 focus:ring-[#F59E0B]/10"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-[#7D8590] hover:text-[#E6EDF3] transition-colors"
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-[#2A3444] bg-[#0D1117] accent-[#F59E0B]"
                disabled={loading}
              />
              <span className="text-sm text-[#7D8590]">Remember me</span>
            </label>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || emailError || !email || !password}
              className="w-full py-2.5 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 bg-gradient-to-r from-[#F59E0B] to-[#3B82F6] hover:from-[#FBBF24] hover:to-[#60A5FA] text-[#0D1117] disabled:bg-[#7D8590] disabled:cursor-not-allowed disabled:from-[#7D8590] disabled:to-[#7D8590]"
            >
              {loading ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"></div>
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          {/* Quick Access */}
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#2A3444]"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="px-2 bg-[#161B22] text-[#7D8590] text-xs font-medium">Demo Accounts</span>
            </div>
          </div>

          <div className="space-y-2 mb-6">
            {testCredentials.map((cred, idx) => (
              <button
                key={cred.email}
                type="button"
                onClick={() => handleQuickLogin(cred)}
                className="w-full p-3 rounded-lg border border-[#2A3444]/50 bg-[#0D1117] hover:bg-[#1C2333] hover:border-[#F59E0B]/40 transition-all text-left"
                disabled={loading}
              >
                <p className="text-sm font-semibold text-[#E6EDF3]">{cred.label}</p>
                <p className="text-xs text-[#7D8590]">{cred.email}</p>
              </button>
            ))}
            <p className="text-xs text-[#7D8590] text-center mt-3">Quick login - click any demo account</p>
          </div>

          {/* Info Box */}
          <div className="p-4 bg-gradient-to-r from-[#F59E0B]/5 to-[#3B82F6]/5 rounded-lg border border-[#2A3444]/50">
            <p className="text-xs text-[#7D8590]">
              <span className="font-semibold text-[#E6EDF3]">Two Types of Users:</span>
              <br/>👮 <strong>Government Members</strong> - Access management dashboard
              <br/>👤 <strong>Citizens</strong> - File grievances and sign petitions
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-[#7D8590] mt-6">
          Secure • Encrypted • Privacy Protected
        </p>
      </div>
    </div>
  )
}
