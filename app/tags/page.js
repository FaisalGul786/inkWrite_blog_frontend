'use client'

import Link from 'next/link'
import { mockTags } from '@/lib/mockData'
import { Hash, TrendingUp } from 'lucide-react'

const tagColors = [
  'from-[#7c9eff]/20 to-[#7c9eff]/5 hover:from-[#7c9eff]/30 hover:to-[#7c9eff]/10 border-[#7c9eff]/20',
  'from-[#4ecba8]/20 to-[#4ecba8]/5 hover:from-[#4ecba8]/30 hover:to-[#4ecba8]/10 border-[#4ecba8]/20',
  'from-[#e8b96a]/20 to-[#e8b96a]/5 hover:from-[#e8b96a]/30 hover:to-[#e8b96a]/10 border-[#e8b96a]/20',
  'from-[#e07b6a]/20 to-[#e07b6a]/5 hover:from-[#e07b6a]/30 hover:to-[#e07b6a]/10 border-[#e07b6a]/20',
]

export default function TagsPage() {
  const sortedTags = [...mockTags].sort((a, b) => b.count - a.count)

  return (
    <div className="min-h-screen bg-[#0e0e0e]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-light text-[#e8e8e8] mb-2">Explore Tags</h1>
          <p className="text-[#6e6e6e]">Discover content by topic</p>
        </div>

        {/* Trending Section */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="h-5 w-5 text-[#e07b6a]" />
            <h2 className="text-lg font-semibold text-[#e8e8e8]">Trending</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {sortedTags.slice(0, 4).map((tag, idx) => (
              <Link 
                key={tag.name}
                href={`/tags/${tag.name}`}
                className={`group relative p-6 rounded-xl bg-gradient-to-br border transition-all duration-300 hover:scale-[1.02] ${tagColors[idx]}`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Hash className="h-5 w-5 text-[#e8e8e8]" />
                  <span className="text-lg font-medium text-[#e8e8e8]">{tag.name}</span>
                </div>
                <p className="text-sm text-[#6e6e6e]">{tag.count.toLocaleString()} posts</p>
              </Link>
            ))}
          </div>
        </div>

        {/* All Tags */}
        <div>
          <h2 className="text-lg font-semibold text-[#e8e8e8] mb-6">All Tags</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {sortedTags.map((tag) => (
              <Link 
                key={tag.name}
                href={`/tags/${tag.name}`}
                className="group flex items-center justify-between p-4 bg-[#161616] border border-[#2a2a2a] rounded-lg hover:bg-[#1f1f1f] hover:border-[#7c9eff] transition-all duration-200"
              >
                <div className="flex items-center gap-2">
                  <Hash className="h-4 w-4 text-[#7c9eff]" />
                  <span className="text-sm text-[#e8e8e8] group-hover:text-[#7c9eff] transition-colors">{tag.name}</span>
                </div>
                <span className="text-xs text-[#6e6e6e]">{tag.count}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
