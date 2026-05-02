'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import Pagination from '@/components/Pagination'
import { MoreHorizontal, Trash2, ExternalLink, Search, Heart, MessageCircle } from 'lucide-react'
import { mockPosts } from '@/lib/mockData'

const POSTS_PER_PAGE = 10

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric',
    year: 'numeric'
  })
}

export default function AdminPostsPage() {
  const [posts, setPosts] = useState(mockPosts)
  const [searchQuery, setSearchQuery] = useState('')
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [postToDelete, setPostToDelete] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)

  const filteredPosts = posts.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.author.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleSearch = (value) => {
    setSearchQuery(value)
    setCurrentPage(1)
  }

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE)
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE
  const paginatedPosts = filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE)

  const handleDeleteClick = (post) => {
    setPostToDelete(post)
    setDeleteDialogOpen(true)
  }

  const handleConfirmDelete = () => {
    if (postToDelete) {
      setPosts(posts.filter(p => p.id !== postToDelete.id))
    }
    setDeleteDialogOpen(false)
    setPostToDelete(null)
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h2 className="text-2xl font-semibold text-[#e8e8e8]">Posts Management</h2>
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6e6e6e]" />
          <input
            type="text"
            placeholder="Search posts..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full sm:w-64 pl-10 pr-4 py-2 bg-[#1f1f1f] border border-[#2a2a2a] rounded-lg text-[#e8e8e8] placeholder-[#6e6e6e] focus:outline-none focus:border-[#7c9eff] transition-colors"
          />
        </div>
      </div>

      {/* Posts Table */}
      <div className="bg-[#161616] border border-[#2a2a2a] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#2a2a2a]">
                <th className="text-left px-6 py-4 text-sm font-medium text-[#6e6e6e]">Post</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-[#6e6e6e]">Author</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-[#6e6e6e]">Engagement</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-[#6e6e6e]">Published</th>
                <th className="text-right px-6 py-4 text-sm font-medium text-[#6e6e6e]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedPosts.map((post) => (
                <tr key={post.id} className="border-b border-[#2a2a2a] last:border-b-0 hover:bg-[#1a1a1a] transition-colors">
                  <td className="px-6 py-4">
                    <div className="max-w-md">
                      <Link 
                        href={`/posts/${post.slug}`}
                        className="text-sm font-medium text-[#e8e8e8] hover:text-[#7c9eff] transition-colors line-clamp-1"
                      >
                        {post.title}
                      </Link>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {post.tags.slice(0, 3).map((tag) => (
                          <span key={tag} className="text-xs px-2 py-0.5 bg-[#1f1f1f] text-[#6e6e6e] rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={post.author.avatar} alt={post.author.name} />
                        <AvatarFallback className="bg-[#1f1f1f] text-[#7c9eff] text-xs">
                          {post.author.name?.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm text-[#c8c8c8]">{post.author.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4 text-sm text-[#6e6e6e]">
                      <span className="flex items-center gap-1">
                        <Heart className="h-4 w-4 text-[#e07b6a]" />
                        {post.likes}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="h-4 w-4 text-[#7c9eff]" />
                        {post.comments}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#6e6e6e]">{formatDate(post.createdAt)}</td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="text-[#6e6e6e] hover:text-[#e8e8e8] hover:bg-[#1f1f1f]">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="bg-[#161616] border-[#2a2a2a]">
                          <DropdownMenuItem asChild>
                            <Link 
                              href={`/posts/${post.slug}`}
                              className="flex items-center text-[#e8e8e8] hover:bg-[#1f1f1f] cursor-pointer"
                            >
                              <ExternalLink className="h-4 w-4 mr-2" />
                              View Post
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => handleDeleteClick(post)}
                            className="text-[#e07b6a] hover:bg-[#1f1f1f] cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete Post
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredPosts.length === 0 && (
          <div className="px-6 py-12 text-center">
            <p className="text-[#6e6e6e]">No posts found matching your criteria.</p>
          </div>
        )}
      </div>

      {/* Post Count & Pagination */}
      <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-sm text-[#6e6e6e]">
          Showing {startIndex + 1}-{Math.min(startIndex + POSTS_PER_PAGE, filteredPosts.length)} of {filteredPosts.length} posts
        </div>
        {totalPages > 1 && (
          <Pagination 
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="bg-[#161616] border-[#2a2a2a]">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-[#e8e8e8]">Delete Post</AlertDialogTitle>
            <AlertDialogDescription className="text-[#6e6e6e]">
              Are you sure you want to delete &quot;{postToDelete?.title}&quot;? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-[#2a2a2a] bg-transparent text-[#e8e8e8] hover:bg-[#1f1f1f]">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleConfirmDelete}
              className="bg-[#e07b6a] text-white hover:bg-[#d06a59]"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
