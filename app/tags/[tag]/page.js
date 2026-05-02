'use client'

import { use } from 'react'
import Link from 'next/link'
import PostCard from '@/components/PostCard'
import { mockPosts, mockTags } from '@/lib/mockData'
import { ArrowLeft, Hash } from 'lucide-react'

export default function TagPage({ params }) {
  const { tag } = use(params)
  
  const tagInfo = mockTags.find(t => t.name === tag)
  const filteredPosts = mockPosts.filter(p => p.tags.includes(tag))

  return (
    <div className="min-h-screen bg-[#0e0e0e]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Link */}
        <Link 
          href="/tags"
          className="inline-flex items-center gap-2 text-sm text-[#6e6e6e] hover:text-[#7c9eff] transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          All tags
        </Link>

        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-[#7c9eff]/10 rounded-lg">
              <Hash className="h-6 w-6 text-[#7c9eff]" />
            </div>
            <h1 className="text-3xl font-light text-[#7c9eff]">#{tag}</h1>
          </div>
          {tagInfo && (
            <p className="text-[#6e6e6e]">{tagInfo.count.toLocaleString()} posts with this tag</p>
          )}
        </div>

        {/* Posts */}
        {filteredPosts.length > 0 ? (
          <div className="grid gap-6">
            {filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-[#6e6e6e]">No posts found with this tag</p>
          </div>
        )}
      </div>
    </div>
  )
}
