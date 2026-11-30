import { slug } from 'github-slugger'
import { allCoreContent, sortPosts } from 'pliny/utils/contentlayer'
import siteMetadata from '@/data/siteMetadata'
import ListLayout, { tagLabel } from '@/layouts/ListLayoutWithTags'
import { allBlogs } from 'contentlayer/generated'
import tagData from 'app/tag-data.json'
import { genPageMetadata } from 'app/seo'
import { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { TAG_POSTS_PER_PAGE } from '@/lib/tagPages'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tag: string }>
}): Promise<Metadata> {
  const { tag: tagParam } = await params
  const rawTag = decodeURI(tagParam)
  const normalizedTag = slug(rawTag)
  const displayTitle = tagLabel(rawTag)
  const tagCounts = tagData as Record<string, number>
  const postCount = tagCounts[rawTag] || tagCounts[normalizedTag] || 0
  const isThinTag = postCount < 4

  return genPageMetadata({
    title: `${displayTitle} Articles & Resources`,
    description: `Browse all articles, guides, and interview prep materials tagged with ${rawTag} on Auto Interview AI.`,
    alternates: {
      canonical: `https://www.autointerviewai.com/tags/${encodeURI(normalizedTag)}`,
    },
    robots: isThinTag
      ? {
          index: false,
          follow: true,
        }
      : {
          index: true,
          follow: true,
        },
  })
}

export const generateStaticParams = async () => {
  const tagCounts = tagData as Record<string, number>
  const tagKeys = Object.keys(tagCounts)
  return tagKeys.map((tag) => ({
    tag: encodeURI(slug(tag)),
  }))
}

export default async function TagPage({ params }: { params: Promise<{ tag: string }> }) {
  const { tag: tagParam } = await params
  const rawTag = decodeURI(tagParam)
  const targetSlug = slug(rawTag)

  // Capitalize first letter for display title
  const title = rawTag.length > 0 ? tagLabel(rawTag) : 'Topics'

  // Match posts by slugified tag comparison
  const filteredPosts = allCoreContent(
    sortPosts(
      allBlogs.filter(
        (post) =>
          post.tags && post.tags.some((t) => slug(t) === targetSlug || slug(t) === slug(rawTag))
      )
    )
  )

  // Graceful redirect to /blog if tag has no posts (prevents 404 in Search Console)
  if (filteredPosts.length === 0) {
    redirect('/blog')
  }

  // Big tags (voice-ai has 170+ posts) are paginated like /blog, so the first page stays light.
  const firstPage = filteredPosts.slice(0, TAG_POSTS_PER_PAGE)
  const totalPages = Math.ceil(filteredPosts.length / TAG_POSTS_PER_PAGE)

  return (
    <ListLayout
      posts={filteredPosts}
      initialDisplayPosts={firstPage}
      pagination={totalPages > 1 ? { currentPage: 1, totalPages } : undefined}
      totalCount={filteredPosts.length}
      basePath={`tags/${targetSlug}`}
      title={title}
      activeTag={targetSlug}
      intro={`Every post tagged "${tagLabel(rawTag)}", newest first.`}
    />
  )
}
