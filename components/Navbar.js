'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/app/context/AuthContext'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Bell, User, LayoutDashboard, Bookmark, LogOut, Shield, Heart, MessageCircle, UserPlus } from 'lucide-react'
import { mockNotifications } from '@/lib/mockData'

function formatTimeAgo(dateString) {
  const date = new Date(dateString)
  const now = new Date()
  const diffInSeconds = Math.floor((now - date) / 1000)
  
  if (diffInSeconds < 60) return 'just now'
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`
  return `${Math.floor(diffInSeconds / 86400)}d ago`
}

const notificationIcons = {
  like: Heart,
  comment: MessageCircle,
  follow: UserPlus
}

export default function Navbar() {
  const pathname = usePathname()
  const { user, logout, loading, isAdmin } = useAuth()

  const navLinks = [
    { href: '/', label: 'Explore' },
    { href: '/tags', label: 'Tags' },
    { href: '/authors', label: 'Authors' },
  ]

  const isActive = (href) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  const unreadCount = mockNotifications.filter(n => !n.read).length

  return (
    <nav className="sticky top-0 z-50 bg-[#0e0e0e] border-b border-[#2a2a2a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link 
            href="/" 
            className="text-xl font-bold font-mono text-[#7c9eff] hover:opacity-80 transition-opacity duration-200"
          >
            inkwell.
          </Link>

          {/* Center Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm transition-colors duration-200 ${
                  isActive(link.href)
                    ? 'text-[#e8e8e8] border-b-2 border-[#7c9eff] pb-1'
                    : 'text-[#6e6e6e] hover:text-[#e8e8e8]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            {!loading && (
              <>
                {user ? (
                  <>
                    {/* Notifications Dropdown */}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="relative text-[#6e6e6e] hover:text-[#e8e8e8] hover:bg-[#1f1f1f] transition-colors duration-200"
                        >
                          <Bell className="h-5 w-5" />
                          {unreadCount > 0 && (
                            <span className="absolute -top-1 -right-1 h-4 w-4 bg-[#e07b6a] text-[#0e0e0e] text-xs rounded-full flex items-center justify-center">
                              {unreadCount}
                            </span>
                          )}
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent 
                        className="w-80 bg-[#161616] border-[#2a2a2a] text-[#e8e8e8]" 
                        align="end"
                      >
                        <div className="px-3 py-2 border-b border-[#2a2a2a]">
                          <h3 className="text-sm font-semibold text-[#e8e8e8]">Notifications</h3>
                        </div>
                        <div className="max-h-80 overflow-y-auto">
                          {mockNotifications.length > 0 ? (
                            mockNotifications.map((notification) => {
                              const IconComponent = notificationIcons[notification.type] || Bell
                              return (
                                <DropdownMenuItem 
                                  key={notification.id} 
                                  className={`flex items-start gap-3 p-3 cursor-pointer hover:bg-[#1f1f1f] ${!notification.read ? 'bg-[#1a1a2e]' : ''}`}
                                >
                                  <div className={`p-2 rounded-full ${
                                    notification.type === 'like' ? 'bg-[#e07b6a]/10 text-[#e07b6a]' :
                                    notification.type === 'comment' ? 'bg-[#7c9eff]/10 text-[#7c9eff]' :
                                    'bg-[#4ecba8]/10 text-[#4ecba8]'
                                  }`}>
                                    <IconComponent className="h-4 w-4" />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <p className="text-sm text-[#e8e8e8]">{notification.message}</p>
                                    {notification.postTitle && (
                                      <p className="text-xs text-[#6e6e6e] truncate mt-0.5">{notification.postTitle}</p>
                                    )}
                                    <p className="text-xs text-[#6e6e6e] mt-1">{formatTimeAgo(notification.createdAt)}</p>
                                  </div>
                                  {!notification.read && (
                                    <div className="w-2 h-2 rounded-full bg-[#7c9eff] mt-1.5 flex-shrink-0" />
                                  )}
                                </DropdownMenuItem>
                              )
                            })
                          ) : (
                            <div className="p-4 text-center text-sm text-[#6e6e6e]">
                              No notifications yet
                            </div>
                          )}
                        </div>
                        <DropdownMenuSeparator className="bg-[#2a2a2a]" />
                        <DropdownMenuItem asChild className="justify-center text-[#7c9eff] hover:bg-[#1f1f1f] cursor-pointer">
                          <Link href="/notifications">View all notifications</Link>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>

                    {/* Avatar Dropdown */}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button 
                          variant="ghost" 
                          className="relative h-9 w-9 rounded-full hover:ring-2 hover:ring-[#7c9eff] transition-all duration-200"
                        >
                          <Avatar className="h-9 w-9">
                            <AvatarImage src={user?.avatar} alt={user?.Username} />
                            <AvatarFallback className="bg-[#1f1f1f] text-[#7c9eff]">
                              {user?.Username?.charAt(0) || 'U'}
                            </AvatarFallback>
                          </Avatar>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent 
                        className="w-56 bg-[#161616] border-[#2a2a2a] text-[#e8e8e8]" 
                        align="end"
                      >
                        <DropdownMenuItem asChild>
                          <Link href={`/profile/${user?.Username}`} className="flex items-center gap-2 cursor-pointer hover:bg-[#1f1f1f]">
                            <User className="h-4 w-4" />
                            My Profile
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/dashboard" className="flex items-center gap-2 cursor-pointer hover:bg-[#1f1f1f]">
                            <LayoutDashboard className="h-4 w-4" />
                            Dashboard
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/bookmarks" className="flex items-center gap-2 cursor-pointer hover:bg-[#1f1f1f]">
                            <Bookmark className="h-4 w-4" />
                            Bookmarks
                          </Link>
                        </DropdownMenuItem>
                        {isAdmin && (
                          <>
                            <DropdownMenuSeparator className="bg-[#2a2a2a]" />
                            <DropdownMenuItem asChild>
                              <Link href="/admin" className="flex items-center gap-2 cursor-pointer hover:bg-[#1f1f1f] text-[#e8b96a]">
                                <Shield className="h-4 w-4" />
                                Admin Dashboard
                              </Link>
                            </DropdownMenuItem>
                          </>
                        )}
                        <DropdownMenuSeparator className="bg-[#2a2a2a]" />
                        <DropdownMenuItem 
                          onClick={logout}
                          className="flex items-center gap-2 cursor-pointer text-[#e07b6a] hover:bg-[#1f1f1f] hover:text-[#e07b6a]"
                        >
                          <LogOut className="h-4 w-4" />
                          Sign out
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </>
                ) : (
                  <>
                    <Link href="/auth/signin">
                      <Button 
                        variant="ghost" 
                        className="text-[#e8e8e8] hover:bg-[#1f1f1f] hover:text-[#e8e8e8] transition-colors duration-200"
                      >
                        Sign in
                      </Button>
                    </Link>
                    <Link href="/auth/register">
                      <Button 
                        className="bg-[#7c9eff] text-[#0e0e0e] hover:bg-[#6b8fee] hover:scale-[1.02] active:scale-[0.98] transition-all duration-150"
                      >
                        Get started
                      </Button>
                    </Link>
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
