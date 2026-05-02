'use client'

import Link from 'next/link'
import { Users, FileText, MessageSquare, TrendingUp, AlertTriangle, UserX } from 'lucide-react'
import { mockUsers, mockPosts, mockComments } from '@/lib/mockData'

export default function AdminOverviewPage() {
  const totalUsers = mockUsers.length
  const activeUsers = mockUsers.filter(u => u.status === 'active').length
  const suspendedUsers = mockUsers.filter(u => u.status === 'suspended').length
  const bannedUsers = mockUsers.filter(u => u.status === 'banned').length
  const totalPosts = mockPosts.length
  const totalComments = mockComments.length

  const stats = [
    { 
      label: 'Total Users', 
      value: totalUsers, 
      icon: Users, 
      color: 'text-[#7c9eff]', 
      bgColor: 'bg-[#7c9eff]/10',
      href: '/admin/users'
    },
    { 
      label: 'Total Posts', 
      value: totalPosts, 
      icon: FileText, 
      color: 'text-[#4ecba8]', 
      bgColor: 'bg-[#4ecba8]/10',
      href: '/admin/posts'
    },
    { 
      label: 'Total Comments', 
      value: totalComments, 
      icon: MessageSquare, 
      color: 'text-[#e8b96a]', 
      bgColor: 'bg-[#e8b96a]/10',
      href: '/admin/comments'
    },
    { 
      label: 'Suspended Users', 
      value: suspendedUsers, 
      icon: AlertTriangle, 
      color: 'text-[#e8b96a]', 
      bgColor: 'bg-[#e8b96a]/10',
      href: '/admin/users?filter=suspended'
    },
    { 
      label: 'Banned Users', 
      value: bannedUsers, 
      icon: UserX, 
      color: 'text-[#e07b6a]', 
      bgColor: 'bg-[#e07b6a]/10',
      href: '/admin/users?filter=banned'
    },
    { 
      label: 'Active Users', 
      value: activeUsers, 
      icon: TrendingUp, 
      color: 'text-[#4ecba8]', 
      bgColor: 'bg-[#4ecba8]/10',
      href: '/admin/users?filter=active'
    },
  ]

  return (
    <div>
      <h2 className="text-2xl font-semibold text-[#e8e8e8] mb-6">Overview</h2>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="bg-[#161616] border border-[#2a2a2a] rounded-xl p-6 hover:border-[#3a3a3a] transition-all duration-200 group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <span className="text-3xl font-bold text-[#e8e8e8]">{stat.value}</span>
              </div>
              <p className="text-sm text-[#6e6e6e] group-hover:text-[#e8e8e8] transition-colors">{stat.label}</p>
            </Link>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-[#161616] border border-[#2a2a2a] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#e8e8e8] mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link
            href="/admin/users"
            className="flex items-center gap-3 p-4 bg-[#1f1f1f] rounded-lg hover:bg-[#252525] transition-colors"
          >
            <Users className="h-5 w-5 text-[#7c9eff]" />
            <span className="text-[#e8e8e8]">Manage Users</span>
          </Link>
          <Link
            href="/admin/posts"
            className="flex items-center gap-3 p-4 bg-[#1f1f1f] rounded-lg hover:bg-[#252525] transition-colors"
          >
            <FileText className="h-5 w-5 text-[#4ecba8]" />
            <span className="text-[#e8e8e8]">Manage Posts</span>
          </Link>
          <Link
            href="/admin/comments"
            className="flex items-center gap-3 p-4 bg-[#1f1f1f] rounded-lg hover:bg-[#252525] transition-colors"
          >
            <MessageSquare className="h-5 w-5 text-[#e8b96a]" />
            <span className="text-[#e8e8e8]">Manage Comments</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
