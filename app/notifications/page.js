'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/app/context/AuthContext'
import { mockNotifications } from '@/lib/mockData'
import { Bell, Heart, MessageCircle, UserPlus, Check, ArrowLeft } from 'lucide-react'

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

export default function NotificationsPage() {
  const { user, loading } = useAuth()
  const [notifications, setNotifications] = useState(mockNotifications)
  const [filter, setFilter] = useState('all')

  // Redirect to sign in if not logged in
  if (!loading && !user) {
    return (
      <div className="min-h-screen bg-[#0e0e0e] flex items-center justify-center">
        <div className="text-center">
          <Bell className="h-12 w-12 text-[#6e6e6e] mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-[#e8e8e8] mb-2">Sign in to view notifications</h2>
          <p className="text-[#6e6e6e] mb-6">You need to be logged in to see your notifications.</p>
          <Link href="/auth/signin">
            <Button className="bg-[#7c9eff] text-[#0e0e0e] hover:bg-[#6b8fee]">
              Sign in
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  const filteredNotifications = filter === 'all' 
    ? notifications 
    : filter === 'unread' 
      ? notifications.filter(n => !n.read)
      : notifications.filter(n => n.type === filter)

  const unreadCount = notifications.filter(n => !n.read).length

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })))
  }

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ))
  }

  return (
    <div className="min-h-screen bg-[#0e0e0e]">
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link 
              href="/"
              className="p-2 rounded-lg text-[#6e6e6e] hover:text-[#e8e8e8] hover:bg-[#1f1f1f] transition-all"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <h1 className="text-2xl font-semibold text-[#e8e8e8]">Notifications</h1>
              {unreadCount > 0 && (
                <p className="text-sm text-[#6e6e6e]">{unreadCount} unread</p>
              )}
            </div>
          </div>
          {unreadCount > 0 && (
            <Button
              variant="outline"
              onClick={markAllAsRead}
              className="border-[#2a2a2a] text-[#7c9eff] bg-transparent hover:bg-[#1f1f1f]"
            >
              <Check className="h-4 w-4 mr-2" />
              Mark all read
            </Button>
          )}
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {[
            { key: 'all', label: 'All' },
            { key: 'unread', label: 'Unread' },
            { key: 'like', label: 'Likes' },
            { key: 'comment', label: 'Comments' },
            { key: 'follow', label: 'Follows' }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`px-4 py-2 text-sm rounded-full whitespace-nowrap transition-all ${
                filter === tab.key
                  ? 'bg-[#7c9eff] text-[#0e0e0e]'
                  : 'bg-[#1f1f1f] text-[#6e6e6e] hover:text-[#e8e8e8] border border-[#2a2a2a]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Notifications List */}
        <div className="space-y-2">
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification) => {
              const IconComponent = notificationIcons[notification.type] || Bell
              return (
                <div
                  key={notification.id}
                  onClick={() => markAsRead(notification.id)}
                  className={`flex items-start gap-4 p-4 rounded-xl cursor-pointer transition-all ${
                    !notification.read 
                      ? 'bg-[#1a1a2e] border border-[#2a2a3e] hover:border-[#3a3a4e]' 
                      : 'bg-[#161616] border border-[#2a2a2a] hover:border-[#3a3a3a]'
                  }`}
                >
                  <div className={`p-3 rounded-full flex-shrink-0 ${
                    notification.type === 'like' ? 'bg-[#e07b6a]/10 text-[#e07b6a]' :
                    notification.type === 'comment' ? 'bg-[#7c9eff]/10 text-[#7c9eff]' :
                    'bg-[#4ecba8]/10 text-[#4ecba8]'
                  }`}>
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[#e8e8e8]">{notification.message}</p>
                    {notification.postTitle && (
                      <p className="text-sm text-[#6e6e6e] truncate mt-1">{notification.postTitle}</p>
                    )}
                    <p className="text-xs text-[#6e6e6e] mt-2">{formatTimeAgo(notification.createdAt)}</p>
                  </div>
                  {!notification.read && (
                    <div className="w-3 h-3 rounded-full bg-[#7c9eff] flex-shrink-0 mt-2" />
                  )}
                </div>
              )
            })
          ) : (
            <div className="text-center py-12">
              <Bell className="h-12 w-12 text-[#6e6e6e] mx-auto mb-4" />
              <h3 className="text-lg font-medium text-[#e8e8e8] mb-2">No notifications</h3>
              <p className="text-sm text-[#6e6e6e]">
                {filter === 'unread' ? 'You have read all your notifications.' : 'You have no notifications yet.'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
