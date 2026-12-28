import { MetadataRoute } from 'next'
import siteMetadata from '@/data/siteMetadata'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/_next/image'],
        disallow: ['/api/', '/*?*'],
      },
      // Dedicated Bing, MSN, and Microsoft Copilot crawler permissions
      {
        userAgent: [
          'bingbot',
          'msnbot',
          'msnbot-media',
          'BingPreview',
          'adidxbot',
          'Copilot',
          'Microsoft-Copilot',
        ],
        allow: ['/', '/llms.txt', '/llms-full.txt', '/_next/image'],
        disallow: ['/api/', '/*?*'],
      },
      // OpenAI's search crawler: builds the index ChatGPT search uses. A page must allow it to be
      // eligible for ChatGPT search results (OpenAI bots doc, read 28 Dec 2026).
      {
        userAgent: 'OAI-SearchBot',
        allow: ['/', '/llms.txt', '/llms-full.txt', '/_next/image'],
        disallow: ['/api/'],
      },
      // Explicit rule for OpenAI Model Training and User Browsing
      {
        userAgent: ['GPTBot', 'ChatGPT-User'],
        allow: ['/', '/llms.txt', '/llms-full.txt', '/_next/image'],
        disallow: ['/api/'],
      },
      {
        userAgent: ['ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'anthropic-ai', 'Claude-Web'],
        allow: ['/', '/llms.txt', '/llms-full.txt', '/_next/image'],
        disallow: ['/api/', '/*?*'],
      },
      {
        userAgent: ['Google-Extended', 'Googlebot'],
        allow: ['/', '/llms.txt', '/llms-full.txt', '/_next/image'],
        disallow: ['/api/', '/*?*'],
      },
      {
        userAgent: ['PerplexityBot', 'Perplexity-User'],
        allow: ['/', '/llms.txt', '/llms-full.txt', '/_next/image'],
        disallow: ['/api/', '/*?*'],
      },
      // Parallel Web Systems' web crawler (parallel.ai/parallel-web-systems-bots). Which AI assistants use
      // Parallel's results is not confirmed, so this rule only keeps it allowed like other search bots.
      {
        userAgent: ['ShapBot'],
        allow: ['/', '/llms.txt', '/llms-full.txt', '/_next/image'],
        disallow: ['/api/', '/*?*'],
      },
      {
        userAgent: [
          'Applebot',
          'Applebot-Extended',
          'cohere-ai',
          'Bytespider',
          'Bravebot',
          'bravebot',
          // AI assistants that fetch pages to answer a user's question (Dec 2026)
          'DuckAssistBot',
          'Meta-ExternalAgent',
          'Meta-ExternalFetcher',
          'MistralAI-User',
          'Amazonbot',
          'YouBot',
        ],
        allow: ['/', '/llms.txt', '/llms-full.txt', '/_next/image'],
        disallow: ['/api/', '/*?*'],
      },
    ],
    sitemap: `${siteMetadata.siteUrl}/sitemap.xml`,
    host: siteMetadata.siteUrl,
  }
}
