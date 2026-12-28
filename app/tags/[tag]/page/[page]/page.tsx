import { slug } from 'github-slugger'
import { allCoreContent, sortPosts } from 'pliny/utils/contentlayer'
import ListLayout, { tagLabel } from '@/layouts/ListLayoutWithTags'
import { allBlogs } from 'contentlayer/generated'
import tagData from 'app/tag-data.json'
import { genPageMetadata } from 'app/seo'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { TAG_POSTS_PER_PAGE } from '@/lib/tagPages'

function postsFor(rawTag: string) {
  const target = slug(rawTag)
  return allCoreContent(
    sortPosts(allBlogs.filter((post) => post.tags && post.tags.some((t) => slug(t) === target)))
  )
}

export const generateStaticParams = async () => {
  const tagCounts = tagData as Record<string, number>
  return Object.keys(tagCounts).flatMap((tag) => {
    const pages = Math.ceil(postsFor(tag).length / TAG_POSTS_PER_PAGE)
    return Array.from({ length: Math.max(0, pages - 1) }, (_, i) => ({
      tag: encodeURI(slug(tag)),
      page: String(i + 2),
    }))
  })
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tag: string; page: string }>
}): Promise<Metadata> {
  const { tag, page } = await params
  const rawTag = decodeURI(tag)
  const label = tagLabel(rawTag)
  return genPageMetadata({
    title: `${label} articles, page ${page}`,
    description: `Page ${page} of every Auto Interview AI post tagged ${label}, newest first.`,
    alternates: {
      canonical: `https://www.autointerviewai.com/tags/${encodeURI(slug(rawTag))}/page/${page}`,
    },
    // Same as tag page 1: lists of post titles, kept for readers, not for search results.
    robots: { index: false, follow: true },
  })
}

export default async function TagPageN({
  params,
}: {
  params: Promise<{ tag: string; page: string }>
}) {
  const { tag, page } = await params
  const rawTag = decodeURI(tag)
  const targetSlug = slug(rawTag)
  const posts = postsFor(rawTag)
  const pageNumber = parseInt(page, 10)
  const totalPages = Math.ceil(posts.length / TAG_POSTS_PER_PAGE)
  if (!Number.isFinite(pageNumber) || pageNumber < 2 || pageNumber > totalPages) notFound()

  const slice = posts.slice(TAG_POSTS_PER_PAGE * (pageNumber - 1), TAG_POSTS_PER_PAGE * pageNumber)
  return (
    <ListLayout
      posts={posts}
      initialDisplayPosts={slice}
      pagination={{ currentPage: pageNumber, totalPages }}
      totalCount={posts.length}
      basePath={`tags/${targetSlug}`}
      title={tagLabel(rawTag)}
      activeTag={targetSlug}
      intro={`Every post tagged "${tagLabel(rawTag)}", newest first. Page ${pageNumber} of ${totalPages}.`}
    />
  )
}
