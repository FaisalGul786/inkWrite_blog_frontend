'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import PostCard from '@/components/PostCard'
import { mockPosts } from '@/lib/mockData'
import { Bookmark, ArrowRight } from 'lucide-react'

export default function BookmarksPage() {
  // Simulating some bookmarked posts
  const [bookmarks] = useState(mockPosts.slice(0, 3))

  return (
    <div className="min-h-screen bg-[#0e0e0e]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <h1 className="text-3xl font-light text-[#e8e8e8] mb-8">Saved Posts</h1>

        {bookmarks.length > 0 ? (
          <div className="grid gap-6">
            {bookmarks.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-20">
            <div className="p-4 bg-[#161616] rounded-full mb-6">
              <Bookmark className="h-12 w-12 text-[#6e6e6e]" />
            </div>
            <h2 className="text-xl font-semibold text-[#e8e8e8] mb-2">
              No bookmarks yet
            </h2>
            <p className="text-[#6e6e6e] text-center mb-6 max-w-sm">
              Save posts you want to read later by clicking the bookmark icon
            </p>
            <Link href="/">
              <Button className="bg-[#7c9eff] text-[#0e0e0e] hover:bg-[#6b8fee] hover:scale-[1.02] active:scale-[0.98] transition-all duration-150">
                Explore posts
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
