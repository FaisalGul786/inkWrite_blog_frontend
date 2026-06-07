'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/app/context/AuthContext'
import { Button } from '@/components/ui/button'
import { Trash2 } from 'lucide-react'
import {interactionsAPI} from "@/lib/api.js"

export default function CommentsSection({ postId, commentsData }) {
  const { user } = useAuth()
  const router = useRouter()
  const [comments, setComments] = useState(commentsData)
  const [comment, setComment] = useState("")

  const handleComment = async(e) => {
    e.preventDefault()
    if (!user) return router.push('/auth/signin')
    if (!comment.trim()) return
    
    // post comment API
    const addedComment = await interactionsAPI.comment(postId, comment)
    
    console.log("added comment ...", addedComment)

    setComments((prev) => [...prev, ...addedComment])
    setComment('')
  }

  return (
    <section className="max-w-2xl mx-auto px-4 mt-12">
      <h2 className="text-xl font-semibold text-[#e8e8e8] mb-6">
        {comments.length} Comments
      </h2>

      <form onSubmit={handleComment} className="mb-8">
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share your thoughts…"
          rows={3}
          className="w-full px-4 py-3 bg-[#1f1f1f] border border-[#2a2a2a] rounded-lg text-[#e8e8e8] placeholder-[#6e6e6e] focus:outline-none focus:border-[#7c9eff] resize-none"
        />
        <div className="flex justify-end mt-3">
          <Button type="submit" disabled={!comment.trim()}
            className="bg-[#7c9eff] text-[#0e0e0e] hover:bg-[#6b8fee]"
          >
            Post comment
          </Button>
        </div>
      </form>

      <div className="space-y-6">
        {comments.map((c) => (
          <div key={c.id} className="flex gap-4">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-[#e8e8e8]">username</span>
                
                  <button
                    onClick={() => setComments(comments.filter(x => x.id !== c.id))}
                    className="text-[#e07b6a] hover:opacity-80"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                
              </div>
              <p className="text-sm text-[#c8c8c8]">{c.comment}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
