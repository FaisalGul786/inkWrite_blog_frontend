'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/app/context/AuthContext'
import { Separator } from '@/components/ui/separator'
import { Github, Eye, EyeOff, Loader2, Shield } from 'lucide-react'
import { mockAuthors, mockAdmin } from '@/lib/mockData'

export default function SignInPage() {
  const router = useRouter()
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Mock login - in real app, call authAPI.login
    const mockUser = {
      ...mockAuthors[0],
      email: email
    }
    
    login(mockUser, 'mock_jwt_token_123')
    router.push('/dashboard')
    setLoading(false)
  }

  const handleAdminLogin = async () => {
    setLoading(true)
    setError('')
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500))
    
    login(mockAdmin, 'mock_admin_jwt_token_123')
    router.push('/admin')
    setLoading(false)
  }

  const handleDemoLogin = async () => {
    setLoading(true)
    setError('')
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const mockUser = {
      ...mockAuthors[0],
      email: 'sarah@example.com'
    }
    
    login(mockUser, 'mock_jwt_token_123')
    router.push('/dashboard')
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-[#0e0e0e] flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="bg-[#161616] border border-[#2a2a2a] rounded-xl p-8">
          {/* Logo */}
          <Link 
            href="/" 
            className="block text-2xl font-bold font-mono text-[#7c9eff] text-center mb-8 hover:opacity-80 transition-opacity"
          >
            inkwell.
          </Link>

          {/* Heading */}
          <h1 className="text-2xl font-semibold text-[#e8e8e8] text-center mb-2">
            Welcome back
          </h1>
          <p className="text-sm text-[#6e6e6e] text-center mb-8">
            Sign in to continue to your account
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 text-sm text-[#e07b6a] bg-[#e07b6a]/10 border border-[#e07b6a]/20 rounded-lg">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[#e8e8e8] mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full px-4 py-3 bg-[#1f1f1f] border border-[#2a2a2a] rounded-lg text-[#e8e8e8] placeholder-[#6e6e6e] focus:outline-none focus:border-[#7c9eff] focus:ring-1 focus:ring-[#7c9eff] transition-colors"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-[#e8e8e8] mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full px-4 py-3 bg-[#1f1f1f] border border-[#2a2a2a] rounded-lg text-[#e8e8e8] placeholder-[#6e6e6e] focus:outline-none focus:border-[#7c9eff] focus:ring-1 focus:ring-[#7c9eff] transition-colors pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6e6e6e] hover:text-[#e8e8e8] transition-colors"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-[#7c9eff] text-[#0e0e0e] hover:bg-[#6b8fee] hover:scale-[1.02] active:scale-[0.98] transition-all duration-150 py-3"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                'Sign in'
              )}
            </Button>
          </form>

          {/* Register Link */}
          <p className="text-sm text-[#6e6e6e] text-center mt-6">
            {"Don't have an account?"}{' '}
            <Link href="/auth/register" className="text-[#7c9eff] hover:underline">
              Get started
            </Link>
          </p>

          {/* Divider */}
          <div className="relative my-8">
            <Separator className="bg-[#2a2a2a]" />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#161616] px-4 text-xs text-[#6e6e6e]">
              or
            </span>
          </div>

          {/* GitHub Button */}
          <Button
            variant="outline"
            className="w-full border-[#2a2a2a] text-[#e8e8e8] bg-transparent hover:bg-[#1f1f1f] hover:scale-[1.02] active:scale-[0.98] transition-all duration-150"
          >
            <Github className="mr-2 h-5 w-5" />
            Continue with GitHub
          </Button>

          {/* Demo Login Options */}
          <div className="mt-6 p-4 bg-[#1a1a2e] border border-[#2a2a3e] rounded-lg">
            <p className="text-xs text-[#7c9eff] mb-3 text-center">Demo Accounts</p>
            <div className="flex gap-2">
              <Button
                type="button"
                onClick={handleDemoLogin}
                disabled={loading}
                variant="outline"
                className="flex-1 border-[#2a2a2a] text-[#4ecba8] bg-transparent hover:bg-[#4ecba8]/10 hover:border-[#4ecba8]/30 text-sm"
              >
                User Demo
              </Button>
              <Button
                type="button"
                onClick={handleAdminLogin}
                disabled={loading}
                variant="outline"
                className="flex-1 border-[#2a2a2a] text-[#e8b96a] bg-transparent hover:bg-[#e8b96a]/10 hover:border-[#e8b96a]/30 text-sm"
              >
                <Shield className="mr-1.5 h-4 w-4" />
                Admin Demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
