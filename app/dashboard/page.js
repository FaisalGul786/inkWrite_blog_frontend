'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { mockDashboardStats, mockUserPosts } from '@/lib/mockData'
import { Plus, FileText, Heart, MessageCircle, Pencil, Trash2 } from 'lucide-react'

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric',
    year: 'numeric'
  })
}

export default function DashboardPage() {
  const [posts, setPosts] = useState(mockUserPosts)

  const handleDelete = (postId) => {
    if (confirm('Are you sure you want to delete this post?')) {
      setPosts(posts.filter(p => p.id !== postId))
    }
  }

  return (
    <div className="min-h-screen bg-[#0e0e0e]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-3xl font-light text-[#e8e8e8]">My Dashboard</h1>
          <Link href="/dashboard/new">
            <Button className="bg-[#7c9eff] text-[#0e0e0e] hover:bg-[#6b8fee] hover:scale-[1.02] active:scale-[0.98] transition-all duration-150">
              <Plus className="mr-2 h-4 w-4" />
              New post
            </Button>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-[#161616] border border-[#2a2a2a] rounded-xl p-6 hover:border-[#3a3a3a] transition-colors duration-200">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[#7c9eff]/10 rounded-lg">
                <FileText className="h-6 w-6 text-[#7c9eff]" />
              </div>
              <div>
                <p className="text-3xl font-semibold text-[#7c9eff]">{mockDashboardStats.totalPosts}</p>
                <p className="text-sm text-[#6e6e6e]">Total Posts</p>
              </div>
            </div>
          </div>

          <div className="bg-[#161616] border border-[#2a2a2a] rounded-xl p-6 hover:border-[#3a3a3a] transition-colors duration-200">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[#e07b6a]/10 rounded-lg">
                <Heart className="h-6 w-6 text-[#e07b6a]" />
              </div>
              <div>
                <p className="text-3xl font-semibold text-[#e07b6a]">{mockDashboardStats.totalLikes.toLocaleString()}</p>
                <p className="text-sm text-[#6e6e6e]">Total Likes</p>
              </div>
            </div>
          </div>

          <div className="bg-[#161616] border border-[#2a2a2a] rounded-xl p-6 hover:border-[#3a3a3a] transition-colors duration-200">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[#4ecba8]/10 rounded-lg">
                <MessageCircle className="h-6 w-6 text-[#4ecba8]" />
              </div>
              <div>
                <p className="text-3xl font-semibold text-[#4ecba8]">{mockDashboardStats.totalComments}</p>
                <p className="text-sm text-[#6e6e6e]">Total Comments</p>
              </div>
            </div>
          </div>
        </div>

        {/* Posts Table */}
        <div className="bg-[#161616] border border-[#2a2a2a] rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#2a2a2a]">
            <h2 className="text-lg font-semibold text-[#e8e8e8]">Your Posts</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#2a2a2a]">
                  <th className="text-left px-6 py-3 text-sm font-medium text-[#6e6e6e]">Title</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-[#6e6e6e]">Status</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-[#6e6e6e]">Likes</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-[#6e6e6e]">Comments</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-[#6e6e6e]">Date</th>
                  <th className="text-right px-6 py-3 text-sm font-medium text-[#6e6e6e]">Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post) => (
                  <tr 
                    key={post.id} 
                    className="border-b border-[#2a2a2a] hover:bg-[#1f1f1f] transition-colors duration-200"
                  >
                    <td className="px-6 py-4">
                      <p className="text-sm text-[#e8e8e8] font-medium line-clamp-1">{post.title}</p>
                    </td>
                    <td className="px-6 py-4">
                      <Badge 
                        variant="outline"
                        className={
                          post.status === 'published' 
                            ? 'border-[#4ecba8] text-[#4ecba8] bg-[#4ecba8]/10' 
                            : 'border-[#e8b96a] text-[#e8b96a] bg-[#e8b96a]/10'
                        }
                      >
                        {post.status === 'published' ? 'Published' : 'Draft'}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-[#6e6e6e]">{post.likes}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-[#6e6e6e]">{post.comments}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-[#6e6e6e]">{formatDate(post.createdAt)}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link href={`/dashboard/edit/${post.id}`}>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-[#6e6e6e] hover:text-[#e8e8e8] hover:bg-[#2a2a2a] h-8 w-8 p-0"
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                        </Link>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(post.id)}
                          className="text-[#6e6e6e] hover:text-[#e07b6a] hover:bg-[#e07b6a]/10 h-8 w-8 p-0"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {posts.length === 0 && (
            <div className="px-6 py-12 text-center">
              <FileText className="h-12 w-12 text-[#6e6e6e] mx-auto mb-4" />
              <h3 className="text-lg font-medium text-[#e8e8e8] mb-2">No posts yet</h3>
              <p className="text-sm text-[#6e6e6e] mb-4">Get started by creating your first post</p>
              <Link href="/dashboard/new">
                <Button className="bg-[#7c9eff] text-[#0e0e0e] hover:bg-[#6b8fee]">
                  <Plus className="mr-2 h-4 w-4" />
                  Create post
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
