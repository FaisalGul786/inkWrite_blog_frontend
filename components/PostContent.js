
import Link from 'next/link'

const tagColors = {
  javascript: 'text-[#e8b96a] border-[#e8b96a]/30',
}

export default function PostContent({ post }) {
  return (
    <article className="max-w-2xl mx-auto px-4 py-12">
      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        {post.tags.map((tag) => (
          <Link key={tag} href={`/tags/${tag}`}
            className={`text-sm px-3 py-1 rounded-full border ${tagColors[tag] || 'text-[#6e6e6e] border-[#6e6e6e]/30'}`}
          >
            {tag}
          </Link>
        ))}
      </div>

      {/* Title */}
      <h1 className="text-3xl md:text-4xl font-light text-[#e8e8e8] mb-6">
        {post.title}
      </h1>

      {/* Cover Image */}
      {post.imageUrl && (
        <div className="mb-10 rounded-xl overflow-hidden">
          <img src={post.imageUrl} alt={post.title} className="w-full aspect-video object-cover" />
        </div>
      )}

      {/* Body */}
      <div className="text-[#c8c8c8] leading-relaxed space-y-6">
        {post.content.split('\n\n').map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>
    </article>
  )
}
