'use client'

import { useState } from 'react'
import { use } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useAuth } from '@/app/context/AuthContext'
import { mockPosts, mockComments } from '@/lib/mockData'
import { Heart, MessageCircle, Bookmark, Share2, Trash2 } from 'lucide-react'

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { 
    month: 'long', 
    day: 'numeric',
    year: 'numeric'
  })
}

const tagColors = {
  javascript: 'text-[#e8b96a] border-[#e8b96a]/30 hover:bg-[#e8b96a]/10',
  nextjs: 'text-[#e8e8e8] border-[#e8e8e8]/30 hover:bg-[#e8e8e8]/10',
  webdev: 'text-[#4ecba8] border-[#4ecba8]/30 hover:bg-[#4ecba8]/10',
  career: 'text-[#e07b6a] border-[#e07b6a]/30 hover:bg-[#e07b6a]/10',
  css: 'text-[#7c9eff] border-[#7c9eff]/30 hover:bg-[#7c9eff]/10',
  react: 'text-[#61dafb] border-[#61dafb]/30 hover:bg-[#61dafb]/10',
  typescript: 'text-[#3178c6] border-[#3178c6]/30 hover:bg-[#3178c6]/10',
}

export default function PostPage({ params }) {
  const { slug } = use(params)
  const { user } = useAuth()
  const router = useRouter()
  const [liked, setLiked] = useState(false)
  const [bookmarked, setBookmarked] = useState(false)
  const [comment, setComment] = useState('')
  const [comments, setComments] = useState(mockComments)
  
  const post = mockPosts.find(p => p.slug === slug) || mockPosts[0]
  const likeCount = liked ? post.likes + 1 : post.likes
  
  // Check if user is the author of the post (cannot like own post)
  const isOwnPost = user && post.author && (user.id === post.author.id || user.username === post.author.username)
  const isGuest = !user

  const handleLike = () => {
    if (isGuest) {
      router.push('/auth/signin')
      return
    }
    if (isOwnPost) return // Prevent liking own post
    setLiked(!liked)
  }
  
  const handleBookmark = () => {
    if (isGuest) {
      router.push('/auth/signin')
      return
    }
    setBookmarked(!bookmarked)
  }
  
  const handleShare = async () => {
    await navigator.clipboard.writeText(window.location.href)
    alert('Link copied to clipboard!')
  }

  const handleComment = (e) => {
    e.preventDefault()
    if (isGuest) {
      router.push('/auth/signin')
      return
    }
    if (!comment.trim()) return
    
    const newComment = {
      id: Date.now().toString(),
      postId: post.id,
      author: user,
      text: comment,
      createdAt: new Date().toISOString()
    }
    setComments([...comments, newComment])
    setComment('')
  }

  return (
    <div className="min-h-screen bg-[#0e0e0e]">
      {/* Sticky Action Bar */}
      <div className="hidden lg:flex fixed left-8 top-1/2 -translate-y-1/2 flex-col gap-4 z-40">
        <button 
          onClick={handleLike}
          disabled={isOwnPost}
          title={isOwnPost ? "You cannot like your own post" : ""}
          className={`flex flex-col items-center gap-1 p-3 rounded-full border transition-all duration-200 ${
            isOwnPost
              ? 'border-[#2a2a2a] bg-[#161616] text-[#3a3a3a] cursor-not-allowed'
              : liked 
                ? 'border-[#e07b6a] bg-[#e07b6a]/10 text-[#e07b6a]' 
                : 'border-[#2a2a2a] bg-[#161616] text-[#6e6e6e] hover:border-[#e07b6a] hover:text-[#e07b6a]'
          } ${!isOwnPost && 'hover:scale-110'}`}
        >
          <Heart className={`h-5 w-5 ${liked ? 'fill-current' : ''}`} />
          <span className="text-xs">{likeCount}</span>
        </button>
        
        <button className="flex flex-col items-center gap-1 p-3 rounded-full border border-[#2a2a2a] bg-[#161616] text-[#6e6e6e] hover:border-[#7c9eff] hover:text-[#7c9eff] transition-all duration-200 hover:scale-110">
          <MessageCircle className="h-5 w-5" />
          <span className="text-xs">{comments.length}</span>
        </button>
        
        <button 
          onClick={handleBookmark}
          className={`p-3 rounded-full border transition-all duration-200 hover:scale-110 ${
            bookmarked 
              ? 'border-[#7c9eff] bg-[#7c9eff]/10 text-[#7c9eff]' 
              : 'border-[#2a2a2a] bg-[#161616] text-[#6e6e6e] hover:border-[#7c9eff] hover:text-[#7c9eff]'
          }`}
        >
          <Bookmark className={`h-5 w-5 ${bookmarked ? 'fill-current' : ''}`} />
        </button>
        
        <button 
          onClick={handleShare}
          className="p-3 rounded-full border border-[#2a2a2a] bg-[#161616] text-[#6e6e6e] hover:border-[#4ecba8] hover:text-[#4ecba8] transition-all duration-200 hover:scale-110"
        >
          <Share2 className="h-5 w-5" />
        </button>
      </div>

      {/* Main Content */}
      <article className="max-w-2xl mx-auto px-4 py-12">
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {post.tags.map((tag) => (
            <Link 
              key={tag}
              href={`/tags/${tag}`}
              className={`text-sm px-3 py-1 rounded-full border transition-all duration-200 ${tagColors[tag] || 'text-[#6e6e6e] border-[#6e6e6e]/30 hover:bg-[#6e6e6e]/10'}`}
            >
              {tag}
            </Link>
          ))}
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-light text-[#e8e8e8] mb-6 leading-tight text-balance">
          {post.title}
        </h1>

        {/* Author Row */}
        <div className="flex items-center gap-4 mb-8">
          <Link href={`/profile/${post.author.username}`}>
            <Avatar className="h-12 w-12 hover:ring-2 hover:ring-[#7c9eff] transition-all">
              <AvatarImage src={post.author.avatar} alt={post.author.name} />
              <AvatarFallback className="bg-[#1f1f1f] text-[#7c9eff]">
                {post.author.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <Link 
                href={`/profile/${post.author.username}`}
                className="text-[#e8e8e8] font-medium hover:text-[#7c9eff] transition-colors"
              >
                {post.author.name}
              </Link>
            </div>
            <div className="flex items-center gap-2 text-sm text-[#6e6e6e]">
              <span>{formatDate(post.createdAt)}</span>
              <span>•</span>
              <span>{post.readTime} min read</span>
            </div>
          </div>
        </div>

        {/* Cover Image */}
        {post.coverImage && (
          <div className="mb-10 rounded-xl overflow-hidden">
            <img 
              src={post.coverImage} 
              alt={post.title}
              className="w-full aspect-video object-cover"
            />
          </div>
        )}

        {/* Post Body */}
        <div className="prose prose-invert max-w-none">
          <div className="text-[#e8e8e8] leading-relaxed space-y-6">
            {post.content.split('\n\n').map((paragraph, idx) => {
              if (paragraph.startsWith('# ')) {
                return <h1 key={idx} className="text-3xl font-light text-[#e8e8e8] mt-10 mb-6">{paragraph.slice(2)}</h1>
              }
              if (paragraph.startsWith('## ')) {
                return <h2 key={idx} className="text-2xl font-light text-[#e8e8e8] mt-8 mb-4">{paragraph.slice(3)}</h2>
              }
              if (paragraph.startsWith('```')) {
                const code = paragraph.slice(paragraph.indexOf('\n') + 1, paragraph.lastIndexOf('```'))
                return (
                  <pre key={idx} className="bg-[#1f1f1f] rounded-lg p-4 overflow-x-auto">
                    <code className="text-sm text-[#4ecba8] font-mono">{code}</code>
                  </pre>
                )
              }
              return <p key={idx} className="text-[#c8c8c8]">{paragraph}</p>
            })}
          </div>
        </div>

        {/* Mobile Action Bar */}
        <div className="lg:hidden flex items-center justify-center gap-6 py-8 border-t border-b border-[#2a2a2a] mt-10">
          <button 
            onClick={handleLike}
            disabled={isOwnPost}
            title={isOwnPost ? "You cannot like your own post" : ""}
            className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-200 ${
              isOwnPost 
                ? 'text-[#3a3a3a] cursor-not-allowed'
                : liked ? 'text-[#e07b6a]' : 'text-[#6e6e6e] hover:text-[#e07b6a]'
            }`}
          >
            <Heart className={`h-5 w-5 ${liked ? 'fill-current' : ''}`} />
            <span>{likeCount}</span>
          </button>
          
          <button className="flex items-center gap-2 px-4 py-2 rounded-full text-[#6e6e6e] hover:text-[#7c9eff] transition-all">
            <MessageCircle className="h-5 w-5" />
            <span>{comments.length}</span>
          </button>
          
          <button 
            onClick={handleBookmark}
            className={`p-2 rounded-full transition-all ${bookmarked ? 'text-[#7c9eff]' : 'text-[#6e6e6e] hover:text-[#7c9eff]'}`}
          >
            <Bookmark className={`h-5 w-5 ${bookmarked ? 'fill-current' : ''}`} />
          </button>
          
          <button 
            onClick={handleShare}
            className="p-2 rounded-full text-[#6e6e6e] hover:text-[#4ecba8] transition-all"
          >
            <Share2 className="h-5 w-5" />
          </button>
        </div>

        {/* Comments Section */}
        <section className="mt-12">
          <h2 className="text-xl font-semibold text-[#e8e8e8] mb-6">
            {comments.length} Comments
          </h2>

          {/* Comment Input */}
          <form onSubmit={handleComment} className="mb-8">
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your thoughts…"
              rows={3}
              className="w-full px-4 py-3 bg-[#1f1f1f] border border-[#2a2a2a] rounded-lg text-[#e8e8e8] placeholder-[#6e6e6e] focus:outline-none focus:border-[#7c9eff] focus:ring-1 focus:ring-[#7c9eff] transition-colors resize-none"
            />
            <div className="flex justify-end mt-3">
              <Button 
                type="submit"
                disabled={!comment.trim()}
                className="bg-[#7c9eff] text-[#0e0e0e] hover:bg-[#6b8fee] hover:scale-[1.02] active:scale-[0.98] transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                Post comment
              </Button>
            </div>
          </form>

          {/* Comments List */}
          <div className="space-y-6">
            {comments.map((c) => (
              <div key={c.id} className="flex gap-4">
                <Avatar className="h-10 w-10 flex-shrink-0">
                  <AvatarImage src={c.author.avatar} alt={c.author.name} />
                  <AvatarFallback className="bg-[#1f1f1f] text-[#7c9eff]">
                    {c.author.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-[#e8e8e8]">{c.author.name}</span>
                      <span className="text-xs text-[#6e6e6e]">{formatDate(c.createdAt)}</span>
                    </div>
                    {user && user.id === c.author.id && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-[#e07b6a] hover:text-[#e07b6a] hover:bg-[#e07b6a]/10 h-8 px-2"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                  <p className="text-sm text-[#c8c8c8]">{c.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  )
}
