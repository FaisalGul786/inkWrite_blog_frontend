'use client'

import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import Pagination from '@/components/Pagination'
import { MoreHorizontal, Ban, UserCheck, AlertTriangle, Search, Filter } from 'lucide-react'
import { mockUsers } from '@/lib/mockData'

const USERS_PER_PAGE = 10

function formatDate(dateString) {
  if (!dateString) return 'N/A'
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric',
    year: 'numeric'
  })
}

const statusColors = {
  active: 'bg-[#4ecba8]/10 text-[#4ecba8] border-[#4ecba8]/30',
  suspended: 'bg-[#e8b96a]/10 text-[#e8b96a] border-[#e8b96a]/30',
  banned: 'bg-[#e07b6a]/10 text-[#e07b6a] border-[#e07b6a]/30'
}

export default function AdminUsersPage() {
  const searchParams = useSearchParams()
  const filterParam = searchParams.get('filter')
  
  const [users, setUsers] = useState(mockUsers.filter(u => u.role !== 'admin'))
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState(filterParam || 'all')
  const [currentPage, setCurrentPage] = useState(1)

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          user.email?.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter
    return matchesSearch && matchesStatus
  })

  // Reset page when filters change
  const handleFilterChange = (newFilter) => {
    setStatusFilter(newFilter)
    setCurrentPage(1)
  }

  const handleSearch = (value) => {
    setSearchQuery(value)
    setCurrentPage(1)
  }

  const totalPages = Math.ceil(filteredUsers.length / USERS_PER_PAGE)
  const startIndex = (currentPage - 1) * USERS_PER_PAGE
  const paginatedUsers = filteredUsers.slice(startIndex, startIndex + USERS_PER_PAGE)

  const handleBanUser = (userId) => {
    setUsers(users.map(user => 
      user.id === userId ? { ...user, status: 'banned' } : user
    ))
  }

  const handleSuspendUser = (userId) => {
    setUsers(users.map(user => 
      user.id === userId ? { ...user, status: 'suspended' } : user
    ))
  }

  const handleActivateUser = (userId) => {
    setUsers(users.map(user => 
      user.id === userId ? { ...user, status: 'active' } : user
    ))
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h2 className="text-2xl font-semibold text-[#e8e8e8]">Users Management</h2>
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6e6e6e]" />
            <input
              type="text"
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full sm:w-64 pl-10 pr-4 py-2 bg-[#1f1f1f] border border-[#2a2a2a] rounded-lg text-[#e8e8e8] placeholder-[#6e6e6e] focus:outline-none focus:border-[#7c9eff] transition-colors"
            />
          </div>
          {/* Filter */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="border-[#2a2a2a] bg-transparent text-[#e8e8e8] hover:bg-[#1f1f1f]">
                <Filter className="h-4 w-4 mr-2" />
                {statusFilter === 'all' ? 'All Status' : statusFilter.charAt(0).toUpperCase() + statusFilter.slice(1)}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-[#161616] border-[#2a2a2a]">
              <DropdownMenuItem onClick={() => handleFilterChange('all')} className="text-[#e8e8e8] hover:bg-[#1f1f1f]">
                All Status
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleFilterChange('active')} className="text-[#4ecba8] hover:bg-[#1f1f1f]">
                Active
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleFilterChange('suspended')} className="text-[#e8b96a] hover:bg-[#1f1f1f]">
                Suspended
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleFilterChange('banned')} className="text-[#e07b6a] hover:bg-[#1f1f1f]">
                Banned
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-[#161616] border border-[#2a2a2a] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#2a2a2a]">
                <th className="text-left px-6 py-4 text-sm font-medium text-[#6e6e6e]">User</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-[#6e6e6e]">Email</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-[#6e6e6e]">Status</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-[#6e6e6e]">Posts</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-[#6e6e6e]">Joined</th>
                <th className="text-right px-6 py-4 text-sm font-medium text-[#6e6e6e]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedUsers.map((user) => (
                <tr key={user.id} className="border-b border-[#2a2a2a] last:border-b-0 hover:bg-[#1a1a1a] transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={user.avatar} alt={user.name} />
                        <AvatarFallback className="bg-[#1f1f1f] text-[#7c9eff]">
                          {user.name?.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium text-[#e8e8e8]">{user.name}</p>
                        <p className="text-xs text-[#6e6e6e]">@{user.username}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#c8c8c8]">{user.email || 'N/A'}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-full border ${statusColors[user.status] || statusColors.active}`}>
                      {user.status?.charAt(0).toUpperCase() + user.status?.slice(1) || 'Active'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#c8c8c8]">{user.postsCount || 0}</td>
                  <td className="px-6 py-4 text-sm text-[#6e6e6e]">{formatDate(user.joinedAt)}</td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="text-[#6e6e6e] hover:text-[#e8e8e8] hover:bg-[#1f1f1f]">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="bg-[#161616] border-[#2a2a2a]">
                          {user.status !== 'active' && (
                            <DropdownMenuItem 
                              onClick={() => handleActivateUser(user.id)}
                              className="text-[#4ecba8] hover:bg-[#1f1f1f] cursor-pointer"
                            >
                              <UserCheck className="h-4 w-4 mr-2" />
                              Activate User
                            </DropdownMenuItem>
                          )}
                          {user.status !== 'suspended' && (
                            <DropdownMenuItem 
                              onClick={() => handleSuspendUser(user.id)}
                              className="text-[#e8b96a] hover:bg-[#1f1f1f] cursor-pointer"
                            >
                              <AlertTriangle className="h-4 w-4 mr-2" />
                              Suspend User
                            </DropdownMenuItem>
                          )}
                          {user.status !== 'banned' && (
                            <DropdownMenuItem 
                              onClick={() => handleBanUser(user.id)}
                              className="text-[#e07b6a] hover:bg-[#1f1f1f] cursor-pointer"
                            >
                              <Ban className="h-4 w-4 mr-2" />
                              Ban User
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredUsers.length === 0 && (
          <div className="px-6 py-12 text-center">
            <p className="text-[#6e6e6e]">No users found matching your criteria.</p>
          </div>
        )}
      </div>

      {/* User Count & Pagination */}
      <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-sm text-[#6e6e6e]">
          Showing {startIndex + 1}-{Math.min(startIndex + USERS_PER_PAGE, filteredUsers.length)} of {filteredUsers.length} users
        </div>
        {totalPages > 1 && (
          <Pagination 
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </div>
    </div>
  )
}
