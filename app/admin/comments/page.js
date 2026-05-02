'use client'

import { useState } from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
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
import { Trash2, Search } from 'lucide-react'
import { mockComments, mockPosts } from '@/lib/mockData'

const COMMENTS_PER_PAGE = 10

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

export default function AdminCommentsPage() {
  const [comments, setComments] = useState(mockComments)
  const [searchQuery, setSearchQuery] = useState('')
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [commentToDelete, setCommentToDelete] = useState(null)

  const filteredComments = comments.filter(comment => 
    comment.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
    comment.author.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getPostTitle = (postId) => {
    const post = mockPosts.find(p => p.id === postId)
    return post?.title || 'Unknown Post'
  }

  const handleDeleteClick = (comment) => {
    setCommentToDelete(comment)
    setDeleteDialogOpen(true)
  }

  const handleConfirmDelete = () => {
    if (commentToDelete) {
      setComments(comments.filter(c => c.id !== commentToDelete.id))
    }
    setDeleteDialogOpen(false)
    setCommentToDelete(null)
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h2 className="text-2xl font-semibold text-[#e8e8e8]">Comments Management</h2>
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6e6e6e]" />
          <input
            type="text"
            placeholder="Search comments..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full sm:w-64 pl-10 pr-4 py-2 bg-[#1f1f1f] border border-[#2a2a2a] rounded-lg text-[#e8e8e8] placeholder-[#6e6e6e] focus:outline-none focus:border-[#7c9eff] transition-colors"
          />
        </div>
      </div>

      {/* Comments List */}
      <div className="space-y-4">
        {filteredComments.map((comment) => (
          <div 
            key={comment.id} 
            className="bg-[#161616] border border-[#2a2a2a] rounded-xl p-6 hover:border-[#3a3a3a] transition-all"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4 flex-1 min-w-0">
                <Avatar className="h-10 w-10 flex-shrink-0">
                  <AvatarImage src={comment.author.avatar} alt={comment.author.name} />
                  <AvatarFallback className="bg-[#1f1f1f] text-[#7c9eff]">
                    {comment.author.name?.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-[#e8e8e8]">{comment.author.name}</span>
                    <span className="text-xs text-[#6e6e6e]">@{comment.author.username}</span>
                  </div>
                  <p className="text-sm text-[#c8c8c8] mb-3">{comment.text}</p>
                  <div className="flex items-center gap-4 text-xs text-[#6e6e6e]">
                    <span>{formatDate(comment.createdAt)}</span>
                    <span className="text-[#7c9eff]">on: {getPostTitle(comment.postId)}</span>
                  </div>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleDeleteClick(comment)}
                className="text-[#6e6e6e] hover:text-[#e07b6a] hover:bg-[#e07b6a]/10 flex-shrink-0"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      {filteredComments.length === 0 && (
        <div className="bg-[#161616] border border-[#2a2a2a] rounded-xl px-6 py-12 text-center">
          <p className="text-[#6e6e6e]">No comments found matching your criteria.</p>
        </div>
      )}

      {/* Comment Count */}
      <div className="mt-4 text-sm text-[#6e6e6e]">
        Showing {filteredComments.length} of {comments.length} comments
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="bg-[#161616] border-[#2a2a2a]">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-[#e8e8e8]">Delete Comment</AlertDialogTitle>
            <AlertDialogDescription className="text-[#6e6e6e]">
              Are you sure you want to delete this comment by {commentToDelete?.author.name}? This action cannot be undone.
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
