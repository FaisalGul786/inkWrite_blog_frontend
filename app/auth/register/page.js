'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/app/context/AuthContext'
import { Separator } from '@/components/ui/separator'
import { Github, Eye, EyeOff, Loader2 } from 'lucide-react'

export default function RegisterPage() {
  const router = useRouter()
  const { login } = useAuth()
  const [name, setName] = useState('')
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

    // Mock registration - in real app, call authAPI.register
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      username: name.toLowerCase().replace(/\s+/g, ''),
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${name}`,
      bio: '',
      followers: 0,
      following: 0,
      postsCount: 0
    }
    
    login(newUser, 'mock_jwt_token_' + Date.now())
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
            Create your account
          </h1>
          <p className="text-sm text-[#6e6e6e] text-center mb-8">
            Start sharing your stories with the world
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 text-sm text-[#e07b6a] bg-[#e07b6a]/10 border border-[#e07b6a]/20 rounded-lg">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="name" className="block text-sm font-medium text-[#e8e8e8] mb-2">
                Full name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                required
                className="w-full px-4 py-3 bg-[#1f1f1f] border border-[#2a2a2a] rounded-lg text-[#e8e8e8] placeholder-[#6e6e6e] focus:outline-none focus:border-[#7c9eff] focus:ring-1 focus:ring-[#7c9eff] transition-colors"
              />
            </div>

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
                  placeholder="Create a password"
                  required
                  minLength={8}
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
              <p className="text-xs text-[#6e6e6e] mt-2">Must be at least 8 characters</p>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-[#7c9eff] text-[#0e0e0e] hover:bg-[#6b8fee] hover:scale-[1.02] active:scale-[0.98] transition-all duration-150 py-3"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating account...
                </>
              ) : (
                'Create account'
              )}
            </Button>
          </form>

          {/* Sign In Link */}
          <p className="text-sm text-[#6e6e6e] text-center mt-6">
            Already have an account?{' '}
            <Link href="/auth/signin" className="text-[#7c9eff] hover:underline">
              Sign in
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

          {/* Terms */}
          <p className="text-xs text-[#6e6e6e] text-center mt-6">
            By creating an account, you agree to our{' '}
            <Link href="#" className="text-[#7c9eff] hover:underline">Terms of Service</Link>
            {' '}and{' '}
            <Link href="#" className="text-[#7c9eff] hover:underline">Privacy Policy</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
