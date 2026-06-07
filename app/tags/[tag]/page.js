
import Link from 'next/link'
import PostCard from '@/components/PostCard'
import Pagination from '@/components/Pagination'
import { ArrowLeft, Hash } from 'lucide-react'

async function getTagPosts(tag, page) {
	console.log("tag", tag)
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/v1/tags/posts/${tag}?page=${page}&limit=5`,
    { cache: 'no-store' }
  )
  return res.json() // { posts, totalPages, currentPage }
}

export default async function TagPage({ params, searchParams }) {
  const { tag }  = await params
  const resolved = await searchParams
  const page     = Number(resolved.page) || 1

  const { postsData, totalPages, currentPage } = await getTagPosts(tag, page)
  
  console.log("----", postsData, totalPages, currentPage)

  return (
    <div className="min-h-screen bg-[#0e0e0e]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        <Link href="/tags" className="inline-flex items-center gap-2 text-sm text-[#6e6e6e] hover:text-[#7c9eff] transition-colors mb-8">
          <ArrowLeft className="h-4 w-4" />
          All tags
        </Link>

        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-[#7c9eff]/10 rounded-lg">
              <Hash className="h-6 w-6 text-[#7c9eff]" />
            </div>
            <h1 className="text-3xl font-light text-[#7c9eff]">#{tag}</h1>
          </div>
        </div>

        {postsData?.length > 0 ? (
          <>
            <div className="grid gap-6">
              {postsData.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-8">
                {/* Pagination uses router.push(`/tags/${tag}?page=N`) */}
                <Pagination currentPage={page} totalPages={totalPages} basePath={`/tags/${tag}`} />
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-16">
            <p className="text-[#6e6e6e]">No posts found with this tag</p>
          </div>
        )}

      </div>
    </div>
  )
}
