'use client'

import Link from 'next/link'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Heart, MessageCircle, Bookmark } from 'lucide-react'

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric',
    year: 'numeric'
  })
}

const tagColors = {
  javascript: 'text-[#e8b96a] border-[#e8b96a]/30',
  nextjs: 'text-[#e8e8e8] border-[#e8e8e8]/30',
  webdev: 'text-[#4ecba8] border-[#4ecba8]/30',
  career: 'text-[#e07b6a] border-[#e07b6a]/30',
  css: 'text-[#7c9eff] border-[#7c9eff]/30',
  react: 'text-[#61dafb] border-[#61dafb]/30',
  typescript: 'text-[#3178c6] border-[#3178c6]/30',
}

export default function PostCard({ post }) {
  return (
    <Link href={`/posts/${post.id}`}>
      <article className="group bg-[#161616] border border-[#2a2a2a] rounded-xl overflow-hidden hover:bg-[#1a1a1a] hover:shadow-lg hover:shadow-black/20 hover:border-[#3a3a3a] transition-all duration-200 cursor-pointer">
        {/* Cover Image */}
        {post.imageUrl ? (
          <div className="aspect-video overflow-hidden">
            <img 
              src={post.imageUrl} 
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        ) : (
          <div className="aspect-video bg-[#1f1f1f] flex items-center justify-center">
            <span className="text-[#6e6e6e] text-sm">No cover image</span>
          </div>
        )}

        {/* Content */}
        <div className="p-5">
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-3">
            {post.tags.slice(0, 3).map((tag) => (
              <span 
                key={tag}
                className={`text-xs px-2 py-1 rounded-full border ${tagColors[tag] || 'text-[#6e6e6e] border-[#6e6e6e]/30'}`}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h2 className="text-lg font-semibold text-[#e8e8e8] line-clamp-2 mb-2 group-hover:text-[#7c9eff] transition-colors duration-200">
            {post.title}
          </h2>

          {/* Excerpt */}
          <p className="text-sm text-[#6e6e6e] line-clamp-2 mb-4">
            {post.content}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between">
            {/* Author Info */}
            <div className="flex items-center gap-2">
              {/*<Avatar className="h-7 w-7">
                <AvatarImage src={post.author.avatar} alt={post.author.name} />
                <AvatarFallback className="bg-[#1f1f1f] text-[#7c9eff] text-xs">
                  {post.author.name.charAt(0)}
                </AvatarFallback>
              </Avatar> **/}
              <div className="flex items-center gap-2 text-xs text-[#6e6e6e]">
                <span className="text-[#e8e8e8]">{post.title}</span>
                <span>•</span>
                <span>{formatDate(post.createdAt)}</span>
              </div>
            </div>

            {/* Interactions */}
            {/*<div className="flex items-center gap-3 text-xs text-[#6e6e6e]">
              <div className="flex items-center gap-1 hover:text-[#e07b6a] transition-colors duration-150">
                <Heart className="h-4 w-4" />
                <span>{post.likes}</span>
              </div>
              <div className="flex items-center gap-1 hover:text-[#7c9eff] transition-colors duration-150">
                <MessageCircle className="h-4 w-4" />
                <span>{post.comments}</span>
              </div>
              <button 
                onClick={(e) => e.preventDefault()}
                className="hover:text-[#7c9eff] hover:scale-110 transition-all duration-150"
              >
                <Bookmark className="h-4 w-4" />
              </button>
            </div> **/}
          </div>
        </div>
      </article>
    </Link>
  )
}
