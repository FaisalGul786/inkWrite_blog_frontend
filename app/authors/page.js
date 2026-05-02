'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { mockAuthors } from '@/lib/mockData'
import { Users } from 'lucide-react'

function AuthorCard({ author }) {
  const [following, setFollowing] = useState(false)

  return (
    <div className="bg-[#161616] border border-[#2a2a2a] rounded-xl p-6 hover:border-[#3a3a3a] transition-all duration-200">
      <div className="flex items-start gap-4">
        <Link href={`/profile/${author.username}`}>
          <Avatar className="h-16 w-16 hover:ring-2 hover:ring-[#7c9eff] transition-all">
            <AvatarImage src={author.avatar} alt={author.name} />
            <AvatarFallback className="bg-[#1f1f1f] text-[#7c9eff] text-xl">
              {author.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
        </Link>
        
        <div className="flex-1">
          <Link 
            href={`/profile/${author.username}`}
            className="block group"
          >
            <h3 className="text-lg font-medium text-[#e8e8e8] group-hover:text-[#7c9eff] transition-colors">
              {author.name}
            </h3>
            <p className="text-sm text-[#6e6e6e] mb-2">@{author.username}</p>
          </Link>
          
          <p className="text-sm text-[#c8c8c8] line-clamp-2 mb-4">
            {author.bio}
          </p>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-xs text-[#6e6e6e]">
              <span><strong className="text-[#e8e8e8]">{author.postsCount}</strong> posts</span>
              <span><strong className="text-[#e8e8e8]">{author.followers.toLocaleString()}</strong> followers</span>
            </div>
            
            <Button
              onClick={() => setFollowing(!following)}
              size="sm"
              className={
                following 
                  ? 'border-[#7c9eff] text-[#7c9eff] bg-transparent hover:bg-[#7c9eff]/10 transition-all duration-150 text-xs'
                  : 'bg-[#7c9eff] text-[#0e0e0e] hover:bg-[#6b8fee] hover:scale-[1.02] active:scale-[0.98] transition-all duration-150 text-xs'
              }
              variant={following ? 'outline' : 'default'}
            >
              {following ? 'Following' : 'Follow'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function AuthorsPage() {
  return (
    <div className="min-h-screen bg-[#0e0e0e]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="flex items-center gap-3 mb-10">
          <div className="p-2 bg-[#7c9eff]/10 rounded-lg">
            <Users className="h-6 w-6 text-[#7c9eff]" />
          </div>
          <div>
            <h1 className="text-3xl font-light text-[#e8e8e8]">Authors</h1>
            <p className="text-[#6e6e6e]">Discover writers you&apos;ll love</p>
          </div>
        </div>

        {/* Authors Grid */}
        <div className="grid gap-6">
          {mockAuthors.map((author) => (
            <AuthorCard key={author.id} author={author} />
          ))}
        </div>
      </div>
    </div>
  )
}
