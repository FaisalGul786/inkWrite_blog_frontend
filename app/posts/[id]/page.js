
import { use } from 'react'
import PostContent from '@/components/PostContent'
import PostActions from '@/components/PostActions'
import CommentsSection from '@/components/CommentsSection'

async function getPost(id) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/v1/post/${id}`, {
    cache: 'no-store'
  })
  return res.json()
}

async function getComment(postId) {
	const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/v1/comments/${postId}`, {
    cache: 'no-store'
  })
  return response.json()
}

export default async function PostPage({ params }) {
  const { id } = await params
  console.log("id ...", id)
  if (!id) return <div>Post not found</div>
  const post = await getPost(id)
  console.log("post", post)
  
  const postComments = await getComment(post.postDetail[0].id)
  console.log("/n")
  
  console.log("post comments", postComments)

  return (
    <div className="min-h-screen bg-[#0e0e0e]">
      {/* Static content — server rendered */}
      <PostContent post={post.postDetail[0]} />

      {/* Interactive buttons — client */}
      <PostActions post={post.postDetail[0]} />

      {/* Comments — client */}
      <CommentsSection postId={post.postDetail[0].id} commentsData={postComments.comments} />
    </div>
  )
}
