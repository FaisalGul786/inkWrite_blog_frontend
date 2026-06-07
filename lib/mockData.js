// Admin user
export const mockAdmin = {
  id: 'admin-1',
  username: 'admin',
  name: 'Admin User',
  email: 'admin@inkwell.dev',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
  bio: 'Platform administrator',
  role: 'admin',
  followers: 0,
  following: 0,
  postsCount: 0
}

export const mockAuthors = [
  {
    id: '1',
    username: 'sarahchen',
    name: 'Sarah Chen',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    bio: 'Senior Frontend Engineer at Vercel. Writing about React, TypeScript, and modern web development.',
    followers: 12400,
    following: 234,
    postsCount: 48,
    role: 'user',
    status: 'active',
    email: 'sarah@example.com',
    joinedAt: '2023-06-15T10:00:00Z'
  },
  {
    id: '2',
    username: 'alexmorgan',
    name: 'Alex Morgan',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    bio: 'Full-stack developer & open source enthusiast. Building tools for developers.',
    followers: 8900,
    following: 156,
    postsCount: 32,
    role: 'user',
    status: 'active',
    email: 'alex@example.com',
    joinedAt: '2023-08-22T14:30:00Z'
  },
  {
    id: '3',
    username: 'emilyjohnson',
    name: 'Emily Johnson',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    bio: 'Tech writer & UX designer. Passionate about making tech accessible to everyone.',
    followers: 6200,
    following: 312,
    postsCount: 67,
    role: 'user',
    status: 'suspended',
    email: 'emily@example.com',
    joinedAt: '2023-09-10T09:15:00Z'
  },
  {
    id: '4',
    username: 'mikebrown',
    name: 'Mike Brown',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    bio: 'Backend developer specializing in Node.js and databases.',
    followers: 3400,
    following: 89,
    postsCount: 21,
    role: 'user',
    status: 'active',
    email: 'mike@example.com',
    joinedAt: '2023-11-05T16:45:00Z'
  },
  {
    id: '5',
    username: 'lisawang',
    name: 'Lisa Wang',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    bio: 'DevOps engineer & cloud architect. AWS certified.',
    followers: 5600,
    following: 201,
    postsCount: 35,
    role: 'user',
    status: 'banned',
    email: 'lisa@example.com',
    joinedAt: '2023-07-20T11:00:00Z'
  },
  {
    id: '6',
    username: 'lisawang',
    name: 'Lisa Wang',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    bio: 'DevOps engineer & cloud architect. AWS certified.',
    followers: 5600,
    following: 201,
    postsCount: 0,
    role: 'user',
    status: 'banned',
    email: 'lisa@example.com',
    joinedAt: '2023-07-20T11:00:00Z'
  }
]

// All users including admin
export const mockUsers = [mockAdmin, ...mockAuthors]

// Mock notifications
export const mockNotifications = [
  {
    id: '1',
    type: 'like',
    message: 'Sarah Chen liked your post',
    postTitle: 'Building Modern Web Apps with Next.js 15',
    createdAt: '2024-01-15T10:30:00Z',
    read: false
  },
  {
    id: '2',
    type: 'comment',
    message: 'Alex Morgan commented on your post',
    postTitle: 'TypeScript Best Practices for 2024',
    createdAt: '2024-01-14T16:45:00Z',
    read: false
  },
  {
    id: '3',
    type: 'follow',
    message: 'Emily Johnson started following you',
    createdAt: '2024-01-13T09:00:00Z',
    read: true
  }
]

export const mockTags = [
  { name: 'javascript', count: 1243 },
  { name: 'nextjs', count: 892 },
  { name: 'webdev', count: 2156 },
  { name: 'career', count: 567 },
  { name: 'css', count: 789 },
  { name: 'react', count: 1567 },
  { name: 'typescript', count: 934 }
]

export const mockPosts = [
  {
    id: '1',
    slug: 'building-modern-web-apps-with-nextjs-15',
    title: 'Building Modern Web Apps with Next.js 15: A Complete Guide',
    excerpt: 'Explore the latest features in Next.js 15 including Server Components, improved caching, and the new App Router patterns that will revolutionize your development workflow.',
    content: `# Building Modern Web Apps with Next.js 15

Next.js 15 introduces groundbreaking features that change how we build web applications. Let's dive into the most impactful changes.

## Server Components

Server Components allow you to render components on the server, reducing the JavaScript bundle sent to the client.

\`\`\`javascript
// This component runs on the server
export default async function BlogPost({ slug }) {
  const post = await fetchPost(slug)
  return <article>{post.content}</article>
}
\`\`\`

## Improved Caching

The new caching system provides fine-grained control over data freshness...`,
    coverImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop',
    author: mockAuthors[0],
    tags: ['nextjs', 'react', 'webdev'],
    likes: 234,
    comments: 45,
    createdAt: '2024-01-15T10:00:00Z',
    readTime: 8,
    status: 'published'
  },
  {
    id: '2',
    slug: 'mastering-css-grid-layouts',
    title: 'Mastering CSS Grid: From Basics to Advanced Layouts',
    excerpt: 'Learn how to create complex, responsive layouts with CSS Grid. This comprehensive guide covers everything from basic concepts to advanced techniques.',
    content: `# Mastering CSS Grid

CSS Grid is the most powerful layout system in CSS. Here's how to master it.

## Basic Grid Setup

\`\`\`css
.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
\`\`\`

## Advanced Patterns

Learn how to create complex layouts with grid-template-areas...`,
    coverImage: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800&h=400&fit=crop',
    author: mockAuthors[2],
    tags: ['css', 'webdev'],
    likes: 189,
    comments: 32,
    createdAt: '2024-01-14T14:30:00Z',
    readTime: 6,
    status: 'published'
  },
  {
    id: '3',
    slug: 'typescript-best-practices-2024',
    title: 'TypeScript Best Practices for 2024: Write Better Code',
    excerpt: 'Discover the latest TypeScript patterns and practices that will help you write more maintainable, type-safe code in your projects.',
    content: `# TypeScript Best Practices for 2024

Writing great TypeScript code requires understanding both the language features and best practices.

## Use Strict Mode

Always enable strict mode in your tsconfig.json:

\`\`\`json
{
  "compilerOptions": {
    "strict": true
  }
}
\`\`\``,
    coverImage: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=400&fit=crop',
    author: mockAuthors[1],
    tags: ['typescript', 'javascript'],
    likes: 312,
    comments: 67,
    createdAt: '2024-01-13T09:15:00Z',
    readTime: 10,
    status: 'published'
  },
  {
    id: '4',
    slug: 'career-growth-as-developer',
    title: 'Navigating Your Career Growth as a Software Developer',
    excerpt: 'From junior to senior and beyond - learn the strategies and mindset shifts needed to advance your career in software development.',
    content: `# Navigating Your Career Growth

Career progression in software development isn't just about coding skills...`,
    coverImage: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=400&fit=crop',
    author: mockAuthors[0],
    tags: ['career', 'webdev'],
    likes: 456,
    comments: 89,
    createdAt: '2024-01-12T16:45:00Z',
    readTime: 7,
    status: 'published'
  },
  {
    id: '5',
    slug: 'react-server-components-deep-dive',
    title: 'React Server Components: A Deep Dive into the Future of React',
    excerpt: 'Understand how React Server Components work under the hood and how they change the way we think about React applications.',
    content: `# React Server Components Deep Dive

Server Components represent a paradigm shift in React development...`,
    coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop',
    author: mockAuthors[1],
    tags: ['react', 'javascript', 'nextjs'],
    likes: 278,
    comments: 54,
    createdAt: '2024-01-11T11:20:00Z',
    readTime: 12,
    status: 'published'
  },
  {
    id: '6',
    slug: 'building-accessible-web-applications',
    title: 'Building Accessible Web Applications: A Practical Guide',
    excerpt: 'Make your web applications accessible to everyone. Learn the essential techniques for building inclusive digital experiences.',
    content: `# Building Accessible Web Applications

Accessibility isn't optional—it's essential for creating inclusive web experiences...`,
    coverImage: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=800&h=400&fit=crop',
    author: mockAuthors[2],
    tags: ['webdev', 'css', 'javascript'],
    likes: 198,
    comments: 41,
    createdAt: '2024-01-10T08:00:00Z',
    readTime: 9,
    status: 'published'
  }
]

export const mockComments = [
  {
    id: '1',
    postId: '1',
    author: mockAuthors[1],
    text: 'Great article! The section on Server Components really cleared up my confusion.',
    createdAt: '2024-01-15T12:30:00Z'
  },
  {
    id: '2',
    postId: '1',
    author: mockAuthors[2],
    text: 'This is exactly what I needed. Thanks for the detailed explanations!',
    createdAt: '2024-01-15T14:45:00Z'
  },
  {
    id: '3',
    postId: '1',
    author: mockAuthors[0],
    text: 'Glad you found it helpful! Let me know if you have any questions.',
    createdAt: '2024-01-15T15:00:00Z'
  }
]

export const mockDashboardStats = {
  totalPosts: 12,
  totalLikes: 1456,
  totalComments: 234
}

export const mockUserPosts = [
  { ...mockPosts[0], status: 'published' },
  { ...mockPosts[3], status: 'published' },
  { id: '7', title: 'Draft: Understanding React Hooks', status: 'draft', likes: 0, comments: 0, createdAt: '2024-01-16T10:00:00Z' }
]
