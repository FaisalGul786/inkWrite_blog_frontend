'use client'

import { useState } from 'react'
import { use } from 'react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import PostCard from '@/components/PostCard'
import { mockAuthors, mockPosts } from '@/lib/mockData'

export default function ProfilePage({ params }) {
  const { username } = use(params)
  const [following, setFollowing] = useState(false)
  
  const author = mockAuthors.find(a => a.username === username) || mockAuthors[0]
  const authorPosts = mockPosts.filter(p => p.author.username === author.username)

  return (
    <div className="min-h-screen bg-[#0e0e0e]">
      {/* Profile Header */}
      <div className="border-b border-[#2a2a2a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            {/* Avatar */}
            <Avatar className="h-24 w-24 ring-4 ring-[#2a2a2a]">
              <AvatarImage src={author.avatar} alt={author.name} />
              <AvatarFallback className="bg-[#1f1f1f] text-[#7c9eff] text-2xl">
                {author.name.charAt(0)}
              </AvatarFallback>
            </Avatar>

            {/* Info */}
            <div className="flex-1 text-center sm:text-left">
              <h1 className="text-2xl font-semibold text-[#e8e8e8] mb-1">
                {author.name}
              </h1>
              <p className="text-[#6e6e6e] mb-3">@{author.username}</p>
              <p className="text-[#c8c8c8] text-sm max-w-md mb-4">
                {author.bio}
              </p>
              
              {/* Stats */}
              <div className="flex items-center justify-center sm:justify-start gap-6 text-sm mb-6">
                <span className="text-[#e8e8e8]">
                  <strong>{author.postsCount}</strong>{' '}
                  <span className="text-[#6e6e6e]">Posts</span>
                </span>
                <span className="text-[#e8e8e8]">
                  <strong>{author.followers.toLocaleString()}</strong>{' '}
                  <span className="text-[#6e6e6e]">Followers</span>
                </span>
                <span className="text-[#e8e8e8]">
                  <strong>{author.following}</strong>{' '}
                  <span className="text-[#6e6e6e]">Following</span>
                </span>
              </div>

              {/* Follow Button */}
              <Button
                onClick={() => setFollowing(!following)}
                className={
                  following 
                    ? 'border-[#7c9eff] text-[#7c9eff] bg-transparent hover:bg-[#7c9eff]/10 hover:scale-[1.02] active:scale-[0.98] transition-all duration-150'
                    : 'bg-[#7c9eff] text-[#0e0e0e] hover:bg-[#6b8fee] hover:scale-[1.02] active:scale-[0.98] transition-all duration-150'
                }
                variant={following ? 'outline' : 'default'}
              >
                {following ? 'Following' : 'Follow'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Posts Grid */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-xl font-semibold text-[#e8e8e8] mb-6">
          Posts by {author.name}
        </h2>
        
        {authorPosts.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            {authorPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-[#6e6e6e]">No posts yet</p>
          </div>
        )}
      </div>
    </div>
  )
}
