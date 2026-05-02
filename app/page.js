'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import PostCard from '@/components/PostCard'
import Pagination from '@/components/Pagination'
import { mockPosts, mockTags, mockAuthors } from '@/lib/mockData'
import { ArrowRight, Sparkles } from 'lucide-react'

const POSTS_PER_PAGE = 5

export default function HomePage() {
  const [currentPage, setCurrentPage] = useState(1)
  
  const totalPages = Math.ceil(mockPosts.length / POSTS_PER_PAGE)
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE
  const paginatedPosts = mockPosts.slice(startIndex, startIndex + POSTS_PER_PAGE)
  return (
    <div className="min-h-screen bg-[#0e0e0e]">
      {/* Hero Section */}
      <section className="border-b border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-[#e8b96a]" />
              <span className="text-sm text-[#6e6e6e]">Where ideas come to life</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-light text-[#e8e8e8] mb-6 tracking-tight text-balance">
              Read. Write.{' '}
              <span className="text-[#7c9eff]">Discover.</span>
            </h1>
            <p className="text-lg text-[#6e6e6e] mb-8 max-w-xl">
              Join a community of writers and readers sharing ideas, stories, and knowledge on the topics that matter most.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/tags">
                <Button 
                  className="bg-[#7c9eff] text-[#0e0e0e] hover:bg-[#6b8fee] hover:scale-[1.02] active:scale-[0.98] transition-all duration-150 px-6"
                >
                  Start reading
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/dashboard/new">
                <Button 
                  variant="outline"
                  className="border-[#2a2a2a] text-[#e8e8e8] bg-transparent hover:bg-[#1f1f1f] hover:scale-[1.02] active:scale-[0.98] transition-all duration-150 px-6"
                >
                  Start writing
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Posts Feed */}
          <div className="flex-1 lg:w-2/3">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-[#e8e8e8]">Latest Posts</h2>
              <Link href="/tags" className="text-sm text-[#7c9eff] hover:underline">
                View all
              </Link>
            </div>
            <div className="grid gap-6">
              {paginatedPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
            
            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-8">
                <Pagination 
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:w-1/3">
            <div className="lg:sticky lg:top-24 space-y-8">
              {/* Trending Tags */}
              <div className="bg-[#161616] border border-[#2a2a2a] rounded-xl p-6">
                <h3 className="text-lg font-semibold text-[#e8e8e8] mb-4">Trending Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {mockTags.map((tag) => (
                    <Link 
                      key={tag.name}
                      href={`/tags/${tag.name}`}
                      className="px-3 py-1.5 text-sm border border-[#2a2a2a] rounded-full text-[#6e6e6e] hover:border-[#7c9eff] hover:text-[#7c9eff] hover:bg-[#7c9eff]/5 transition-all duration-200"
                    >
                      #{tag.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Authors to Follow */}
              <div className="bg-[#161616] border border-[#2a2a2a] rounded-xl p-6">
                <h3 className="text-lg font-semibold text-[#e8e8e8] mb-4">Authors to Follow</h3>
                <div className="space-y-4">
                  {mockAuthors.map((author) => (
                    <div key={author.id} className="flex items-center justify-between">
                      <Link 
                        href={`/profile/${author.username}`}
                        className="flex items-center gap-3 group"
                      >
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={author.avatar} alt={author.name} />
                          <AvatarFallback className="bg-[#1f1f1f] text-[#7c9eff]">
                            {author.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium text-[#e8e8e8] group-hover:text-[#7c9eff] transition-colors duration-200">
                            {author.name}
                          </p>
                          <p className="text-xs text-[#6e6e6e]">
                            {author.followers.toLocaleString()} followers
                          </p>
                        </div>
                      </Link>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-xs border-[#2a2a2a] text-[#7c9eff] bg-transparent hover:bg-[#7c9eff]/10 hover:border-[#7c9eff] transition-all duration-200"
                      >
                        Follow
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer Links */}
              <div className="text-xs text-[#6e6e6e] space-y-2">
                <div className="flex flex-wrap gap-3">
                  <Link href="#" className="hover:text-[#e8e8e8] transition-colors">About</Link>
                  <Link href="#" className="hover:text-[#e8e8e8] transition-colors">Help</Link>
                  <Link href="#" className="hover:text-[#e8e8e8] transition-colors">Privacy</Link>
                  <Link href="#" className="hover:text-[#e8e8e8] transition-colors">Terms</Link>
                </div>
                <p>© 2024 inkwell.</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}
