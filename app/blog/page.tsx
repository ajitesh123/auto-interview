import ListLayout from '@/layouts/ListLayoutWithTags'
import { allCoreContent, sortPosts } from 'pliny/utils/contentlayer'
import { allBlogs } from 'contentlayer/generated'
import { genPageMetadata } from 'app/seo'

const POSTS_PER_PAGE = 10

export const metadata = genPageMetadata({
  title: 'Blog: Interview, Career, Voice AI and Sales Training Guides',
  description:
    'Guides for job seekers (interview questions, resumes, salary, AI skills) and for sales teams (voice AI, AI calling costs and rules, sales roleplay and training). Free, updated weekly.',
  keywords:
    'job preparation blog, resume tips, interview guides, ATS optimization, career advice, product management, software engineering interviews, job search strategies, career development, mock interviews, resume builder, cover letter generator',
})

export default async function BlogPage() {
  const posts = allCoreContent(sortPosts(allBlogs))
  const initialDisplayPosts = posts.slice(0, POSTS_PER_PAGE)
  const pagination = {
    currentPage: 1,
    totalPages: Math.ceil(posts.length / POSTS_PER_PAGE),
  }

  return (
    <ListLayout
      posts={initialDisplayPosts}
      initialDisplayPosts={initialDisplayPosts}
      pagination={pagination}
      title="Interview, career, voice AI and sales training guides"
      intro="Two kinds of posts live here: interview and career guides for job seekers, and voice AI, AI calling and sales roleplay guides from the Tough Tongue AI team. Start with the shelf that fits you."
      totalCount={posts.length}
      showStartHere
      railSource={posts}
    />
  )
}
