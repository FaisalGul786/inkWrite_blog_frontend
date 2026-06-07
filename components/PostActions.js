'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/app/context/AuthContext'
import { Heart, Bookmark, Share2 } from 'lucide-react'
import {interactionsAPI} from "@/lib/api.js"

export default function PostActions({ post }) {
  const { user } = useAuth()
  const router = useRouter()
  const [liked, setLiked] = useState(false)
  const [bookmarked, setBookmarked] = useState(false)
  const [likeCount, likeCountHandler] = useState(post.like_count);

  const isGuest = !user
  const isOwnPost = user?.ID === post.userId
  
  console.log("isGuest......     ", isGuest)
  console.log("\n")
  console.log("isOwnPost",  isOwnPost)

  const handleLike = async() => {
    if (isGuest) return router.push('/auth/signin')
    if (isOwnPost) return
    
    const like_data = await interactionsAPI.like(post.id)
    console.log(">>>>>>>>> ", like_data)
    likeCountHandler(like_data)
    setLiked(!liked)
    return;
  }

  const handleBookmark = async() => {
    if (isGuest) return router.push('/auth/signin')
    const bookmarkState = await interactionsAPI.bookmark(post.id)
    console.log("bookmark state ", bookmarkState)
    setBookmarked(bookmarkState.state)
  }

  const handleShare = async () => {
    await navigator.clipboard.writeText(window.location.href)
    alert('Link copied!')
  }

  return (
    <div className="fixed left-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-4 z-40">
      <button
        onClick={handleLike}
        disabled={isOwnPost}
        className={`flex flex-col items-center gap-1 p-3 rounded-full border transition-all duration-200 ${
          liked ? 'border-[#e07b6a] text-[#e07b6a]' : 'border-[#2a2a2a] text-[#6e6e6e]'
        } ${isOwnPost ? 'opacity-30 cursor-not-allowed' : 'hover:border-[#e07b6a] hover:text-[#e07b6a]'}`}
      >
        <Heart className={`h-5 w-5 ${liked ? 'fill-current' : ''}`} />
        <span className="text-xs">{likeCount || ''}</span>
      </button> 

      <button
        onClick={handleBookmark}
        className={`p-3 rounded-full border transition-all duration-200 ${
          bookmarked ? 'border-[#7c9eff] text-[#7c9eff]' : 'border-[#2a2a2a] text-[#6e6e6e] hover:border-[#7c9eff]'
        }`}
      >
        <Bookmark className={`h-5 w-5 ${bookmarked ? 'fill-current' : ''}`} />
      </button>

      <button
        onClick={handleShare}
        className="p-3 rounded-full border border-[#2a2a2a] text-[#6e6e6e] hover:border-[#4ecba8] hover:text-[#4ecba8] transition-all"
      >
        <Share2 className="h-5 w-5" />
      </button>
    </div>
  )
}
