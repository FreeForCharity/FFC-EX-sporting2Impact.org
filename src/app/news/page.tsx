import type { Metadata } from 'next'
import JsonLd from '@/components/json-ld'
import ImpactStats from '@/components/news/impact-stats'
import NewsPost from '@/components/news/news-post'
import { news } from '@/data/news'
import { pageMetadata } from '@/lib/pageMetadata'
import { siteConfig, siteUrl } from '@/lib/site.config'

export const metadata: Metadata = pageMetadata({
  title: 'News & Highlights',
  description:
    'News, event highlights and new programs from Sporting2Impact, a 501(c)(3) nonprofit bringing community fitness and sports events to people across Maryland.',
  path: '/news',
})

const BUILT_AT = Date.now()

const organization = { '@type': 'NGO', name: siteConfig.name, url: siteUrl('/') }

const articles = {
  '@context': 'https://schema.org',
  '@graph': news.map((post) => ({
    '@type': 'NewsArticle',
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    url: `${siteUrl('/news')}#${post.slug}`,
    ...(post.image && { image: [`${siteConfig.url}${post.image.src}`] }),
    author: organization,
    publisher: organization,
  })),
}

export default function NewsPage() {
  return (
    <main id="main-content" className="site-main inset-page">
      <JsonLd data={articles} />
      <h1 className="news-heading">News &amp; Highlights</h1>
      <ImpactStats builtAt={BUILT_AT} />
      {news.map((post) => (
        <NewsPost key={post.slug} post={post} />
      ))}
    </main>
  )
}
